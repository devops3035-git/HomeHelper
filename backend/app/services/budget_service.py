from app.core.exceptions import NotFoundError
from app.repositories.budget import budget_repository
from app.schemas.budget import Budget, BudgetSummary, BudgetUpsert
from app.services.expense_service import expense_service
from app.utils.dates import month_key, utc_now




class BudgetService:
    def upsert(self, user_id: str, payload: BudgetUpsert) -> Budget:
        key = month_key(payload.year, payload.month)
        now = utc_now()
        data = {
            "year": payload.year,
            "month": payload.month,
            "amount": payload.amount,
            "updated_at": now,
        }
        if budget_repository.get_for_month(user_id, key) is None:
            data["created_at"] = now
        return Budget(**budget_repository.upsert_for_month(user_id, key, data))


    def get(self, user_id: str, year: int, month: int) -> Budget:
        row = budget_repository.get_for_month(user_id, month_key(year, month))
        if row is None:
            raise NotFoundError("No budget set for this month yet.")
        return Budget(**row)


    def amount_or_zero(self, user_id: str, year: int, month: int) -> float:
        row = budget_repository.get_for_month(user_id, month_key(year, month))
        return float(row["amount"]) if row else 0.0


    def summary(self, user_id: str, year: int, month: int) -> BudgetSummary:
        budget = self.amount_or_zero(user_id, year, month)
        spent = expense_service.month_total(user_id, year, month)
        remaining = round(budget - spent, 2)
        progress = round(spent / budget, 4) if budget > 0 else 0.0
        return BudgetSummary(
            year=year,
            month=month,
            budget=budget,
            spent=spent,
            remaining=remaining,
            progress=progress,
            over_budget=budget > 0 and spent > budget,
        )


    def delete(self, user_id: str, year: int, month: int) -> None:
        budget_repository.delete(user_id, month_key(year, month))




budget_service = BudgetService()

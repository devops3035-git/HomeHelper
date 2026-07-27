from datetime import datetime
from typing import List, Optional


from app.core.exceptions import NotFoundError
from app.repositories.category import category_item_repository
from app.repositories.expense import expense_repository
from app.schemas.category import CategoryItem, CategoryItemCreate
from app.schemas.expense import Expense, ExpenseCreate, ExpenseUpdate
from app.utils.constants import ExpenseCategory
from app.utils.dates import as_utc, month_bounds, utc_now




class ExpenseService:
    def create(self, user_id: str, payload: ExpenseCreate) -> Expense:
        now = utc_now()
        data = payload.model_dump()
        data["category"] = payload.category.value
        data["date"] = as_utc(payload.date)
        data["created_at"] = now
        data["updated_at"] = now


        created = expense_repository.create(user_id, data)


        # Remember the item so the next entry can pick it from a chip.
        if payload.item:
            existing = category_item_repository.find_by_name(user_id, payload.category, payload.item)
            if not existing:
                category_item_repository.create(
                    user_id,
                    {"category": payload.category.value, "name": payload.item, "created_at": now},
                )
        return Expense(**created)


    def get(self, user_id: str, expense_id: str) -> Expense:
        row = expense_repository.get(user_id, expense_id)
        if row is None:
            raise NotFoundError("That expense is no longer there.")
        return Expense(**row)


    def update(self, user_id: str, expense_id: str, payload: ExpenseUpdate) -> Expense:
        self.get(user_id, expense_id)
        changes = payload.model_dump(exclude_unset=True, exclude_none=True)
        if "category" in changes:
            changes["category"] = payload.category.value
        if "date" in changes:
            changes["date"] = as_utc(payload.date)
        changes["updated_at"] = utc_now()
        return Expense(**expense_repository.update(user_id, expense_id, changes))


    def delete(self, user_id: str, expense_id: str) -> None:
        self.get(user_id, expense_id)
        expense_repository.delete(user_id, expense_id)


    def list_for_month(
        self,
        user_id: str,
        year: int,
        month: int,
        category: Optional[ExpenseCategory] = None,
        limit: int = 100,
        offset: int = 0,
    ) -> List[Expense]:
        start, end = month_bounds(year, month)
        rows = expense_repository.list_between(
            user_id, start, end, category=category, limit=limit, offset=offset
        )
        return [Expense(**r) for r in rows]


    def list_recent(self, user_id: str, limit: int = 5) -> List[Expense]:
        rows = expense_repository.list(
            user_id, order_by="date", descending=True, limit=limit
        )
        return [Expense(**r) for r in rows]


    def month_total(self, user_id: str, year: int, month: int) -> float:
        start, end = month_bounds(year, month)
        return expense_repository.total_between(user_id, start, end)


    # ---- category items ----
    def list_items(self, user_id: str, category: Optional[ExpenseCategory]) -> List[CategoryItem]:
        rows = category_item_repository.list_for_category(user_id, category)
        return [CategoryItem(**r) for r in rows]


    def add_item(self, user_id: str, payload: CategoryItemCreate) -> CategoryItem:
        existing = category_item_repository.find_by_name(user_id, payload.category, payload.name)
        if existing:
            return CategoryItem(**existing)
        created = category_item_repository.create(
            user_id,
            {"category": payload.category.value, "name": payload.name, "created_at": utc_now()},
        )
        return CategoryItem(**created)


    def delete_item(self, user_id: str, item_id: str) -> None:
        category_item_repository.delete(user_id, item_id)




expense_service = ExpenseService()

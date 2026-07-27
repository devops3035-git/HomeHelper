from datetime import datetime
from typing import Any, Dict, List, Optional


from app.repositories.base import SubCollectionRepository
from app.utils.constants import EXPENSES, ExpenseCategory




class ExpenseRepository(SubCollectionRepository):
    collection = EXPENSES


    def list_between(
        self,
        user_id: str,
        start: datetime,
        end: datetime,
        category: Optional[ExpenseCategory] = None,
        limit: Optional[int] = None,
        offset: int = 0,
    ) -> List[Dict[str, Any]]:
        filters = [("date", ">=", start), ("date", "<", end)]
        if category:
            filters.append(("category", "==", category.value))
        return self.list(
            user_id,
            filters=filters,
            order_by="date",
            descending=True,
            limit=limit,
            offset=offset,
        )


    def total_between(self, user_id: str, start: datetime, end: datetime) -> float:
        rows = self.list_between(user_id, start, end)
        return round(sum(float(r.get("amount", 0)) for r in rows), 2)




expense_repository = ExpenseRepository()
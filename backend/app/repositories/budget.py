from typing import Any, Dict, Optional


from app.repositories.base import SubCollectionRepository
from app.utils.constants import BUDGETS




class BudgetRepository(SubCollectionRepository):
    """Document id is the month key, e.g. "2026-07" — one budget per month, always."""


    collection = BUDGETS


    def get_for_month(self, user_id: str, key: str) -> Optional[Dict[str, Any]]:
        return self.get(user_id, key)


    def upsert_for_month(self, user_id: str, key: str, data: Dict[str, Any]) -> Dict[str, Any]:
        return self.set(user_id, key, data, merge=True)




budget_repository = BudgetRepository()

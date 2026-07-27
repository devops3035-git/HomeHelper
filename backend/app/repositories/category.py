from typing import Any, Dict, List, Optional


from app.repositories.base import SubCollectionRepository
from app.utils.constants import CATEGORY_ITEMS, ExpenseCategory




class CategoryItemRepository(SubCollectionRepository):
    """User-defined items inside a category — Netflix under OTT, Airtel under Mobile."""


    collection = CATEGORY_ITEMS


    def list_for_category(
        self, user_id: str, category: Optional[ExpenseCategory] = None
    ) -> List[Dict[str, Any]]:
        filters = [("category", "==", category.value)] if category else None
        return self.list(user_id, filters=filters, order_by="name", descending=False)


    def find_by_name(self, user_id: str, category: ExpenseCategory, name: str) -> Optional[Dict[str, Any]]:
        rows = self.list(
            user_id,
            filters=[("category", "==", category.value), ("name", "==", name)],
            limit=1,
        )
        return rows[0] if rows else None




category_item_repository = CategoryItemRepository()

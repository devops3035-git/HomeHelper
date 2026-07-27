from typing import List, Optional


from fastapi import APIRouter, Depends, Query, status


from app.api.deps import get_current_user_id
from app.schemas.category import CategoryItem, CategoryItemCreate
from app.schemas.common import Message
from app.schemas.expense import Expense, ExpenseCreate, ExpenseUpdate
from app.services.expense_service import expense_service
from app.utils.constants import ExpenseCategory
from app.utils.dates import utc_now


router = APIRouter(prefix="/expenses", tags=["Expenses"])




@router.post("", response_model=Expense, status_code=status.HTTP_201_CREATED, summary="Add an expense")
def create_expense(payload: ExpenseCreate, user_id: str = Depends(get_current_user_id)) -> Expense:
    return expense_service.create(user_id, payload)




@router.get("", response_model=List[Expense], summary="List expenses for a month")
def list_expenses(
    year: int = Query(default_factory=lambda: utc_now().year, ge=2020, le=2100),
    month: int = Query(default_factory=lambda: utc_now().month, ge=1, le=12),
    category: Optional[ExpenseCategory] = None,
    limit: int = Query(100, ge=1, le=200),
    offset: int = Query(0, ge=0),
    user_id: str = Depends(get_current_user_id),
) -> List[Expense]:
    return expense_service.list_for_month(user_id, year, month, category, limit, offset)




@router.get("/recent", response_model=List[Expense], summary="Latest expenses across all months")
def recent_expenses(
    limit: int = Query(5, ge=1, le=20), user_id: str = Depends(get_current_user_id)
) -> List[Expense]:
    return expense_service.list_recent(user_id, limit)




# --- category items (Netflix under OTT, Airtel under Mobile, ...) ---
@router.get("/items", response_model=List[CategoryItem], summary="Saved items in a category")
def list_items(
    category: Optional[ExpenseCategory] = None, user_id: str = Depends(get_current_user_id)
) -> List[CategoryItem]:
    return expense_service.list_items(user_id, category)




@router.post("/items", response_model=CategoryItem, status_code=status.HTTP_201_CREATED, summary="Save a new item")
def add_item(payload: CategoryItemCreate, user_id: str = Depends(get_current_user_id)) -> CategoryItem:
    return expense_service.add_item(user_id, payload)




@router.delete("/items/{item_id}", response_model=Message, summary="Remove a saved item")
def delete_item(item_id: str, user_id: str = Depends(get_current_user_id)) -> Message:
    expense_service.delete_item(user_id, item_id)
    return Message(message="Item removed.")




@router.get("/{expense_id}", response_model=Expense, summary="One expense")
def get_expense(expense_id: str, user_id: str = Depends(get_current_user_id)) -> Expense:
    return expense_service.get(user_id, expense_id)




@router.patch("/{expense_id}", response_model=Expense, summary="Edit an expense")
def update_expense(
    expense_id: str, payload: ExpenseUpdate, user_id: str = Depends(get_current_user_id)
) -> Expense:
    return expense_service.update(user_id, expense_id, payload)




@router.delete("/{expense_id}", response_model=Message, summary="Delete an expense")
def delete_expense(expense_id: str, user_id: str = Depends(get_current_user_id)) -> Message:
    expense_service.delete(user_id, expense_id)
    return Message(message="Expense deleted.")

from fastapi import APIRouter, Depends, Query, status


from app.api.deps import get_current_user_id
from app.schemas.budget import Budget, BudgetSummary, BudgetUpsert
from app.schemas.common import Message
from app.services.budget_service import budget_service
from app.utils.dates import utc_now


router = APIRouter(prefix="/budgets", tags=["Budget"])




@router.put("", response_model=Budget, status_code=status.HTTP_200_OK, summary="Set the budget for a month")
def upsert_budget(payload: BudgetUpsert, user_id: str = Depends(get_current_user_id)) -> Budget:
    return budget_service.upsert(user_id, payload)




@router.get("/summary", response_model=BudgetSummary, summary="Budget, spent and remaining")
def budget_summary(
    year: int = Query(default_factory=lambda: utc_now().year, ge=2020, le=2100),
    month: int = Query(default_factory=lambda: utc_now().month, ge=1, le=12),
    user_id: str = Depends(get_current_user_id),
) -> BudgetSummary:
    return budget_service.summary(user_id, year, month)




@router.get("", response_model=Budget, summary="The budget set for a month")
def get_budget(
    year: int = Query(default_factory=lambda: utc_now().year, ge=2020, le=2100),
    month: int = Query(default_factory=lambda: utc_now().month, ge=1, le=12),
    user_id: str = Depends(get_current_user_id),
) -> Budget:
    return budget_service.get(user_id, year, month)




@router.delete("", response_model=Message, summary="Clear the budget for a month")
def delete_budget(
    year: int = Query(..., ge=2020, le=2100),
    month: int = Query(..., ge=1, le=12),
    user_id: str = Depends(get_current_user_id),
) -> Message:
    budget_service.delete(user_id, year, month)
    return Message(message="Budget cleared.")
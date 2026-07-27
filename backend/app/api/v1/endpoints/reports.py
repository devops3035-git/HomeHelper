from fastapi import APIRouter, Depends, Query


from app.api.deps import get_current_user_id
from app.schemas.report import MonthlyReport, YearlyReport
from app.services.report_service import report_service
from app.utils.dates import utc_now


router = APIRouter(prefix="/reports", tags=["Reports"])




@router.get("/monthly", response_model=MonthlyReport, summary="One month, split by category and day")
def monthly(
    year: int = Query(default_factory=lambda: utc_now().year, ge=2020, le=2100),
    month: int = Query(default_factory=lambda: utc_now().month, ge=1, le=12),
    user_id: str = Depends(get_current_user_id),
) -> MonthlyReport:
    return report_service.monthly(user_id, year, month)




@router.get("/yearly", response_model=YearlyReport, summary="One year, split by month and category")
def yearly(
    year: int = Query(default_factory=lambda: utc_now().year, ge=2020, le=2100),
    user_id: str = Depends(get_current_user_id),
) -> YearlyReport:
    return report_service.yearly(user_id, year)

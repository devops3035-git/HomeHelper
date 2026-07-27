from collections import defaultdict
from typing import List


from app.repositories.expense import expense_repository
from app.schemas.report import (
    CategoryTotal,
    DayTotal,
    MonthlyReport,
    MonthTotal,
    YearlyReport,
)
from app.services.budget_service import budget_service
from app.utils.dates import as_utc, month_bounds, year_bounds




def _category_totals(rows: List[dict], grand_total: float) -> List[CategoryTotal]:
    buckets: dict[str, list] = defaultdict(lambda: [0.0, 0])
    for row in rows:
        bucket = buckets[row.get("category", "others")]
        bucket[0] += float(row.get("amount", 0))
        bucket[1] += 1
    out = [
        CategoryTotal(
            category=category,
            total=round(total, 2),
            count=count,
            share=round(total / grand_total, 4) if grand_total else 0.0,
        )
        for category, (total, count) in buckets.items()
    ]
    return sorted(out, key=lambda c: c.total, reverse=True)




class ReportService:
    def monthly(self, user_id: str, year: int, month: int) -> MonthlyReport:
        start, end = month_bounds(year, month)
        rows = expense_repository.list_between(user_id, start, end)
        total = round(sum(float(r.get("amount", 0)) for r in rows), 2)


        per_day: dict[int, float] = defaultdict(float)
        for row in rows:
            per_day[as_utc(row["date"]).day] += float(row.get("amount", 0))


        return MonthlyReport(
            year=year,
            month=month,
            total=total,
            count=len(rows),
            budget=budget_service.amount_or_zero(user_id, year, month),
            by_category=_category_totals(rows, total),
            by_day=[DayTotal(day=d, total=round(v, 2)) for d, v in sorted(per_day.items())],
        )


    def yearly(self, user_id: str, year: int) -> YearlyReport:
        start, end = year_bounds(year)
        rows = expense_repository.list_between(user_id, start, end)
        total = round(sum(float(r.get("amount", 0)) for r in rows), 2)


        per_month: dict[int, float] = {m: 0.0 for m in range(1, 13)}
        for row in rows:
            per_month[as_utc(row["date"]).month] += float(row.get("amount", 0))


        return YearlyReport(
            year=year,
            total=total,
            count=len(rows),
            by_month=[MonthTotal(month=m, total=round(v, 2)) for m, v in per_month.items()],
            by_category=_category_totals(rows, total),
        )




report_service = ReportService()

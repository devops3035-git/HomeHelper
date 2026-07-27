from typing import List


from pydantic import BaseModel




class CategoryTotal(BaseModel):
    category: str
    total: float
    count: int
    share: float




class MonthlyReport(BaseModel):
    year: int
    month: int
    total: float
    count: int
    budget: float
    by_category: List[CategoryTotal]
    by_day: List["DayTotal"]




class DayTotal(BaseModel):
    day: int
    total: float




class MonthTotal(BaseModel):
    month: int
    total: float




class YearlyReport(BaseModel):
    year: int
    total: float
    count: int
    by_month: List[MonthTotal]
    by_category: List[CategoryTotal]




MonthlyReport.model_rebuild()

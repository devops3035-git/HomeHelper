from datetime import datetime
from typing import Optional


from pydantic import BaseModel, Field




class BudgetUpsert(BaseModel):
    year: int = Field(..., ge=2020, le=2100)
    month: int = Field(..., ge=1, le=12)
    amount: float = Field(..., ge=0, le=100_000_000)




class Budget(BaseModel):
    id: str
    year: int
    month: int
    amount: float
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None




class BudgetSummary(BaseModel):
    year: int
    month: int
    budget: float
    spent: float
    remaining: float
    progress: float = Field(..., description="0.0 - 1.0+, spent / budget")
    over_budget: bool

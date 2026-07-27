from datetime import datetime
from typing import Optional


from pydantic import BaseModel, Field


from app.utils.constants import ExpenseCategory




class ExpenseBase(BaseModel):
    category: ExpenseCategory
    item: Optional[str] = Field(None, max_length=40, description="e.g. Netflix, under OTT")
    amount: float = Field(..., gt=0, le=10_000_000)
    note: Optional[str] = Field(None, max_length=140)
    date: datetime




class ExpenseCreate(ExpenseBase):
    pass




class ExpenseUpdate(BaseModel):
    category: Optional[ExpenseCategory] = None
    item: Optional[str] = Field(None, max_length=40)
    amount: Optional[float] = Field(None, gt=0, le=10_000_000)
    note: Optional[str] = Field(None, max_length=140)
    date: Optional[datetime] = None




class Expense(ExpenseBase):
    id: str
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

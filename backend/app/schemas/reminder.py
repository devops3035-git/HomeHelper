from datetime import datetime
from typing import List, Optional


from pydantic import BaseModel, Field


from app.utils.constants import Recurrence, ReminderStatus, ReminderType




class ReminderBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=60)
    type: ReminderType = ReminderType.CUSTOM
    amount: Optional[float] = Field(None, ge=0, le=10_000_000)
    due_date: datetime
    recurrence: Recurrence = Recurrence.NONE
    notify_days_before: int = Field(1, ge=0, le=30)
    note: Optional[str] = Field(None, max_length=140)




class ReminderCreate(ReminderBase):
    pass




class ReminderUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=60)
    amount: Optional[float] = Field(None, ge=0, le=10_000_000)
    due_date: Optional[datetime] = None
    recurrence: Optional[Recurrence] = None
    notify_days_before: Optional[int] = Field(None, ge=0, le=30)
    note: Optional[str] = Field(None, max_length=140)




class SnoozeRequest(BaseModel):
    minutes: int = Field(60, ge=5, le=10_080, description="5 minutes to 7 days")




class Reminder(ReminderBase):
    id: str
    status: ReminderStatus = ReminderStatus.PENDING
    snoozed_until: Optional[datetime] = None
    last_notified_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None




class ReminderLog(BaseModel):
    id: str
    reminder_id: str
    title: str
    type: ReminderType
    amount: Optional[float] = None
    due_date: datetime
    completed_at: datetime




class ReminderList(BaseModel):
    items: List[Reminder]
    total: int

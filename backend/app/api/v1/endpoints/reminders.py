from typing import List, Optional


from fastapi import APIRouter, Depends, Query, status


from app.api.deps import get_current_user_id
from app.schemas.common import Message
from app.schemas.reminder import (
    Reminder,
    ReminderCreate,
    ReminderLog,
    ReminderUpdate,
    SnoozeRequest,
)
from app.services.reminder_service import reminder_service
from app.utils.constants import ReminderStatus


router = APIRouter(prefix="/reminders", tags=["Reminders"])




@router.post("", response_model=Reminder, status_code=status.HTTP_201_CREATED, summary="Create a reminder")
def create_reminder(payload: ReminderCreate, user_id: str = Depends(get_current_user_id)) -> Reminder:
    return reminder_service.create(user_id, payload)




@router.get("", response_model=List[Reminder], summary="List reminders")
def list_reminders(
    status_filter: Optional[ReminderStatus] = Query(None, alias="status"),
    user_id: str = Depends(get_current_user_id),
) -> List[Reminder]:
    return reminder_service.list(user_id, status_filter)




@router.get("/today", response_model=List[Reminder], summary="Reminders due today")
def today(user_id: str = Depends(get_current_user_id)) -> List[Reminder]:
    return reminder_service.list_today(user_id)




@router.get("/history", response_model=List[ReminderLog], summary="Completed reminder history")
def history(
    limit: int = Query(50, ge=1, le=200), user_id: str = Depends(get_current_user_id)
) -> List[ReminderLog]:
    return reminder_service.history(user_id, limit)




@router.get("/{reminder_id}", response_model=Reminder, summary="One reminder")
def get_reminder(reminder_id: str, user_id: str = Depends(get_current_user_id)) -> Reminder:
    return reminder_service.get(user_id, reminder_id)




@router.patch("/{reminder_id}", response_model=Reminder, summary="Edit a reminder")
def update_reminder(
    reminder_id: str, payload: ReminderUpdate, user_id: str = Depends(get_current_user_id)
) -> Reminder:
    return reminder_service.update(user_id, reminder_id, payload)




@router.post("/{reminder_id}/snooze", response_model=Reminder, summary="Snooze a reminder")
def snooze(
    reminder_id: str, payload: SnoozeRequest, user_id: str = Depends(get_current_user_id)
) -> Reminder:
    return reminder_service.snooze(user_id, reminder_id, payload)




@router.post("/{reminder_id}/complete", response_model=Reminder, summary="Mark completed (recurring ones roll forward)")
def complete(reminder_id: str, user_id: str = Depends(get_current_user_id)) -> Reminder:
    return reminder_service.complete(user_id, reminder_id)




@router.delete("/{reminder_id}", response_model=Message, summary="Delete a reminder")
def delete_reminder(reminder_id: str, user_id: str = Depends(get_current_user_id)) -> Message:
    reminder_service.delete(user_id, reminder_id)
    return Message(message="Reminder deleted.")

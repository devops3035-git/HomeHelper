from datetime import timedelta
from typing import List, Optional


from app.core.exceptions import NotFoundError
from app.core.logging import get_logger
from app.repositories.reminder import reminder_log_repository, reminder_repository
from app.repositories.user import user_repository
from app.schemas.reminder import (
    Reminder,
    ReminderCreate,
    ReminderLog,
    ReminderUpdate,
    SnoozeRequest,
)
from app.services.notification_service import notification_service
from app.utils.constants import Recurrence, ReminderStatus
from app.utils.dates import as_utc, next_occurrence, utc_now


logger = get_logger(__name__)




class ReminderService:
    def create(self, user_id: str, payload: ReminderCreate) -> Reminder:
        now = utc_now()
        data = payload.model_dump()
        data["type"] = payload.type.value
        data["recurrence"] = payload.recurrence.value
        data["due_date"] = as_utc(payload.due_date)
        data["status"] = ReminderStatus.PENDING.value
        data["snoozed_until"] = None
        data["last_notified_at"] = None
        data["completed_at"] = None
        data["created_at"] = now
        data["updated_at"] = now
        return Reminder(**reminder_repository.create(user_id, data))


    def get(self, user_id: str, reminder_id: str) -> Reminder:
        row = reminder_repository.get(user_id, reminder_id)
        if row is None:
            raise NotFoundError("That reminder is no longer there.")
        return Reminder(**row)


    def update(self, user_id: str, reminder_id: str, payload: ReminderUpdate) -> Reminder:
        self.get(user_id, reminder_id)
        changes = payload.model_dump(exclude_unset=True, exclude_none=True)
        if "recurrence" in changes:
            changes["recurrence"] = payload.recurrence.value
        if "due_date" in changes:
            changes["due_date"] = as_utc(payload.due_date)
            changes["status"] = ReminderStatus.PENDING.value
            changes["snoozed_until"] = None
        changes["updated_at"] = utc_now()
        return Reminder(**reminder_repository.update(user_id, reminder_id, changes))


    def delete(self, user_id: str, reminder_id: str) -> None:
        self.get(user_id, reminder_id)
        reminder_repository.delete(user_id, reminder_id)


    def list(self, user_id: str, status: Optional[ReminderStatus] = None) -> List[Reminder]:
        rows = reminder_repository.list_by_status(user_id, status)
        return [Reminder(**r) for r in rows]


    def list_today(self, user_id: str) -> List[Reminder]:
        now = utc_now()
        start = now.replace(hour=0, minute=0, second=0, microsecond=0)
        end = start + timedelta(days=1)
        rows = reminder_repository.list_due_on(user_id, start, end)
        return [
            Reminder(**r)
            for r in rows
            if r.get("status") != ReminderStatus.COMPLETED.value
        ]


    def snooze(self, user_id: str, reminder_id: str, payload: SnoozeRequest) -> Reminder:
        self.get(user_id, reminder_id)
        until = utc_now() + timedelta(minutes=payload.minutes)
        return Reminder(
            **reminder_repository.update(
                user_id,
                reminder_id,
                {
                    "status": ReminderStatus.SNOOZED.value,
                    "snoozed_until": until,
                    "updated_at": utc_now(),
                },
            )
        )


    def complete(self, user_id: str, reminder_id: str) -> Reminder:
        """Log the completion. Recurring reminders roll forward instead of closing."""
        reminder = self.get(user_id, reminder_id)
        now = utc_now()


        reminder_log_repository.create(
            user_id,
            {
                "reminder_id": reminder.id,
                "title": reminder.title,
                "type": reminder.type.value,
                "amount": reminder.amount,
                "due_date": as_utc(reminder.due_date),
                "completed_at": now,
            },
        )


        upcoming = next_occurrence(reminder.due_date, reminder.recurrence)
        if upcoming and reminder.recurrence != Recurrence.NONE:
            changes = {
                "due_date": upcoming,
                "status": ReminderStatus.PENDING.value,
                "snoozed_until": None,
                "last_notified_at": None,
                "completed_at": None,
                "updated_at": now,
            }
        else:
            changes = {
                "status": ReminderStatus.COMPLETED.value,
                "completed_at": now,
                "snoozed_until": None,
                "updated_at": now,
            }
        return Reminder(**reminder_repository.update(user_id, reminder_id, changes))


    def history(self, user_id: str, limit: int = 50) -> List[ReminderLog]:
        rows = reminder_log_repository.recent(user_id, limit)
        return [ReminderLog(**r) for r in rows]


    # ---- used by the scheduler ----
    def dispatch_due_notifications(self) -> int:
        now = utc_now()
        sent = 0
        for user_id in user_repository.all_ids():
            profile = user_repository.get(user_id) or {}
            if not profile.get("notifications_enabled", True):
                continue


            for row in reminder_repository.list_due_before(user_id, now):
                reminder = Reminder(**row)
                if not self._should_notify(reminder, now):
                    continue


                amount = f" — ₹{reminder.amount:,.0f}" if reminder.amount else ""
                notification_service.send_to_user(
                    user_id,
                    title=reminder.title,
                    body=f"Due {as_utc(reminder.due_date).strftime('%d %b')}{amount}",
                    data={"reminderId": reminder.id, "type": "reminder_due"},
                )
                reminder_repository.update(
                    user_id, reminder.id, {"last_notified_at": now, "updated_at": now}
                )
                sent += 1


        logger.info("Reminder sweep sent %s notification(s)", sent)
        return sent


    @staticmethod
    def _should_notify(reminder: Reminder, now) -> bool:
        if reminder.status == ReminderStatus.COMPLETED:
            return False
        if reminder.status == ReminderStatus.SNOOZED:
            return bool(reminder.snoozed_until and as_utc(reminder.snoozed_until) <= now)


        window_opens = as_utc(reminder.due_date) - timedelta(days=reminder.notify_days_before)
        if now < window_opens:
            return False
        if reminder.last_notified_at:
            # At most one nudge per day per reminder.
            return (now - as_utc(reminder.last_notified_at)) >= timedelta(hours=24)
        return True




reminder_service = ReminderService()

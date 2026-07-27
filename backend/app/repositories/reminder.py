from datetime import datetime
from typing import Any, Dict, List, Optional


from app.repositories.base import SubCollectionRepository
from app.utils.constants import REMINDER_LOGS, REMINDERS, ReminderStatus




class ReminderRepository(SubCollectionRepository):
    collection = REMINDERS


    def list_by_status(
        self, user_id: str, status: Optional[ReminderStatus] = None, limit: Optional[int] = None
    ) -> List[Dict[str, Any]]:
        filters = [("status", "==", status.value)] if status else None
        return self.list(
            user_id, filters=filters, order_by="due_date", descending=False, limit=limit
        )


    def list_due_before(self, user_id: str, moment: datetime) -> List[Dict[str, Any]]:
        return self.list(
            user_id,
            filters=[("status", "in", [ReminderStatus.PENDING.value, ReminderStatus.SNOOZED.value])],
            order_by="due_date",
            descending=False,
        )


    def list_due_on(self, user_id: str, start: datetime, end: datetime) -> List[Dict[str, Any]]:
        return self.list(
            user_id,
            filters=[("due_date", ">=", start), ("due_date", "<", end)],
            order_by="due_date",
            descending=False,
        )




class ReminderLogRepository(SubCollectionRepository):
    collection = REMINDER_LOGS


    def recent(self, user_id: str, limit: int = 50) -> List[Dict[str, Any]]:
        return self.list(
            user_id, order_by="completed_at", descending=True, limit=limit
        )




reminder_repository = ReminderRepository()
reminder_log_repository = ReminderLogRepository()

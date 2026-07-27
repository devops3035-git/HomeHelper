"""Background sweep that turns due reminders into FCM pushes."""
from apscheduler.schedulers.background import BackgroundScheduler


from app.core.config import settings
from app.core.logging import get_logger
from app.services.reminder_service import reminder_service


logger = get_logger(__name__)
_scheduler: BackgroundScheduler | None = None




def _sweep() -> None:
    try:
        reminder_service.dispatch_due_notifications()
    except Exception:  # noqa: BLE001 - a failed sweep must not kill the scheduler
        logger.exception("Reminder sweep failed")




def start_scheduler() -> None:
    global _scheduler
    if not settings.ENABLE_REMINDER_SCHEDULER or _scheduler is not None:
        return
    _scheduler = BackgroundScheduler(timezone="UTC")
    _scheduler.add_job(
        _sweep,
        "interval",
        minutes=settings.REMINDER_SCAN_INTERVAL_MINUTES,
        id="reminder_sweep",
        replace_existing=True,
    )
    _scheduler.start()
    logger.info(
        "Reminder scheduler running every %s minute(s)",
        settings.REMINDER_SCAN_INTERVAL_MINUTES,
    )




def stop_scheduler() -> None:
    global _scheduler
    if _scheduler is not None:
        _scheduler.shutdown(wait=False)
        _scheduler = None
        logger.info("Reminder scheduler stopped")

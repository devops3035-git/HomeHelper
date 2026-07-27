"""Date helpers. Everything is stored and compared in UTC."""
from calendar import monthrange
from datetime import date, datetime, timedelta, timezone


from app.utils.constants import Recurrence




def utc_now() -> datetime:
    return datetime.now(timezone.utc)




def as_utc(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)




def month_bounds(year: int, month: int) -> tuple[datetime, datetime]:
    """Inclusive start, exclusive end, of a calendar month."""
    start = datetime(year, month, 1, tzinfo=timezone.utc)
    if month == 12:
        end = datetime(year + 1, 1, 1, tzinfo=timezone.utc)
    else:
        end = datetime(year, month + 1, 1, tzinfo=timezone.utc)
    return start, end




def year_bounds(year: int) -> tuple[datetime, datetime]:
    return (
        datetime(year, 1, 1, tzinfo=timezone.utc),
        datetime(year + 1, 1, 1, tzinfo=timezone.utc),
    )




def add_months(value: datetime, months: int) -> datetime:
    month_index = value.month - 1 + months
    year = value.year + month_index // 12
    month = month_index % 12 + 1
    day = min(value.day, monthrange(year, month)[1])
    return value.replace(year=year, month=month, day=day)




def next_occurrence(current: datetime, recurrence: Recurrence) -> datetime | None:
    """The next due date after `current`, or None for one-off reminders."""
    current = as_utc(current)
    mapping = {
        Recurrence.DAILY: lambda d: d + timedelta(days=1),
        Recurrence.WEEKLY: lambda d: d + timedelta(weeks=1),
        Recurrence.MONTHLY: lambda d: add_months(d, 1),
        Recurrence.QUARTERLY: lambda d: add_months(d, 3),
        Recurrence.HALF_YEARLY: lambda d: add_months(d, 6),
        Recurrence.YEARLY: lambda d: add_months(d, 12),
    }
    fn = mapping.get(recurrence)
    return fn(current) if fn else None




def month_key(year: int, month: int) -> str:
    return f"{year:04d}-{month:02d}"




def today_utc() -> date:
    return utc_now().date()

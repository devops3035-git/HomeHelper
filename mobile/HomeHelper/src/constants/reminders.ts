export type Recurrence = 'none' | 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'half_yearly' | 'yearly';

export interface ReminderType {
  id: string;
  labelKey: string;
  emoji: string;
  defaultRecurrence: Recurrence;
}

export const REMINDER_TYPES : ReminderType[]  = [
  {id: 'gas_booking', labelKey: 'reminderType.gas_booking', emoji: '🔥', defaultRecurrence: 'monthly'},
  {id: 'eb_bill', labelKey: 'reminderType.eb_bill', emoji: '💡', defaultRecurrence: 'monthly'},
  {id: 'medicine', labelKey: 'reminderType.medicine', emoji: '💊', defaultRecurrence: 'daily'},
  {id: 'mobile_recharge', labelKey: 'reminderType.mobile_recharge', emoji: '📱', defaultRecurrence: 'monthly'},
  {id: 'internet_bill', labelKey: 'reminderType.internet_bill', emoji: '🌐', defaultRecurrence: 'monthly'},
  {id: 'bike_service', labelKey: 'reminderType.bike_service', emoji: '🏍', defaultRecurrence: 'half_yearly'},
  {id: 'insurance', labelKey: 'reminderType.insurance', emoji: '🛡', defaultRecurrence: 'yearly'},
  {id: 'custom', labelKey: 'reminderType.custom', emoji: '🔔', defaultRecurrence: 'none'},
];


export const REMINDER_TYPE_BY_ID: Record<string, ReminderType> = REMINDER_TYPES.reduce(
  (map: Record<string, ReminderType>, type) => {
    map[type.id] = type;
    return map;
  },
  {} as Record<string, ReminderType>,
);


export const RECURRENCE_OPTIONS = [
  {id: 'none', labelKey: 'recurrence.none'},
  {id: 'daily', labelKey: 'recurrence.daily'},
  {id: 'weekly', labelKey: 'recurrence.weekly'},
  {id: 'monthly', labelKey: 'recurrence.monthly'},
  {id: 'quarterly', labelKey: 'recurrence.quarterly'},
  {id: 'half_yearly', labelKey: 'recurrence.half_yearly'},
  {id: 'yearly', labelKey: 'recurrence.yearly'},
];


export const SNOOZE_OPTIONS = [
  {minutes: 60, labelKey: 'reminders.snooze1h'},
  {minutes: 240, labelKey: 'reminders.snooze4h'},
  {minutes: 1440, labelKey: 'reminders.snooze1d'},
];

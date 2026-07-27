import apiClient from '../api/client';
import {ENDPOINTS} from '../api/endpoints';

export type ReminderStatus = 'pending' | 'completed' | 'overdue' | undefined;

export type Recurrence = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
export interface ReminderForm {
  title: string;
  type: string;
  amount?: number | string | null;
  dueDate: string | Date;
  recurrence: Recurrence;
  notifyDaysBefore?: number;
  note?: string | null;
}

function toPayload(form : ReminderForm) {
  return {
    title: form.title.trim(),
    type: form.type,
    amount: form.amount === '' || form.amount == null ? null : Number(form.amount),
    due_date: new Date(form.dueDate).toISOString(),
    recurrence: form.recurrence,
    notify_days_before: Number(form.notifyDaysBefore ?? 1),
    note: form.note || null,
  };
}


export const reminderService = {
  async list(status :ReminderStatus) {
    const {data} = await apiClient.get(ENDPOINTS.reminders, {
      params: {status: status || undefined},
    });
    return data;
  },


  async listToday() {
    const {data} = await apiClient.get(ENDPOINTS.remindersToday);
    return data;
  },


  async create(form :ReminderForm) {
    const {data} = await apiClient.post(ENDPOINTS.reminders, toPayload(form));
    return data;
  },


  async update(id : string, form :ReminderForm) {
    const {data} = await apiClient.patch(ENDPOINTS.reminder(id), toPayload(form));
    return data;
  },


  async remove(id : string) {
    await apiClient.delete(ENDPOINTS.reminder(id));
    return id;
  },


  async snooze(id : string, minutes : number) {
    const {data} = await apiClient.post(ENDPOINTS.snoozeReminder(id), {minutes});
    return data;
  },


  async complete(id : string) {
    const {data} = await apiClient.post(ENDPOINTS.completeReminder(id));
    return data;
  },


  async history(limit = 50) {
    const {data} = await apiClient.get(ENDPOINTS.reminderHistory, {params: {limit}});
    return data;
  },
};


export default reminderService;

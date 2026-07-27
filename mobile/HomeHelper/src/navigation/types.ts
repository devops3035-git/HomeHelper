export type RootStackParamList = {
  Auth: undefined;
  [key: string]: any; // fallback for ROUTES.TABS, since it likely has no params
  ReminderForm: { reminder?: Reminder } | undefined;
  AddExpense: undefined;
  ExpenseHistory: undefined;
  Budget: undefined;
  ReminderHistory: undefined;
  Profile: undefined;
  About: undefined;
};

// Adjust this to match your actual Reminder shape
export interface Reminder {
  id: string;
  title: string;
  type: string;
  amount?: number | null;
  dueDate: string;
  recurrence: string;
  notifyDaysBefore?: number;
  note?: string | null;
}
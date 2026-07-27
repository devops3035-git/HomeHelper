export const ENDPOINTS = {
  session: '/auth/session',
  refresh: '/auth/refresh',
  me: '/auth/me',
  devices: '/auth/devices',
  device: (token : string)=> `/auth/devices/${encodeURIComponent(token)}`,


  expenses: '/expenses',
  expense: (id: string) => `/expenses/${id}`,
  recentExpenses: '/expenses/recent',
  categoryItems: '/expenses/items',
  categoryItem: (id: string) => `/expenses/items/${id}`,


  budgets: '/budgets',
  budgetSummary: '/budgets/summary',


  reminders: '/reminders',
  reminder: (id: string) => `/reminders/${id}`,
  remindersToday: '/reminders/today',
  reminderHistory: '/reminders/history',
  snoozeReminder: (id: string) => `/reminders/${id}/snooze`,
  completeReminder: (id: string) => `/reminders/${id}/complete`,


  monthlyReport: '/reports/monthly',
  yearlyReport: '/reports/yearly',
};

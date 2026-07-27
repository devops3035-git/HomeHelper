/**
 * The 15 expense categories. `id` must match the backend ExpenseCategory enum.
 * `suggestions` seed the item chips on first use — the user's own items are
 * remembered server-side after that.
 */

export interface Category {
  id: string;
  labelKey: string;
  emoji: string;
  tint: string;
  suggestions: string[];
}

export const CATEGORIES = [
  {id: 'grocery', labelKey: 'category.grocery', emoji: '🥬', tint: '#E3F6E8', suggestions: ['Vegetables', 'Rice', 'Provisions']},
  {id: 'meat', labelKey: 'category.meat', emoji: '🥩', tint: '#FDE7EC', suggestions: ['Chicken', 'Mutton', 'Fish']},
  {id: 'milk', labelKey: 'category.milk', emoji: '🥛', tint: '#EAF4FE', suggestions: ['Aavin', 'Curd', 'Butter']},
  {id: 'gas', labelKey: 'category.gas', emoji: '🔥', tint: '#FFF0E3', suggestions: ['Cylinder', 'Pipeline']},
  {id: 'eb_bill', labelKey: 'category.eb_bill', emoji: '💡', tint: '#FFF8DC', suggestions: ['TNEB']},
  {id: 'water_can', labelKey: 'category.water_can', emoji: '💧', tint: '#E6F7FB', suggestions: ['20L Can', 'Tanker']},
  {id: 'medical', labelKey: 'category.medical', emoji: '🏥', tint: '#FDE9E9', suggestions: ['Pharmacy', 'Doctor', 'Lab test']},
  {id: 'mobile', labelKey: 'category.mobile', emoji: '📱', tint: '#EDEBFD', suggestions: ['Airtel', 'Jio', 'Vi', 'BSNL']},
  {id: 'internet', labelKey: 'category.internet', emoji: '🌐', tint: '#E8F1FF', suggestions: ['ACT', 'JioFiber', 'Airtel Xstream']},
  {id: 'ott', labelKey: 'category.ott', emoji: '📺', tint: '#FCE9F4', suggestions: ['Netflix', 'Amazon Prime', 'Hotstar', 'Sun NXT']},
  {id: 'bike', labelKey: 'category.bike', emoji: '🏍', tint: '#EAF0F6', suggestions: ['Petrol', 'Service', 'Insurance']},
  {id: 'car', labelKey: 'category.car', emoji: '🚗', tint: '#E9EEF7', suggestions: ['Petrol', 'Diesel', 'Service', 'FASTag']},
  {id: 'school_fees', labelKey: 'category.school_fees', emoji: '🏫', tint: '#FFF1E6', suggestions: ['Term fee', 'Bus fee', 'Books']},
  {id: 'investment', labelKey: 'category.investment', emoji: '💰', tint: '#E8F7EF', suggestions: ['SIP', 'Gold', 'PPF', 'Chit']},
  {id: 'others', labelKey: 'category.others', emoji: '➕', tint: '#F0F1F4', suggestions: []},
];


export const CATEGORY_BY_ID: Record<string, Category> = CATEGORIES.reduce(
  (map: Record<string, Category>, category) => {
    map[category.id] = category;
    return map;
  },
  {} as Record<string, Category>,
);

export function categoryEmoji(id: string): string {
  return CATEGORY_BY_ID[id]?.emoji ?? '➕';
}
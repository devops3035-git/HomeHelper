import apiClient from '../api/client';
import {ENDPOINTS} from '../api/endpoints';

export interface CreateExpenseParams {
  category: string;
  item?: string | null;
  amount: number | string;
  note?: string | null;
  date?: string | Date;
}

export interface ExpenseChanges {
  category?: string;
  item?: string | null;
  amount?: number;
  note?: string | null;
  date?: string;
}

export interface AddItemParams {
  category: string;
  name: string;
}
export interface ListForMonthParams {
  year: number;
  month: number;
  category?: string;
  limit?: number;
  offset?: number;
}

export const expenseService = {
  async create({category, item, amount, note, date} : CreateExpenseParams) {
    const {data} = await apiClient.post(ENDPOINTS.expenses, {
      category,
      item: item || null,
      amount: Number(amount),
      note: note || null,
      date: (date ? new Date(date) : new Date()).toISOString(),
    });
    return data;
  },


  async listForMonth({year, month, category, limit = 100, offset = 0} : ListForMonthParams) {
    const {data} = await apiClient.get(ENDPOINTS.expenses, {
      params: {year, month, category: category || undefined, limit, offset},
    });
    return data;
  },


  async listRecent(limit = 5) {
    const {data} = await apiClient.get(ENDPOINTS.recentExpenses, {params: {limit}});
    return data;
  },


  async update(id : string, changes : ExpenseChanges) {
    const {data} = await apiClient.patch(ENDPOINTS.expense(id), changes);
    return data;
  },


  async remove(id : string) {
    await apiClient.delete(ENDPOINTS.expense(id));
    return id;
  },


  async listItems(category : string) {
    const {data} = await apiClient.get(ENDPOINTS.categoryItems, {
      params: {category: category || undefined},
    });
    return data;
  },


  async addItem({category, name} : AddItemParams) {
    const {data} = await apiClient.post(ENDPOINTS.categoryItems, {category, name});
    return data;
  },


  async removeItem(id : string) {
    await apiClient.delete(ENDPOINTS.categoryItem(id));
    return id;
  },
};


export default expenseService;

import apiClient from '../api/client';
import {ENDPOINTS} from '../api/endpoints';
export interface BudgetSummaryParams {
  year: number;
  month: number;
}

export interface UpsertBudgetParams {
  year: number;
  month: number;
  amount: number | string;
}

export const budgetService = {
  async summary({year, month} : BudgetSummaryParams) {
    const {data} = await apiClient.get(ENDPOINTS.budgetSummary, {params: {year, month}});
    return data;
  },


  async upsert({year, month, amount} : UpsertBudgetParams) {
    const {data} = await apiClient.put(ENDPOINTS.budgets, {
      year,
      month,
      amount: Number(amount),
    });
    return data;
  },
};


export default budgetService;

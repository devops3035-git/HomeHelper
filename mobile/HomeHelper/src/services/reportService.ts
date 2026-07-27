import apiClient from '../api/client';
import {ENDPOINTS} from '../api/endpoints';

export interface MonthlyReportParams {
  year: number;
  month: number;
}

export interface YearlyReportParams {
  year: number;
}
export const reportService = {
  async monthly({year, month} : MonthlyReportParams) {
    const {data} = await apiClient.get(ENDPOINTS.monthlyReport, {params: {year, month}});
    return data;
  },


  async yearly({year} : YearlyReportParams) {
    const {data} = await apiClient.get(ENDPOINTS.yearlyReport, {params: {year}});
    return data;
  },
};


export default reportService;

import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';


import reportService from '../../services/reportService';
import {currentPeriod} from '../../utils/date';


const {year, month} = currentPeriod();


const initialState = {
  mode: 'monthly', // monthly | yearly
  year,
  month,
  monthly: null,
  yearly: null,
  status: 'idle',
  error: null,
};


export const fetchMonthlyReport = createAsyncThunk(
  'reports/monthly',
  async (period, {getState, rejectWithValue}) => {
    const state = getState().reports;
    try {
      return await reportService.monthly({
        year: period?.year ?? state.year,
        month: period?.month ?? state.month,
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const fetchYearlyReport = createAsyncThunk(
  'reports/yearly',
  async (period, {getState, rejectWithValue}) => {
    const state = getState().reports;
    try {
      return await reportService.yearly({year: period?.year ?? state.year});
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    setReportMode(state, action) {
      state.mode = action.payload;
    },
    setReportYear(state, action) {
      state.year = action.payload;
    },
    setReportMonth(state, action) {
      state.month = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchMonthlyReport.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchMonthlyReport.fulfilled, (state, action) => {
        state.monthly = action.payload;
        state.status = 'ready';
      })
      .addCase(fetchMonthlyReport.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload;
      })
      .addCase(fetchYearlyReport.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchYearlyReport.fulfilled, (state, action) => {
        state.yearly = action.payload;
        state.status = 'ready';
      })
      .addCase(fetchYearlyReport.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload;
      });
  },
});


export const {setReportMode, setReportYear, setReportMonth} = reportsSlice.actions;


export const selectReportMode = state => state.reports.mode;
export const selectReportYear = state => state.reports.year;
export const selectReportMonth = state => state.reports.month;
export const selectMonthlyReport = state => state.reports.monthly;
export const selectYearlyReport = state => state.reports.yearly;
export const selectReportStatus = state => state.reports.status;


export default reportsSlice.reducer;

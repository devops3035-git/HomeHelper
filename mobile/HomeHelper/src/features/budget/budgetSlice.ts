import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';


import budgetService from '../../services/budgetService';
import {currentPeriod} from '../../utils/date';


const {year, month} = currentPeriod();


const initialState = {
  summary: {
    year,
    month,
    budget: 0,
    spent: 0,
    remaining: 0,
    progress: 0,
    over_budget: false,
  },
  status: 'idle',
  saving: false,
  error: null,
};


export const fetchBudgetSummary = createAsyncThunk(
  'budget/summary',
  async (period, {rejectWithValue}) => {
    try {
      return await budgetService.summary(period ?? currentPeriod());
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const saveBudget = createAsyncThunk(
  'budget/save',
  async (payload, {dispatch, rejectWithValue}) => {
    try {
      const budget = await budgetService.upsert(payload);
      await dispatch(
        fetchBudgetSummary({year: payload.year, month: payload.month}),
      );
      return budget;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    clearBudgetError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchBudgetSummary.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchBudgetSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
        state.status = 'ready';
      })
      .addCase(fetchBudgetSummary.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload;
      })
      .addCase(saveBudget.pending, state => {
        state.saving = true;
        state.error = null;
      })
      .addCase(saveBudget.fulfilled, state => {
        state.saving = false;
      })
      .addCase(saveBudget.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      });
  },
});


export const {clearBudgetError} = budgetSlice.actions;


export const selectBudgetSummary = state => state.budget.summary;
export const selectBudgetStatus = state => state.budget.status;
export const selectBudgetSaving = state => state.budget.saving;
export const selectBudgetError = state => state.budget.error;


export default budgetSlice.reducer;

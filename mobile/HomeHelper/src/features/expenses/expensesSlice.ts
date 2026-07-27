import {createAsyncThunk, createSelector, createSlice} from '@reduxjs/toolkit';


import expenseService from '../../services/expenseService';
import {currentPeriod} from '../../utils/date';


const {year, month} = currentPeriod();


const initialState = {
  items: [],
  recent: [],
  categoryItems: [],
  period: {year, month},
  filterCategory: null,
  status: 'idle',
  saving: false,
  error: null,
};


export const fetchExpenses = createAsyncThunk(
  'expenses/fetch',
  async ({year: y, month: m, category} = {}, {getState, rejectWithValue}) => {
    const period = getState().expenses.period;
    try {
      return await expenseService.listForMonth({
        year: y ?? period.year,
        month: m ?? period.month,
        category,
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const fetchRecentExpenses = createAsyncThunk(
  'expenses/fetchRecent',
  async (limit = 5, {rejectWithValue}) => {
    try {
      return await expenseService.listRecent(limit);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const fetchCategoryItems = createAsyncThunk(
  'expenses/fetchItems',
  async (category, {rejectWithValue}) => {
    try {
      return await expenseService.listItems(category);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const addExpense = createAsyncThunk(
  'expenses/add',
  async (payload, {rejectWithValue}) => {
    try {
      return await expenseService.create(payload);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const deleteExpense = createAsyncThunk(
  'expenses/delete',
  async (id, {rejectWithValue}) => {
    try {
      return await expenseService.remove(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    setPeriod(state, action) {
      state.period = action.payload;
    },
    setFilterCategory(state, action) {
      state.filterCategory = action.payload;
    },
    clearExpenseError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchExpenses.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'ready';
      })
      .addCase(fetchExpenses.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload;
      })
      .addCase(fetchRecentExpenses.fulfilled, (state, action) => {
        state.recent = action.payload;
      })
      .addCase(fetchCategoryItems.fulfilled, (state, action) => {
        state.categoryItems = action.payload;
      })
      .addCase(addExpense.pending, state => {
        state.saving = true;
        state.error = null;
      })
      .addCase(addExpense.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
        state.recent = [action.payload, ...state.recent].slice(0, 5);
      })
      .addCase(addExpense.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        state.recent = state.recent.filter(item => item.id !== action.payload);
      });
  },
});


export const {setPeriod, setFilterCategory, clearExpenseError} = expensesSlice.actions;


export const selectExpenses = state => state.expenses.items;
export const selectRecentExpenses = state => state.expenses.recent;
export const selectCategoryItems = state => state.expenses.categoryItems;
export const selectExpensePeriod = state => state.expenses.period;
export const selectExpenseStatus = state => state.expenses.status;
export const selectExpenseSaving = state => state.expenses.saving;
export const selectExpenseError = state => state.expenses.error;


export const selectItemNamesFor = category =>
  createSelector(selectCategoryItems, items =>
    items.filter(item => item.category === category).map(item => item.name),
  );


export default expensesSlice.reducer;

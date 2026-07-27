import {createAsyncThunk, createSelector, createSlice} from '@reduxjs/toolkit';


import reminderService from '../../services/reminderService';


const initialState = {
  items: [],
  today: [],
  history: [],
  status: 'idle',
  saving: false,
  error: null,
};


export const fetchReminders = createAsyncThunk(
  'reminders/fetch',
  async (status, {rejectWithValue}) => {
    try {
      return await reminderService.list(status);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const fetchTodayReminders = createAsyncThunk(
  'reminders/today',
  async (_, {rejectWithValue}) => {
    try {
      return await reminderService.listToday();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const fetchReminderHistory = createAsyncThunk(
  'reminders/history',
  async (limit = 50, {rejectWithValue}) => {
    try {
      return await reminderService.history(limit);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const saveReminder = createAsyncThunk(
  'reminders/save',
  async ({id, form}, {rejectWithValue}) => {
    try {
      return id
        ? await reminderService.update(id, form)
        : await reminderService.create(form);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const snoozeReminder = createAsyncThunk(
  'reminders/snooze',
  async ({id, minutes}, {rejectWithValue}) => {
    try {
      return await reminderService.snooze(id, minutes);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const completeReminder = createAsyncThunk(
  'reminders/complete',
  async (id, {dispatch, rejectWithValue}) => {
    try {
      const updated = await reminderService.complete(id);
      dispatch(fetchReminderHistory());
      return updated;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


export const deleteReminder = createAsyncThunk(
  'reminders/delete',
  async (id, {rejectWithValue}) => {
    try {
      return await reminderService.remove(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);


function replace(list, updated) {
  const index = list.findIndex(item => item.id === updated.id);
  if (index >= 0) {
    list[index] = updated;
  } else {
    list.push(updated);
  }
}


const remindersSlice = createSlice({
  name: 'reminders',
  initialState,
  reducers: {
    clearReminderError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchReminders.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchReminders.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'ready';
      })
      .addCase(fetchReminders.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload;
      })
      .addCase(fetchTodayReminders.fulfilled, (state, action) => {
        state.today = action.payload;
      })
      .addCase(fetchReminderHistory.fulfilled, (state, action) => {
        state.history = action.payload;
      })
      .addCase(saveReminder.pending, state => {
        state.saving = true;
        state.error = null;
      })
      .addCase(saveReminder.fulfilled, (state, action) => {
        state.saving = false;
        replace(state.items, action.payload);
      })
      .addCase(saveReminder.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      .addCase(snoozeReminder.fulfilled, (state, action) => {
        replace(state.items, action.payload);
        state.today = state.today.filter(item => item.id !== action.payload.id);
      })
      .addCase(completeReminder.fulfilled, (state, action) => {
        replace(state.items, action.payload);
        state.today = state.today.filter(item => item.id !== action.payload.id);
      })
      .addCase(deleteReminder.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        state.today = state.today.filter(item => item.id !== action.payload);
      });
  },
});


export const {clearReminderError} = remindersSlice.actions;


export const selectReminders = state => state.reminders.items;
export const selectTodayReminders = state => state.reminders.today;
export const selectReminderHistory = state => state.reminders.history;
export const selectReminderStatus = state => state.reminders.status;
export const selectReminderSaving = state => state.reminders.saving;
export const selectReminderError = state => state.reminders.error;


export const selectUpcomingReminders = createSelector(selectReminders, items =>
  items.filter(item => item.status !== 'completed'),
);
export const selectCompletedReminders = createSelector(selectReminders, items =>
  items.filter(item => item.status === 'completed'),
);


export default remindersSlice.reducer;

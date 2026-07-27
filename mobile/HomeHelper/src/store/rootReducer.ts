import {combineReducers} from '@reduxjs/toolkit';


import authReducer from '../features/auth/authSlice';
import budgetReducer from '../features/budget/budgetSlice';
import expensesReducer from '../features/expenses/expensesSlice';
import remindersReducer from '../features/reminders/remindersSlice';
import reportsReducer from '../features/reports/reportsSlice';
import settingsReducer from '../features/settings/settingsSlice';


const rootReducer = combineReducers({
  auth: authReducer,
  expenses: expensesReducer,
  budget: budgetReducer,
  reminders: remindersReducer,
  reports: reportsReducer,
  settings: settingsReducer,
});


export default rootReducer;

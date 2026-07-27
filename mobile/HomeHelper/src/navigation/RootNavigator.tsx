import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {useSelector} from 'react-redux';


import {ROUTES} from '../constants/routes';
import useAppTheme from '../hooks/useAppTheme';
import ProfileScreen from '../features/auth/ProfileScreen';
import {selectIsSignedIn} from '../features/auth/authSlice';
import BudgetScreen from '../features/budget/BudgetScreen';
import AddExpenseScreen from '../features/expenses/AddExpenseScreen';
import ExpenseHistoryScreen from '../features/expenses/ExpenseHistoryScreen';
import ReminderFormScreen from '../features/reminders/ReminderFormScreen';
import ReminderHistoryScreen from '../features/reminders/ReminderHistoryScreen';
import AboutScreen from '../features/settings/AboutScreen';
import useTranslation from '../hooks/useTranslation';
import AuthNavigator from './AuthNavigator';
import MainTabs from './MainTabs';
import {navigationRef} from './navigationRef';
import { RootStackParamList } from './types';



const Stack = createNativeStackNavigator<RootStackParamList>();
export default function RootNavigator() {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const signedIn = useSelector(selectIsSignedIn);


  const navTheme = {
    dark: theme.dark,
    colors: {
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.elevation.level1,
      text: theme.colors.onSurface,
      border: theme.colors.outline,
      notification: theme.colors.secondary,
    },
    fonts: {
      regular: {fontFamily: 'System', fontWeight: '400'},
      medium: {fontFamily: 'System', fontWeight: '500'},
      bold: {fontFamily: 'System', fontWeight: '700'},
      heavy: {fontFamily: 'System', fontWeight: '800'},
    },
  } as const;


  return (
    <NavigationContainer ref={navigationRef} theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {backgroundColor: theme.colors.background},
          headerTintColor: theme.colors.onBackground,
          headerTitleStyle: {fontWeight: '700'},
          contentStyle: {backgroundColor: theme.colors.background},
        }}>
        {!signedIn ? (
          <Stack.Screen
            name="Auth"
            component={AuthNavigator}
            options={{headerShown: false}}
          />
        ) : (
          <>
            <Stack.Screen
              name={ROUTES.TABS}
              component={MainTabs}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name={ROUTES.ADD_EXPENSE}
              component={AddExpenseScreen}
              options={{title: t('expenses.addTitle')}}
            />
            <Stack.Screen
              name={ROUTES.EXPENSE_HISTORY}
              component={ExpenseHistoryScreen}
              options={{title: t('expenses.history')}}
            />
            <Stack.Screen
              name={ROUTES.BUDGET}
              component={BudgetScreen}
              options={{title: t('budget.title')}}
            />
            <Stack.Screen
              name={ROUTES.REMINDER_FORM}
              component={ReminderFormScreen}
              options={({route}) => ({
                title: route.params?.reminder
                  ? t('reminders.edit')
                  : t('reminders.add'),
              })}
            />
            <Stack.Screen
              name={ROUTES.REMINDER_HISTORY}
              component={ReminderHistoryScreen}
              options={{title: t('reminders.history')}}
            />
            <Stack.Screen
              name={ROUTES.PROFILE}
              component={ProfileScreen}
              options={{title: t('profile.title')}}
            />
            <Stack.Screen
              name={ROUTES.ABOUT}
              component={AboutScreen}
              options={{title: t('settings.about')}}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

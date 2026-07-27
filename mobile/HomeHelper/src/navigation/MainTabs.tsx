import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';
import {StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';


import {ROUTES} from '../constants/routes';
import useAppTheme from '../hooks/useAppTheme';
import DashboardScreen from '../features/dashboard/DashboardScreen';
import ExpensesScreen from '../features/expenses/ExpensesScreen';
import RemindersScreen from '../features/reminders/RemindersScreen';
import ReportsScreen from '../features/reports/ReportsScreen';
import SettingsScreen from '../features/settings/SettingsScreen';
import useTranslation from '../hooks/useTranslation';


const Tab = createBottomTabNavigator();


const ICONS = {
  [ROUTES.DASHBOARD]: 'home-variant',
  [ROUTES.EXPENSES]: 'wallet-outline',
  [ROUTES.REPORTS]: 'chart-donut',
  [ROUTES.REMINDERS]: 'bell-outline',
  [ROUTES.SETTINGS]: 'cog-outline',
};


export default function MainTabs() {
  const theme = useAppTheme();
  const {t} = useTranslation();


  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: theme.colors.elevation.level1,
            borderTopColor: theme.colors.outline,
          },
        ],
        tabBarLabelStyle: styles.label,
        tabBarIcon: ({color, focused}) => (
          <Icon
            name={ICONS[route.name]}
            size={focused ? 26 : 24}
            color={color}
          />
        ),
      })}>
      <Tab.Screen
        name={ROUTES.DASHBOARD}
        component={DashboardScreen}
        options={{tabBarLabel: t('dashboard.quickAdd').split(' ')[0]}}
      />
      <Tab.Screen
        name={ROUTES.EXPENSES}
        component={ExpensesScreen}
        options={{tabBarLabel: t('expenses.title')}}
      />
      <Tab.Screen
        name={ROUTES.REPORTS}
        component={ReportsScreen}
        options={{tabBarLabel: t('reports.title')}}
      />
      <Tab.Screen
        name={ROUTES.REMINDERS}
        component={RemindersScreen}
        options={{tabBarLabel: t('reminders.title')}}
      />
      <Tab.Screen
        name={ROUTES.SETTINGS}
        component={SettingsScreen}
        options={{tabBarLabel: t('settings.title')}}
      />
    </Tab.Navigator>
  );
}


const styles = StyleSheet.create({
  tabBar: {height: 68, paddingBottom: 10, paddingTop: 8, borderTopWidth: 0.5},
  label: {fontSize: 11, fontWeight: '600'},
});

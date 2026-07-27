import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState} from 'react';
import {RefreshControl, StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import BudgetProgressCard from '../../components/cards/BudgetProgressCard';
import CategoryTile from '../../components/cards/CategoryTile';
import ExpenseRow from '../../components/cards/ExpenseRow';
import ReminderCard from '../../components/cards/ReminderCard';
import SummaryCard from '../../components/cards/SummaryCard';
import SurfaceCard from '../../components/cards/SurfaceCard';
import EmptyState from '../../components/common/EmptyState';
import ScreenContainer from '../../components/common/ScreenContainer';
import SectionHeader from '../../components/common/SectionHeader';
import {CATEGORIES} from '../../constants/categories';
import {ROUTES} from '../../constants/routes';
import useTranslation from '../../hooks/useTranslation';
import {currentPeriod, monthLabel} from '../../utils/date';
import {firstName, greetingKey} from '../../utils/greeting';
import {selectUser} from '../auth/authSlice';
import {fetchBudgetSummary, selectBudgetSummary} from '../budget/budgetSlice';
import {
  fetchRecentExpenses,
  selectRecentExpenses,
} from '../expenses/expensesSlice';
import {
  completeReminder,
  fetchTodayReminders,
  selectTodayReminders,
  snoozeReminder,
} from '../reminders/remindersSlice';


const QUICK_CATEGORIES = CATEGORIES.filter(c =>
  ['grocery', 'milk', 'gas', 'eb_bill', 'medical', 'others'].includes(c.id),
);


export default function DashboardScreen({navigation}) {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();


  const user = useSelector(selectUser);
  const summary = useSelector(selectBudgetSummary);
  const recent = useSelector(selectRecentExpenses);
  const todayReminders = useSelector(selectTodayReminders);
  const [refreshing, setRefreshing] = useState(false);


  const period = currentPeriod();


  const load = useCallback(async () => {
    await Promise.all([
      dispatch(fetchBudgetSummary(period)),
      dispatch(fetchRecentExpenses(5)),
      dispatch(fetchTodayReminders()),
    ]);
  }, [dispatch, period.year, period.month]); // eslint-disable-line react-hooks/exhaustive-deps


  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );


  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };


  const openAdd = category =>
    navigation.navigate(ROUTES.ADD_EXPENSE, {categoryId: category.id});


  return (
    <ScreenContainer
      scroll
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={theme.colors.primary}
        />
      }>
      <Animated.View entering={FadeInDown.springify()} style={styles.greeting}>
        <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
          {t(greetingKey())}
        </Text>
        <Text variant="displayLarge" style={{color: theme.colors.onBackground}}>
          {firstName(user?.name)}
        </Text>
        <Text variant="labelSmall" style={{color: theme.colors.secondary}}>
          {monthLabel(period.month, period.year).toUpperCase()}
        </Text>
      </Animated.View>


      <View style={styles.summaryRow}>
        <SummaryCard
          label={t('dashboard.monthSpend')}
          amount={summary.spent}
          emoji="🧾"
          tone="primary"
          delay={60}
          style={styles.summaryHalf}
        />
        <SummaryCard
          label={t('dashboard.remaining')}
          amount={summary.remaining}
          emoji="🎯"
          tone="secondary"
          delay={120}
          caption={summary.budget === 0 ? t('dashboard.noBudget') : undefined}
          style={styles.summaryHalf}
        />
      </View>


      <BudgetProgressCard
        summary={summary}
        delay={180}
        style={styles.block}
        onPress={() => navigation.navigate(ROUTES.BUDGET)}
        labels={{
          title: t('budget.progress'),
          spent: t('budget.spent'),
          budget: t('budget.monthly'),
          remaining: t('budget.remaining'),
          over: t('budget.over'),
          action: summary.budget === 0 ? t('budget.set') : t('budget.update'),
        }}
      />


      <SectionHeader title={t('dashboard.quickAdd')} style={styles.blockHeader} />
      <SurfaceCard style={styles.quickCard}>
        <View style={styles.quickGrid}>
          {QUICK_CATEGORIES.map((category, index) => (
            <CategoryTile
              key={category.id}
              category={category}
              label={t(category.labelKey)}
              onPress={openAdd}
              delay={220 + index * 40}
              size="30%"
            />
          ))}
        </View>
      </SurfaceCard>


      <SectionHeader
        title={t('dashboard.todayReminders')}
        actionLabel={t('dashboard.viewAll')}
        onActionPress={() => navigation.navigate(ROUTES.REMINDERS)}
        style={styles.blockHeader}
      />
      {todayReminders.length === 0 ? (
        <SurfaceCard>
          <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
            {t('dashboard.noRemindersToday')}
          </Text>
        </SurfaceCard>
      ) : (
        todayReminders.map(reminder => (
          <ReminderCard
            key={reminder.id}
            reminder={reminder}
            t={t}
            onComplete={item => dispatch(completeReminder(item.id))}
            onSnooze={item => dispatch(snoozeReminder({id: item.id, minutes: 240}))}
            onEdit={() =>
              navigation.navigate(ROUTES.REMINDER_FORM, {reminder})
            }
          />
        ))
      )}


      <SectionHeader
        title={t('dashboard.recent')}
        actionLabel={t('dashboard.viewAll')}
        onActionPress={() => navigation.navigate(ROUTES.EXPENSE_HISTORY)}
        style={styles.blockHeader}
      />
      {recent.length === 0 ? (
        <EmptyState
          emoji="🧾"
          message={t('dashboard.noExpenses')}
          actionLabel={t('expenses.addTitle')}
          onActionPress={() => navigation.navigate(ROUTES.EXPENSES)}
        />
      ) : (
        <SurfaceCard style={styles.recentCard}>
          {recent.map(expense => (
            <ExpenseRow
              key={expense.id}
              expense={expense}
              categoryLabel={t(`category.${expense.category}`)}
            />
          ))}
        </SurfaceCard>
      )}
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  greeting: {marginBottom: 20},
  summaryRow: {flexDirection: 'row', gap: 12},
  summaryHalf: {flex: 1},
  block: {marginTop: 12},
  blockHeader: {marginTop: 24},
  quickCard: {paddingVertical: 12},
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  recentCard: {paddingVertical: 4},
});

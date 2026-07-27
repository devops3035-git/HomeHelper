import React, {useEffect, useState} from 'react';
import {Alert, FlatList, StyleSheet, View} from 'react-native';
import {Chip, Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';


import SurfaceCard from '../../components/cards/SurfaceCard';
import ExpenseRow from '../../components/cards/ExpenseRow';
import useAppTheme from '../../hooks/useAppTheme';
import EmptyState from '../../components/common/EmptyState';
import ScreenContainer from '../../components/common/ScreenContainer';
import {CATEGORIES} from '../../constants/categories';
import useTranslation from '../../hooks/useTranslation';
import {currentPeriod, monthLabel} from '../../utils/date';
import {formatCurrency} from '../../utils/format';
import {
  deleteExpense,
  fetchExpenses,
  selectExpenses,
  selectExpenseStatus,
} from './expensesSlice';


export default function ExpenseHistoryScreen() {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const expenses = useSelector(selectExpenses);
  const status = useSelector(selectExpenseStatus);
  const [category, setCategory] = useState(null);


  const period = currentPeriod();


  useEffect(() => {
    dispatch(fetchExpenses({...period, category}));
  }, [dispatch, category]); // eslint-disable-line react-hooks/exhaustive-deps


  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);


  const confirmDelete = expense => {
    Alert.alert(t('expenses.deleteConfirm'), expense.item || t(`category.${expense.category}`), [
      {text: t('common.cancel'), style: 'cancel'},
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => dispatch(deleteExpense(expense.id)),
      },
    ]);
  };


  return (
    <ScreenContainer edges={{top: false, bottom: true}}>
      <SurfaceCard tone="primary" style={styles.totalCard}>
        <Text variant="labelSmall" style={{color: theme.colors.onPrimaryContainer}}>
          {monthLabel(period.month, period.year).toUpperCase()}
        </Text>
        <Text
          variant="headlineMedium"
          style={{color: theme.colors.onPrimaryContainer, marginTop: 4}}>
          {formatCurrency(total)}
        </Text>
      </SurfaceCard>


      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={[{id: null, labelKey: 'common.all', emoji: '🗂'}, ...CATEGORIES]}
        keyExtractor={item => item.id ?? 'all'}
        contentContainerStyle={styles.filters}
        renderItem={({item}) => (
          <Chip
            selected={category === item.id}
            showSelectedCheck={false}
            onPress={() => setCategory(item.id)}
            style={[
              styles.filterChip,
              category === item.id && {backgroundColor: theme.colors.primaryContainer},
            ]}>
            {`${item.emoji} ${t(item.labelKey)}`}
          </Chip>
        )}
      />


      <FlatList
        data={expenses}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          status !== 'loading' ? (
            <EmptyState emoji="🧾" message={t('expenses.empty')} />
          ) : null
        }
        renderItem={({item}) => (
          <View style={styles.rowWrap}>
            <ExpenseRow
              expense={item}
              categoryLabel={t(`category.${item.category}`)}
              onDelete={confirmDelete}
            />
          </View>
        )}
      />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  totalCard: {marginTop: 8},
  filters: {paddingVertical: 16, gap: 8},
  filterChip: {marginRight: 0},
  list: {paddingBottom: 24},
  rowWrap: {paddingHorizontal: 4},
});

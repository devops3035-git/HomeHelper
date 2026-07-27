import {yupResolver} from '@hookform/resolvers/yup';
import React, {useEffect} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {StyleSheet} from 'react-native';
import {Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import BudgetProgressCard from '../../components/cards/BudgetProgressCard';
import SummaryCard from '../../components/cards/SummaryCard';
import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import ScreenContainer from '../../components/common/ScreenContainer';
import SectionHeader from '../../components/common/SectionHeader';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {currentPeriod, monthLabel} from '../../utils/date';
import {budgetSchema} from '../../utils/validation';
import {
  clearBudgetError,
  fetchBudgetSummary,
  saveBudget,
  selectBudgetError,
  selectBudgetSaving,
  selectBudgetSummary,
} from './budgetSlice';


/** Module 4. One number to set, three numbers to read. */
export default function BudgetScreen() {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();


  const summary = useSelector(selectBudgetSummary);
  const saving = useSelector(selectBudgetSaving);
  const error = useSelector(selectBudgetError);
  const {message, visible, showToast, hideToast} = useToast();


  const period = currentPeriod();


  const {control, handleSubmit, reset, formState} = useForm({
    resolver: yupResolver(budgetSchema),
    defaultValues: {amount: ''},
  });


  useEffect(() => {
    dispatch(fetchBudgetSummary(period));
  }, [dispatch, period.year, period.month]); // eslint-disable-line react-hooks/exhaustive-deps


  useEffect(() => {
    if (summary.budget > 0) {
      reset({amount: String(summary.budget)});
    }
  }, [summary.budget, reset]);


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearBudgetError());
    }
  }, [error, dispatch, showToast]);


  const onSubmit = async values => {
    const result = await dispatch(
      saveBudget({year: period.year, month: period.month, amount: values.amount}),
    );
    if (!result.error) {
      showToast(t('budget.saved'));
    }
  };


  return (
    <ScreenContainer scroll>
      <Text variant="displayLarge" style={{color: theme.colors.onBackground}}>
        {t('budget.title')}
      </Text>
      <Text variant="labelSmall" style={[styles.month, {color: theme.colors.secondary}]}>
        {monthLabel(period.month, period.year).toUpperCase()}
      </Text>


      <BudgetProgressCard
        summary={summary}
        style={styles.block}
        labels={{
          title: t('budget.progress'),
          spent: t('budget.spent'),
          budget: t('budget.monthly'),
          remaining: t('budget.remaining'),
          over: t('budget.over'),
        }}
      />


      <SummaryCard
        label={t('budget.remaining')}
        amount={summary.remaining}
        emoji={summary.over_budget ? '⚠️' : '🎯'}
        tone={summary.over_budget ? 'secondary' : 'primary'}
        delay={80}
        style={styles.block}
        caption={summary.budget === 0 ? t('budget.none') : undefined}
      />


      <SectionHeader
        title={summary.budget === 0 ? t('budget.set') : t('budget.update')}
        style={styles.header}
      />


      <Controller
        control={control}
        name="amount"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t('budget.monthly')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="numeric"
            placeholder="0"
            error={formState.errors.amount && t(formState.errors.amount.message)}
          />
        )}
      />


      <AppButton onPress={handleSubmit(onSubmit)} loading={saving} style={styles.submit}>
        {t('common.save')}
      </AppButton>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  month: {marginTop: 2},
  block: {marginTop: 16},
  header: {marginTop: 28},
  submit: {marginTop: 12},
});

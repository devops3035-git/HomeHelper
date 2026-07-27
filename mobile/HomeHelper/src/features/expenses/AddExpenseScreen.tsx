import {yupResolver} from '@hookform/resolvers/yup';
import React, {useEffect, useMemo, useState} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {KeyboardAvoidingView, Platform, StyleSheet, View} from 'react-native';
import {Chip, Text} from 'react-native-paper';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import SurfaceCard from '../../components/cards/SurfaceCard';
import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import ScreenContainer from '../../components/common/ScreenContainer';
import {CATEGORY_BY_ID} from '../../constants/categories';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {formatCurrency} from '../../utils/format';
import {expenseSchema} from '../../utils/validation';
import {
  addExpense,
  clearExpenseError,
  fetchCategoryItems,
  selectCategoryItems,
  selectExpenseError,
  selectExpenseSaving,
} from './expensesSlice';


/**
 * Module 3, step two. One amount field, optional item chips, save.
 * Suggestions seed the chips; anything the user types is remembered server-side.
 */
export default function AddExpenseScreen({route, navigation}) {
  const {categoryId} = route.params;
  const category = CATEGORY_BY_ID[categoryId] ?? CATEGORY_BY_ID.others;


  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const saving = useSelector(selectExpenseSaving);
  const error = useSelector(selectExpenseError);
  const savedItems = useSelector(selectCategoryItems);
  const {message, visible, showToast, hideToast} = useToast();


  const [selectedItem, setSelectedItem] = useState(null);
  const [typingNewItem, setTypingNewItem] = useState(false);


  const {control, handleSubmit, watch, formState} = useForm({
    resolver: yupResolver(expenseSchema),
    defaultValues: {amount: '', item: '', note: ''},
  });


  const amount = watch('amount');


  useEffect(() => {
    dispatch(fetchCategoryItems(categoryId));
  }, [dispatch, categoryId]);


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearExpenseError());
    }
  }, [error, dispatch, showToast]);


  const chips = useMemo(() => {
    const fromServer = savedItems
      .filter(item => item.category === categoryId)
      .map(item => item.name);
    return Array.from(new Set([...fromServer, ...category.suggestions]));
  }, [savedItems, categoryId, category.suggestions]);


  const onSubmit = async values => {
    const item = typingNewItem ? values.item?.trim() : selectedItem;
    const result = await dispatch(
      addExpense({
        category: categoryId,
        item: item || null,
        amount: values.amount,
        note: values.note,
        date: new Date(),
      }),
    );
    if (!result.error) {
      showToast(t('expenses.saved'));
      setTimeout(() => navigation.goBack(), 700);
    }
  };


  return (
    <ScreenContainer scroll edges={{top: false, bottom: true}}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Animated.View entering={FadeInDown.springify()}>
          <SurfaceCard style={styles.hero}>
            <View
              style={[
                styles.iconBox,
                {backgroundColor: category.tint, borderRadius: theme.radius.lg},
              ]}>
              <Text style={styles.emoji}>{category.emoji}</Text>
            </View>
            <Text variant="titleLarge" style={{color: theme.colors.onSurface}}>
              {t(category.labelKey)}
            </Text>
            <Text
              variant="displayLarge"
              style={[styles.preview, {color: theme.colors.primary}]}>
              {formatCurrency(amount || 0)}
            </Text>
          </SurfaceCard>
        </Animated.View>


        <Controller
          control={control}
          name="amount"
          render={({field: {onChange, onBlur, value}}) => (
            <AppTextInput
              label={t('common.amount')}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="numeric"
              placeholder="0"
              error={formState.errors.amount && t(formState.errors.amount.message)}
              style={styles.field}
            />
          )}
        />


        {chips.length > 0 && (
          <View style={styles.itemsBlock}>
            <Text variant="labelSmall" style={{color: theme.colors.onSurfaceVariant}}>
              {t('expenses.itemHint').toUpperCase()}
            </Text>
            <View style={styles.chips}>
              {chips.map(name => (
                <Chip
                  key={name}
                  selected={!typingNewItem && selectedItem === name}
                  showSelectedCheck={false}
                  onPress={() => {
                    setTypingNewItem(false);
                    setSelectedItem(prev => (prev === name ? null : name));
                  }}
                  style={
                    !typingNewItem && selectedItem === name
                      ? {backgroundColor: theme.colors.primaryContainer}
                      : undefined
                  }>
                  {name}
                </Chip>
              ))}
              <Chip
                icon="plus"
                selected={typingNewItem}
                showSelectedCheck={false}
                onPress={() => {
                  setSelectedItem(null);
                  setTypingNewItem(prev => !prev);
                }}
                style={
                  typingNewItem
                    ? {backgroundColor: theme.colors.secondaryContainer}
                    : undefined
                }>
                {t('expenses.newItem')}
              </Chip>
            </View>
          </View>
        )}


        {typingNewItem && (
          <Controller
            control={control}
            name="item"
            render={({field: {onChange, onBlur, value}}) => (
              <AppTextInput
                label={t('expenses.item')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize="words"
                error={formState.errors.item && t(formState.errors.item.message)}
                style={styles.field}
              />
            )}
          />
        )}


        <Controller
          control={control}
          name="note"
          render={({field: {onChange, onBlur, value}}) => (
            <AppTextInput
              label={t('common.note')}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              style={styles.field}
            />
          )}
        />


        <AppButton
          onPress={handleSubmit(onSubmit)}
          loading={saving}
          style={styles.submit}>
          {t('common.save')}
        </AppButton>
      </KeyboardAvoidingView>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  hero: {alignItems: 'center', paddingVertical: 24, marginTop: 8, marginBottom: 20},
  iconBox: {width: 72, height: 72, alignItems: 'center', justifyContent: 'center'},
  emoji: {fontSize: 32},
  preview: {marginTop: 8},
  field: {marginTop: 8},
  itemsBlock: {marginTop: 16},
  chips: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10},
  submit: {marginTop: 24},
});

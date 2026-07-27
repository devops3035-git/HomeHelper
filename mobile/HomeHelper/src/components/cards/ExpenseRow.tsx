import React from 'react';
import {StyleSheet, View} from 'react-native';
import {IconButton, Text, TouchableRipple} from 'react-native-paper';


import {CATEGORY_BY_ID} from '../../constants/categories';
import {formatShortDay} from '../../utils/date';
import {formatCurrency} from '../../utils/format';
import useAppTheme from '../../hooks/useAppTheme';

export interface Expense {
  id: string;
  category: string;
  item?: string | null;
  amount: number;
  date: string;
  note?: string | null;
}

interface ExpenseRowProps {
  expense: Expense;
  categoryLabel: string;
  onDelete?: (expense: Expense) => void;
  onPress?: () => void;
}


export default function ExpenseRow({expense, categoryLabel, onDelete, onPress}: ExpenseRowProps) {
  const theme = useAppTheme();
  const category = CATEGORY_BY_ID[expense.category] ?? CATEGORY_BY_ID.others;
  const title = expense.item || categoryLabel;


  return (
    <TouchableRipple onPress={onPress} style={styles.ripple}>
      <View style={styles.row}>
        <View
          style={[
            styles.icon,
            {backgroundColor: category.tint, borderRadius: theme.radius.md},
          ]}>
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>


        <View style={styles.body}>
          <Text variant="titleMedium" numberOfLines={1} style={{color: theme.colors.onSurface}}>
            {title}
          </Text>
          <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
            {expense.item ? `${categoryLabel} · ` : ''}
            {formatShortDay(expense.date)}
            {expense.note ? ` · ${expense.note}` : ''}
          </Text>
        </View>


        <Text variant="titleMedium" style={{color: theme.colors.onSurface}}>
          {formatCurrency(expense.amount)}
        </Text>


        {Boolean(onDelete) && (
          <IconButton
            icon="trash-can-outline"
            size={18}
            iconColor={theme.colors.onSurfaceVariant}
            onPress={() => onDelete?.(expense)}
            accessibilityLabel={`Delete ${title}`}
          />
        )}
      </View>
    </TouchableRipple>
  );
}


const styles = StyleSheet.create({
  ripple: {borderRadius: 16},
  row: {flexDirection: 'row', alignItems: 'center', paddingVertical: 10},
  icon: {width: 44, height: 44, alignItems: 'center', justifyContent: 'center'},
  emoji: {fontSize: 20},
  body: {flex: 1, marginLeft: 12, marginRight: 8},
});

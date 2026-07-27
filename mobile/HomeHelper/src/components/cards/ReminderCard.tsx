import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Chip, IconButton, Text, TouchableRipple} from 'react-native-paper';


import {REMINDER_TYPE_BY_ID, Recurrence} from '../../constants/reminders';
import {dueDescriptor, formatDay} from '../../utils/date';
import {formatCurrency} from '../../utils/format';
import useAppTheme from '../../hooks/useAppTheme';
import SurfaceCard from './SurfaceCard';

export interface Reminder {
  id: string;
  title: string;
  type: string;
  amount?: number | null;
  due_date: string;
  recurrence: Recurrence;
}

interface ReminderCardProps {
  reminder: Reminder;
  t: (key: string, params?: Record<string, string | number>) => string;
  onComplete: (reminder: Reminder) => void;
  onSnooze: (reminder: Reminder) => void;
  onEdit: () => void;
  onDelete?: (reminder: Reminder) => void;
  compact?: boolean;
}

export default function ReminderCard({
  reminder,
  t,
  onComplete,
  onSnooze,
  onEdit,
  onDelete,
  compact = false,
}: ReminderCardProps) {
  const theme = useAppTheme();
  const type = REMINDER_TYPE_BY_ID[reminder.type] ?? REMINDER_TYPE_BY_ID.custom;
  const due = dueDescriptor(reminder.due_date);
  const overdue = due.key === 'reminders.overdue';
  const dueColor = overdue ? theme.colors.error : theme.colors.onSurfaceVariant;


  return (
    <SurfaceCard style={styles.card}>
      <TouchableRipple onPress={onEdit} borderless style={styles.tap}>
        <View style={styles.row}>
          <View
            style={[
              styles.icon,
              {
                backgroundColor: theme.colors.secondaryContainer,
                borderRadius: theme.radius.md,
              },
            ]}>
            <Text style={styles.emoji}>{type.emoji}</Text>
          </View>


          <View style={styles.body}>
            <Text
              variant="titleMedium"
              numberOfLines={1}
              style={{color: theme.colors.onSurface}}>
              {reminder.title}
            </Text>
            <Text variant="bodyMedium" style={{color: dueColor}}>
              {formatDay(reminder.due_date)} · {t(due.key, due.params)}
            </Text>
          </View>


          {Boolean(reminder.amount) && (
            <Text variant="titleMedium" style={{color: theme.colors.onSurface}}>
              {formatCurrency(reminder.amount ?? 0)}
            </Text>
          )}


          {Boolean(onDelete) && (
            <IconButton
              icon="trash-can-outline"
              size={18}
              iconColor={theme.colors.onSurfaceVariant}
              onPress={() => onDelete?.(reminder)}
              accessibilityLabel={`Delete ${reminder.title}`}
            />
          )}
        </View>
      </TouchableRipple>


      {!compact && (
        <View style={styles.actions}>
          <Chip
            icon="check"
            mode="flat"
            compact
            onPress={() => onComplete(reminder)}
            style={{backgroundColor: theme.colors.primaryContainer}}
            textStyle={{color: theme.colors.onPrimaryContainer}}>
            {t('reminders.markDone')}
          </Chip>
          <Chip
            icon="clock-outline"
            mode="outlined"
            compact
            onPress={() => onSnooze(reminder)}
            style={styles.snooze}>
            {t('reminders.snooze')}
          </Chip>
          {reminder.recurrence !== 'none' && (
            <Chip icon="repeat" mode="outlined" compact style={styles.snooze} disabled>
              {t(`recurrence.${reminder.recurrence}`)}
            </Chip>
          )}
        </View>
      )}
    </SurfaceCard>
  );
}


const styles = StyleSheet.create({
  card: {marginBottom: 12},
  tap: {borderRadius: 16},
  row: {flexDirection: 'row', alignItems: 'center'},
  icon: {width: 44, height: 44, alignItems: 'center', justifyContent: 'center'},
  emoji: {fontSize: 20},
  body: {flex: 1, marginLeft: 12, marginRight: 8},
  actions: {flexDirection: 'row', marginTop: 14, flexWrap: 'wrap', gap: 8},
  snooze: {marginLeft: 0},
});

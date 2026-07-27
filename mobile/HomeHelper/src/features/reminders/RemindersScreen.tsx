import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState} from 'react';
import {Alert, FlatList, StyleSheet, View} from 'react-native';
import {FAB, Portal, SegmentedButtons, Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';


import ReminderCard from '../../components/cards/ReminderCard';
import useAppTheme from '../../hooks/useAppTheme';
import AppSnackbar from '../../components/common/AppSnackbar';
import EmptyState from '../../components/common/EmptyState';
import ScreenContainer from '../../components/common/ScreenContainer';
import {SNOOZE_OPTIONS} from '../../constants/reminders';
import {ROUTES} from '../../constants/routes';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {
  completeReminder,
  deleteReminder,
  fetchReminders,
  selectCompletedReminders,
  selectReminderStatus,
  selectUpcomingReminders,
  snoozeReminder,
} from './remindersSlice';


/** Module 6. Everything you forget, in one list. */
export default function RemindersScreen({navigation}) {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();


  const [tab, setTab] = useState('upcoming');
  const upcoming = useSelector(selectUpcomingReminders);
  const completed = useSelector(selectCompletedReminders);
  const status = useSelector(selectReminderStatus);
  const {message, visible, showToast, hideToast} = useToast();


  useFocusEffect(
    useCallback(() => {
      dispatch(fetchReminders());
    }, [dispatch]),
  );


  const data = tab === 'upcoming' ? upcoming : completed;


  const askSnooze = reminder => {
    Alert.alert(
      t('reminders.snooze'),
      reminder.title,
      [
        ...SNOOZE_OPTIONS.map(option => ({
          text: t(option.labelKey),
          onPress: () =>
            dispatch(snoozeReminder({id: reminder.id, minutes: option.minutes})),
        })),
        {text: t('common.cancel'), style: 'cancel'},
      ],
      {cancelable: true},
    );
  };


  const askDelete = reminder => {
    Alert.alert(t('common.delete'), reminder.title, [
      {text: t('common.cancel'), style: 'cancel'},
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => dispatch(deleteReminder(reminder.id)),
      },
    ]);
  };


  const markDone = async reminder => {
    const result = await dispatch(completeReminder(reminder.id));
    if (!result.error) {
      showToast(t('reminders.completedToast'));
    }
  };


  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="displayLarge" style={{color: theme.colors.onBackground}}>
          {t('reminders.title')}
        </Text>
        <Text
          variant="labelLarge"
          onPress={() => navigation.navigate(ROUTES.REMINDER_HISTORY)}
          style={{color: theme.colors.primary}}>
          {t('reminders.history')}
        </Text>
      </View>


      <SegmentedButtons
        value={tab}
        onValueChange={setTab}
        style={styles.segments}
        buttons={[
          {value: 'upcoming', label: t('reminders.upcoming')},
          {value: 'completed', label: t('reminders.completed')},
        ]}
      />


      <FlatList
        data={data}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          status !== 'loading' ? (
            <EmptyState
              emoji="🔔"
              message={t('reminders.empty')}
              actionLabel={t('reminders.add')}
              onActionPress={() => navigation.navigate(ROUTES.REMINDER_FORM, {})}
            />
          ) : null
        }
        renderItem={({item}) => (
          <ReminderCard
            reminder={item}
            t={t}
            compact={tab === 'completed'}
            onComplete={markDone}
            onSnooze={askSnooze}
            onDelete={askDelete}
            onEdit={() => navigation.navigate(ROUTES.REMINDER_FORM, {reminder: item})}
          />
        )}
      />


      <Portal>
        <FAB
          icon="plus"
          label={t('reminders.add')}
          onPress={() => navigation.navigate(ROUTES.REMINDER_FORM, {})}
          style={[styles.fab, {backgroundColor: theme.colors.secondary}]}
          color={theme.colors.onSecondary}
        />
      </Portal>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  segments: {marginTop: 16, marginBottom: 16},
  list: {paddingBottom: 120},
  fab: {position: 'absolute', right: 20, bottom: 96, borderRadius: 999},
});

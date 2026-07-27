import {yupResolver} from '@hookform/resolvers/yup';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, {useEffect, useState} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {Platform, ScrollView, StyleSheet, View} from 'react-native';
import {Chip, Text, TouchableRipple} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import SurfaceCard from '../../components/cards/SurfaceCard';
import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import ScreenContainer from '../../components/common/ScreenContainer';
import SectionHeader from '../../components/common/SectionHeader';
import {
  RECURRENCE_OPTIONS,
  REMINDER_TYPES,
  REMINDER_TYPE_BY_ID,
} from '../../constants/reminders';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {addDays, formatDay, toDate} from '../../utils/date';
import {reminderSchema} from '../../utils/validation';
import {
  clearReminderError,
  saveReminder,
  selectReminderError,
  selectReminderSaving,
} from './remindersSlice';


/** Booking date, renewal amount, repeat, notify — the four things a bill needs. */
export default function ReminderFormScreen({route, navigation}) {
  const existing = route.params?.reminder ?? null;


  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const saving = useSelector(selectReminderSaving);
  const error = useSelector(selectReminderError);
  const {message, visible, showToast, hideToast} = useToast();


  const [type, setType] = useState(existing?.type ?? 'gas_booking');
  const [recurrence, setRecurrence] = useState(
    existing?.recurrence ?? REMINDER_TYPE_BY_ID.gas_booking.defaultRecurrence,
  );
  const [dueDate, setDueDate] = useState(
    existing ? toDate(existing.due_date) : addDays(new Date(), 1),
  );
  const [pickerOpen, setPickerOpen] = useState(false);


  const {control, handleSubmit, setValue, formState} = useForm({
    resolver: yupResolver(reminderSchema),
    defaultValues: {
      title: existing?.title ?? '',
      amount: existing?.amount != null ? String(existing.amount) : '',
      notifyDaysBefore: String(existing?.notify_days_before ?? 1),
      note: existing?.note ?? '',
    },
  });


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearReminderError());
    }
  }, [error, dispatch, showToast]);


  const pickType = nextType => {
    setType(nextType.id);
    if (!existing) {
      setRecurrence(nextType.defaultRecurrence);
      setValue('title', t(nextType.labelKey));
    }
  };


  const onSubmit = async values => {
    const result = await dispatch(
      saveReminder({
        id: existing?.id,
        form: {
          title: values.title,
          type,
          amount: values.amount === '' ? null : values.amount,
          dueDate,
          recurrence,
          notifyDaysBefore: values.notifyDaysBefore,
          note: values.note,
        },
      }),
    );
    if (!result.error) {
      showToast(t('reminders.saved'));
      setTimeout(() => navigation.goBack(), 650);
    }
  };


  return (
    <ScreenContainer scroll edges={{top: false, bottom: true}}>
      <SectionHeader title={t('reminders.type')} style={styles.firstHeader} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.typeRow}>
          {REMINDER_TYPES.map(option => (
            <Chip
              key={option.id}
              selected={type === option.id}
              showSelectedCheck={false}
              onPress={() => pickType(option)}
              style={[
                styles.chip,
                type === option.id && {backgroundColor: theme.colors.primaryContainer},
              ]}>
              {`${option.emoji} ${t(option.labelKey)}`}
            </Chip>
          ))}
        </View>
      </ScrollView>


      <Controller
        control={control}
        name="title"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t('reminders.name')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={formState.errors.title && t(formState.errors.title.message)}
            style={styles.field}
          />
        )}
      />


      <TouchableRipple onPress={() => setPickerOpen(true)} borderless>
        <SurfaceCard style={styles.dateCard}>
          <Text variant="labelSmall" style={{color: theme.colors.onSurfaceVariant}}>
            {t('reminders.dueDate').toUpperCase()}
          </Text>
          <Text variant="titleLarge" style={{color: theme.colors.onSurface, marginTop: 4}}>
            📅 {formatDay(dueDate)}
          </Text>
        </SurfaceCard>
      </TouchableRipple>


      {pickerOpen && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          minimumDate={new Date()}
          onChange={(event, selected) => {
            setPickerOpen(Platform.OS === 'ios');
            if (selected) {
              setDueDate(selected);
            }
          }}
        />
      )}


      <Controller
        control={control}
        name="amount"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t('reminders.renewalAmount')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="numeric"
            error={formState.errors.amount && t(formState.errors.amount.message)}
            style={styles.field}
          />
        )}
      />


      <SectionHeader title={t('reminders.repeat')} style={styles.header} />
      <View style={styles.wrapRow}>
        {RECURRENCE_OPTIONS.map(option => (
          <Chip
            key={option.id}
            selected={recurrence === option.id}
            showSelectedCheck={false}
            onPress={() => setRecurrence(option.id)}
            style={[
              styles.chip,
              recurrence === option.id && {
                backgroundColor: theme.colors.secondaryContainer,
              },
            ]}>
            {t(option.labelKey)}
          </Chip>
        ))}
      </View>


      <Controller
        control={control}
        name="notifyDaysBefore"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t('reminders.notifyBefore')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="numeric"
            style={styles.field}
          />
        )}
      />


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


      <AppButton onPress={handleSubmit(onSubmit)} loading={saving} style={styles.submit}>
        {t('common.save')}
      </AppButton>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  firstHeader: {marginTop: 12},
  typeRow: {flexDirection: 'row', gap: 8, paddingBottom: 4},
  wrapRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  chip: {marginRight: 0},
  field: {marginTop: 16},
  dateCard: {marginTop: 16},
  header: {marginTop: 24},
  submit: {marginTop: 28},
});

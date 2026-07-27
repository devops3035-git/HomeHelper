import React, {useEffect} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';


import SurfaceCard from '../../components/cards/SurfaceCard';
import EmptyState from '../../components/common/EmptyState';
import useAppTheme from '../../hooks/useAppTheme';
import ScreenContainer from '../../components/common/ScreenContainer';
import {REMINDER_TYPE_BY_ID} from '../../constants/reminders';
import useTranslation from '../../hooks/useTranslation';
import {formatDay} from '../../utils/date';
import {formatCurrency} from '../../utils/format';
import {fetchReminderHistory, selectReminderHistory} from './remindersSlice';


export default function ReminderHistoryScreen() {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const history = useSelector(selectReminderHistory);


  useEffect(() => {
    dispatch(fetchReminderHistory(50));
  }, [dispatch]);


  return (
    <ScreenContainer edges={{top: false, bottom: true}}>
      <FlatList
        data={history}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState emoji="✅" message={t('reminders.historyEmpty')} />
        }
        renderItem={({item}) => {
          const type = REMINDER_TYPE_BY_ID[item.type] ?? REMINDER_TYPE_BY_ID.custom;
          return (
            <SurfaceCard style={styles.card}>
              <View style={styles.row}>
                <View
                  style={[
                    styles.icon,
                    {
                      backgroundColor: theme.colors.primaryContainer,
                      borderRadius: theme.radius.md,
                    },
                  ]}>
                  <Text style={styles.emoji}>{type.emoji}</Text>
                </View>
                <View style={styles.body}>
                  <Text variant="titleMedium" style={{color: theme.colors.onSurface}}>
                    {item.title}
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={{color: theme.colors.onSurfaceVariant}}>
                    {t('common.done')} · {formatDay(item.completed_at)}
                  </Text>
                </View>
                {Boolean(item.amount) && (
                  <Text variant="titleMedium" style={{color: theme.colors.onSurface}}>
                    {formatCurrency(item.amount)}
                  </Text>
                )}
              </View>
            </SurfaceCard>
          );
        }}
      />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  list: {paddingTop: 12, paddingBottom: 24},
  card: {marginBottom: 12},
  row: {flexDirection: 'row', alignItems: 'center'},
  icon: {width: 44, height: 44, alignItems: 'center', justifyContent: 'center'},
  emoji: {fontSize: 20},
  body: {flex: 1, marginLeft: 12},
});

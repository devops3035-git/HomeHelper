import React from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import {Divider, List, SegmentedButtons, Switch, Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';


import SurfaceCard from '../../components/cards/SurfaceCard';
import useAppTheme from '../../hooks/useAppTheme';
import AppButton from '../../components/common/AppButton';
import ScreenContainer from '../../components/common/ScreenContainer';
import SectionHeader from '../../components/common/SectionHeader';
import {ROUTES} from '../../constants/routes';
import useTranslation from '../../hooks/useTranslation';
import {logout, selectUser, updateProfile} from '../auth/authSlice';
import {
  selectLanguage,
  selectNotificationsEnabled,
  selectThemeMode,
  setLanguage,
  setNotificationsEnabled,
  setThemeMode,
} from './settingsSlice';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.SETTINGS
>;

export default function SettingsScreen({navigation} : Props) {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();


  const user = useSelector(selectUser);
  const themeMode = useSelector(selectThemeMode);
  const language = useSelector(selectLanguage);
  const notificationsEnabled = useSelector(selectNotificationsEnabled);


  const changeTheme = (value: 'light' | 'dark' | 'system') => {
    dispatch(setThemeMode(value));
    dispatch(updateProfile({theme: value}));
  };


  const changeLanguage = (value: 'en' | 'ta') => {
    dispatch(setLanguage(value));
    dispatch(updateProfile({language: value}));
  };


  const changeNotifications = (value: boolean)   => {
    dispatch(setNotificationsEnabled(value));
    dispatch(updateProfile({notifications_enabled: value}));
  };


  const confirmLogout = () => {
    Alert.alert(t('auth.logout'), t('auth.logoutConfirm'), [
      {text: t('common.cancel'), style: 'cancel'},
      {text: t('auth.logout'), style: 'destructive', onPress: () => dispatch(logout())},
    ]);
  };


  return (
    <ScreenContainer scroll>
      <Text variant="displayLarge" style={{color: theme.colors.onBackground}}>
        {t('settings.title')}
      </Text>


      <SurfaceCard style={styles.profileCard}>
        <List.Item
          title={user?.name}
          description={user?.email}
          left={props => <List.Icon {...props} icon="account-circle-outline" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate(ROUTES.PROFILE)}
          titleStyle={{color: theme.colors.onSurface}}
          descriptionStyle={{color: theme.colors.onSurfaceVariant}}
        />
      </SurfaceCard>


      <SectionHeader title={t('settings.appearance')} style={styles.header} />
      <SegmentedButtons
        value={themeMode}
        onValueChange={changeTheme}
        buttons={[
          {value: 'light', label: t('settings.light'), icon: 'white-balance-sunny'},
          {value: 'dark', label: t('settings.dark'), icon: 'weather-night'},
          {value: 'system', label: t('settings.system'), icon: 'cellphone'},
        ]}
      />


      <SectionHeader title={t('settings.language')} style={styles.header} />
      <SegmentedButtons
        value={language}
        onValueChange={changeLanguage}
        buttons={[
          {value: 'en', label: t('settings.english')},
          {value: 'ta', label: t('settings.tamil')},
        ]}
      />


      <SectionHeader title={t('settings.notifications')} style={styles.header} />
      <SurfaceCard>
        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <Text variant="titleMedium" style={{color: theme.colors.onSurface}}>
              {t('settings.notifications')}
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              {t('settings.notificationsHint')}
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={changeNotifications}
            color={theme.colors.primary}
          />
        </View>
      </SurfaceCard>


      <Divider style={styles.divider} />


      <SurfaceCard>
        <List.Item
          title={t('settings.about')}
          left={props => <List.Icon {...props} icon="information-outline" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate(ROUTES.ABOUT)}
          titleStyle={{color: theme.colors.onSurface}}
        />
      </SurfaceCard>


      <AppButton variant="ghost" onPress={confirmLogout} style={styles.logout}>
        {t('auth.logout')}
      </AppButton>
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  profileCard: {marginTop: 20, padding: 4},
  header: {marginTop: 28},
  switchRow: {flexDirection: 'row', alignItems: 'center'},
  switchText: {flex: 1, marginRight: 12},
  divider: {marginVertical: 24},
  logout: {marginTop: 20, marginBottom: 40},
});

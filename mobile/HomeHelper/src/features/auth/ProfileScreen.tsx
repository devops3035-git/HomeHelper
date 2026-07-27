import {yupResolver} from '@hookform/resolvers/yup';
import React, {useEffect} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {StyleSheet, View} from 'react-native';
import {Avatar, Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import ScreenContainer from '../../components/common/ScreenContainer';
import SurfaceCard from '../../components/cards/SurfaceCard';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {initialsOf} from '../../utils/format';
import {profileSchema} from '../../utils/validation';
import {
  clearAuthError,
  selectAuthError,
  selectAuthStatus,
  selectUser,
  updateProfile,
} from './authSlice';


export default function ProfileScreen() {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const {message, visible, showToast, hideToast} = useToast();


  const {control, handleSubmit, formState} = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {name: user?.name ?? ''},
  });


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch, showToast]);


  const onSubmit = async values => {
    const result = await dispatch(updateProfile({name: values.name}));
    if (!result.error) {
      showToast(t('profile.saved'));
    }
  };


  return (
    <ScreenContainer scroll edges={{top: false, bottom: true}}>
      <SurfaceCard style={styles.identity}>
        <View style={styles.identityRow}>
          <Avatar.Text
            size={64}
            label={initialsOf(user?.name || 'H H')}
            style={{backgroundColor: theme.colors.secondaryContainer}}
            labelStyle={{color: theme.colors.onSecondaryContainer}}
          />
          <View style={styles.identityText}>
            <Text variant="titleLarge" style={{color: theme.colors.onSurface}}>
              {user?.name}
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              {user?.email}
            </Text>
          </View>
        </View>
      </SurfaceCard>


      <Controller
        control={control}
        name="name"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t('auth.name')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="words"
            error={formState.errors.name && t(formState.errors.name.message)}
          />
        )}
      />


      <AppButton
        onPress={handleSubmit(onSubmit)}
        loading={status === 'loading'}
        style={styles.submit}>
        {t('common.save')}
      </AppButton>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  identity: {marginBottom: 20, marginTop: 8},
  identityRow: {flexDirection: 'row', alignItems: 'center'},
  identityText: {marginLeft: 16, flex: 1},
  submit: {marginTop: 12},
});

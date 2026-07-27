import {yupResolver} from '@hookform/resolvers/yup';
import React, {useEffect} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {StyleSheet} from 'react-native';
import {Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import ScreenContainer from '../../components/common/ScreenContainer';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {forgotPasswordSchema} from '../../utils/validation';
import {
  clearAuthError,
  selectAuthError,
  selectAuthStatus,
  selectResetEmailSent,
  sendPasswordReset,
} from './authSlice';


export default function ForgotPasswordScreen({navigation}) {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const sent = useSelector(selectResetEmailSent);
  const {message, visible, showToast, hideToast} = useToast();


  const {control, handleSubmit, formState} = useForm({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {email: ''},
  });


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch, showToast]);


  useEffect(() => {
    if (sent) {
      showToast(t('auth.resetSent'));
      const timer = setTimeout(() => {
        dispatch(clearAuthError());
        navigation.goBack();
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [sent, showToast, t, dispatch, navigation]);


  return (
    <ScreenContainer scroll contentStyle={styles.content}>
      <Text
        variant="headlineMedium"
        style={{color: theme.colors.onBackground}}>
        {t('auth.forgotTitle')}
      </Text>
      <Text
        variant="bodyLarge"
        style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
        {t('auth.forgotSubtitle')}
      </Text>


      <Controller
        control={control}
        name="email"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t('auth.email')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="email-address"
            autoCapitalize="none"
            error={formState.errors.email && t(formState.errors.email.message)}
          />
        )}
      />


      <AppButton
        onPress={handleSubmit(values => dispatch(sendPasswordReset(values.email)))}
        loading={status === 'loading'}
        style={styles.submit}>
        {t('auth.sendReset')}
      </AppButton>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  content: {flexGrow: 1, justifyContent: 'center'},
  subtitle: {marginTop: 6, marginBottom: 24},
  submit: {marginTop: 12},
});

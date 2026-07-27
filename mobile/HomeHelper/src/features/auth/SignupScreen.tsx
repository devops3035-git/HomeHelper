import {yupResolver} from '@hookform/resolvers/yup';
import React, {useEffect} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {KeyboardAvoidingView, Platform, StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import Animated, {FadeInUp} from 'react-native-reanimated';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import BrandLogo from '../../components/common/BrandLogo';
import ScreenContainer from '../../components/common/ScreenContainer';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {signupSchema} from '../../utils/validation';
import {
  clearAuthError,
  selectAuthError,
  selectAuthStatus,
  signup,
} from './authSlice';


export default function SignupScreen({navigation}) {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const {message, visible, showToast, hideToast} = useToast();


  const {control, handleSubmit, formState} = useForm({
    resolver: yupResolver(signupSchema),
    defaultValues: {name: '', email: '', password: '', confirmPassword: ''},
  });


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch, showToast]);


  const onSubmit = values =>
    dispatch(signup({name: values.name, email: values.email, password: values.password}));


  return (
    <ScreenContainer scroll contentStyle={styles.content}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <View style={styles.header}>
          <BrandLogo size={92} showTagline={false} />
        </View>


        <Animated.View entering={FadeInUp.springify()}>
          <Text
            variant="headlineMedium"
            style={[styles.title, {color: theme.colors.onBackground}]}>
            {t('auth.signupTitle')}
          </Text>
          <Text
            variant="bodyLarge"
            style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
            {t('auth.signupSubtitle')}
          </Text>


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


          <Controller
            control={control}
            name="password"
            render={({field: {onChange, onBlur, value}}) => (
              <AppTextInput
                label={t('auth.password')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry
                autoCapitalize="none"
                error={formState.errors.password && t(formState.errors.password.message)}
              />
            )}
          />


          <Controller
            control={control}
            name="confirmPassword"
            render={({field: {onChange, onBlur, value}}) => (
              <AppTextInput
                label={t('auth.confirmPassword')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry
                autoCapitalize="none"
                error={
                  formState.errors.confirmPassword &&
                  t(formState.errors.confirmPassword.message)
                }
              />
            )}
          />


          <AppButton
            onPress={handleSubmit(onSubmit)}
            loading={status === 'loading'}
            style={styles.submit}>
            {t('auth.signup')}
          </AppButton>


          <View style={styles.footer}>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              {t('auth.hasAccount')}{' '}
            </Text>
            <Text
              variant="labelLarge"
              onPress={() => navigation.goBack()}
              style={{color: theme.colors.secondary}}>
              {t('auth.login')}
            </Text>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>


      <AppSnackbar visible={visible} message={message} onDismiss={hideToast} />
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  flex: {flex: 1},
  content: {flexGrow: 1, justifyContent: 'center'},
  header: {alignItems: 'center', marginBottom: 8},
  title: {textAlign: 'center'},
  subtitle: {textAlign: 'center', marginTop: 4, marginBottom: 20},
  submit: {marginTop: 16},
  footer: {flexDirection: 'row', justifyContent: 'center', marginTop: 20},
});

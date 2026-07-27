import {yupResolver} from '@hookform/resolvers/yup';
import React, {useEffect} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {KeyboardAvoidingView, Platform, StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import Animated, {FadeInDown, FadeInUp} from 'react-native-reanimated';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import AppButton from '../../components/common/AppButton';
import AppSnackbar from '../../components/common/AppSnackbar';
import AppTextInput from '../../components/common/AppTextInput';
import BrandLogo from '../../components/common/BrandLogo';
import ScreenContainer from '../../components/common/ScreenContainer';
import {ROUTES} from '../../constants/routes';
import useToast from '../../hooks/useToast';
import useTranslation from '../../hooks/useTranslation';
import {loginSchema} from '../../utils/validation';
import {
  clearAuthError,
  login,
  selectAuthError,
  selectAuthStatus,
} from './authSlice';


export default function LoginScreen({navigation}) {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const {message, visible, showToast, hideToast} = useToast();


  const {control, handleSubmit, formState} = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {email: '', password: ''},
  });


  useEffect(() => {
    if (error) {
      showToast(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch, showToast]);


  const onSubmit = values => dispatch(login(values));


  return (
    <ScreenContainer scroll contentStyle={styles.content}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <Animated.View entering={FadeInDown.springify()} style={styles.header}>
          <BrandLogo size={132} />
        </Animated.View>


        <Animated.View entering={FadeInUp.delay(120).springify()}>
          <Text
            variant="headlineMedium"
            style={[styles.title, {color: theme.colors.onBackground}]}>
            {t('auth.welcome')}
          </Text>
          <Text
            variant="bodyLarge"
            style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
            {t('auth.loginSubtitle')}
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


          <Text
            variant="labelLarge"
            onPress={() => navigation.navigate(ROUTES.FORGOT_PASSWORD)}
            style={[styles.forgot, {color: theme.colors.primary}]}>
            {t('auth.forgot')}
          </Text>


          <AppButton
            onPress={handleSubmit(onSubmit)}
            loading={status === 'loading'}
            style={styles.submit}>
            {t('auth.login')}
          </AppButton>


          <View style={styles.footer}>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              {t('auth.noAccount')}{' '}
            </Text>
            <Text
              variant="labelLarge"
              onPress={() => navigation.navigate(ROUTES.SIGNUP)}
              style={{color: theme.colors.secondary}}>
              {t('auth.signup')}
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
  header: {alignItems: 'center', marginBottom: 20},
  title: {textAlign: 'center'},
  subtitle: {textAlign: 'center', marginBottom: 24, marginTop: 4},
  forgot: {alignSelf: 'flex-end', marginTop: 4, marginBottom: 20},
  submit: {marginTop: 4},
  footer: {flexDirection: 'row', justifyContent: 'center', marginTop: 20},
});

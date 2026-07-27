import React from 'react';
import {StyleSheet, StyleProp, ViewStyle} from 'react-native';
import {Button} from 'react-native-paper';
import {IconSource} from 'react-native-paper/lib/typescript/components/Icon';
import useAppTheme from '../../hooks/useAppTheme';


type Variant = 'primary' | 'secondary' | 'ghost';

interface AppButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  icon?: IconSource;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}

/**
 * One button, three intents. Labels say what happens: "Save budget", not "Submit".
 */
export default function AppButton({
  children,
  onPress,
  variant = 'primary', // primary | secondary | ghost
  loading = false,
  disabled = false,
  icon,
  style,
  compact = false,
}: AppButtonProps) {
  const theme = useAppTheme();


  const mode = variant === 'ghost' ? 'text' : 'contained';
  const buttonColor =
    variant === 'primary'
      ? theme.colors.primary
      : variant === 'secondary'
      ? theme.colors.secondary
      : undefined;


  return (
    <Button
      mode={mode}
      onPress={onPress}
      loading={loading}
      disabled={disabled || loading}
      icon={icon}
      compact={compact}
      buttonColor={buttonColor}
      textColor={variant === 'ghost' ? theme.colors.primary : undefined}
      contentStyle={styles.content}
      style={[styles.button, {borderRadius: theme.radius.pill}, style]}
      labelStyle={styles.label}>
      {children}
    </Button>
  );
}


const styles = StyleSheet.create({
  button: {overflow: 'hidden'},
  content: {height: 52},
  label: {fontSize: 15, fontWeight: '700', letterSpacing: 0.2},
});

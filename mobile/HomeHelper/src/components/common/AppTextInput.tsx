import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {HelperText, TextInput, TextInputProps} from 'react-native-paper';
import useAppTheme from '../../hooks/useAppTheme';

interface AppTextInputProps {
  label?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onBlur?: () => void;
  error?: React.ReactNode;
  left?: TextInputProps['left'];
  right?: TextInputProps['right'];
  keyboardType?: TextInputProps['keyboardType'];
  secureTextEntry?: boolean;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  placeholder?: string;
  multiline?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Controlled input for react-hook-form. `errorKey` is an i18n key so error copy
 * stays translatable; the screen passes `t` in.
 */
export default function AppTextInput({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  left,
  right,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'sentences',
  placeholder,
  multiline = false,
  style,
}: AppTextInputProps) {
  const theme = useAppTheme();


  return (
    <View style={[styles.wrapper, style]}>
      <TextInput
        mode="outlined"
        label={label}
        value={value ?? ''}
        onChangeText={onChangeText}
        onBlur={onBlur}
        error={Boolean(error)}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        placeholder={placeholder}
        multiline={multiline}
        left={left}
        right={right}
        outlineStyle={{borderRadius: theme.radius.md, borderWidth: 1.5}}
        style={{backgroundColor: theme.colors.surface}}
      />
      {Boolean(error) && (
        <HelperText type="error" visible>
          {error}
        </HelperText>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {marginBottom: 4},
});

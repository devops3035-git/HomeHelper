import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ActivityIndicator, Text} from 'react-native-paper';

import useAppTheme from '../../hooks/useAppTheme';

interface LoadingOverlayProps {
  visible: boolean;
  label?: string;
}
export default function LoadingOverlay({visible, label} :LoadingOverlayProps) {
  const theme = useAppTheme();
  if (!visible) {
    return null;
  }


  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        styles.overlay,
        {backgroundColor: theme.colors.background + 'CC'},
      ]}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {Boolean(label) && (
        <Text
          variant="bodyMedium"
          style={[styles.label, {color: theme.colors.onSurfaceVariant}]}>
          {label}
        </Text>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  overlay: {alignItems: 'center', justifyContent: 'center', zIndex: 10},
  label: {marginTop: 12},
});

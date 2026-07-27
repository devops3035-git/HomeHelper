import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';


import AppButton from './AppButton';
import useAppTheme from '../../hooks/useAppTheme';
interface EmptyStateProps {
  emoji?: string;
  message: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

/** An empty screen is an invitation to act, so it always offers the next step. */
export default function EmptyState({emoji = '🏡', message, actionLabel, onActionPress} : EmptyStateProps) {
  const theme = useAppTheme();


  return (
    <View style={[styles.wrapper, {paddingVertical: theme.spacing.xl}]}>
      <View
        style={[
          styles.badge,
          {
            backgroundColor: theme.colors.primaryContainer,
            borderRadius: theme.radius.pill,
          },
        ]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text
        variant="bodyMedium"
        style={[styles.message, {color: theme.colors.onSurfaceVariant}]}>
        {message}
      </Text>
      {Boolean(actionLabel) && (
        <AppButton onPress={onActionPress} style={styles.action}>
          {actionLabel}
        </AppButton>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {alignItems: 'center', justifyContent: 'center'},
  badge: {width: 72, height: 72, alignItems: 'center', justifyContent: 'center'},
  emoji: {fontSize: 32},
  message: {marginTop: 16, textAlign: 'center', maxWidth: 280},
  action: {marginTop: 20, minWidth: 200},
});

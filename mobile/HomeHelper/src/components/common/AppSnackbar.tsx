import React from 'react';
import {Snackbar} from 'react-native-paper';
import useAppTheme from '../../hooks/useAppTheme';


export default function AppSnackbar({visible, message, onDismiss, actionLabel}) {
  const theme = useAppTheme();


  return (
    <Snackbar
      visible={visible}
      onDismiss={onDismiss}
      duration={2600}
      action={actionLabel ? {label: actionLabel, onPress: onDismiss} : undefined}
      style={{
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.onSurface,
      }}>
      {message}
    </Snackbar>
  );
}

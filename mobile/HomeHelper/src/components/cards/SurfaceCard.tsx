import React from 'react';
import {StyleSheet, View, StyleProp, ViewStyle} from 'react-native';
import useAppTheme from '../../hooks/useAppTheme';

type Tone = 'surface' | 'secondary' | 'primary';

interface SurfaceCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: Tone;
}

/** The one rounded card the whole app is built from. */
export default function SurfaceCard({children, style, tone = 'surface'}: SurfaceCardProps) {
  const theme = useAppTheme();


  const background =
    tone === 'primary'
      ? theme.colors.primaryContainer
      : tone === 'secondary'
      ? theme.colors.secondaryContainer
      : theme.colors.elevation.level1;


  return (
    <View
      style={[
        styles.card,
        theme.shadow.card,
        {
          backgroundColor: background,
          borderRadius: theme.radius.lg,
          borderColor: theme.colors.outline,
          padding: theme.spacing.md,
        },
        style,
      ]}>
      {children}
    </View>
  );
}


const styles = StyleSheet.create({
  card: {borderWidth: StyleSheet.hairlineWidth},
});

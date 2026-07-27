import React from 'react';
import {StyleSheet, View, StyleProp, ViewStyle} from 'react-native';
import {Text} from 'react-native-paper';
import Animated, {FadeInDown} from 'react-native-reanimated';


import {formatCurrency} from '../../utils/format';
import useAppTheme from '../../hooks/useAppTheme';
import SurfaceCard from './SurfaceCard';

type Tone = 'surface' | 'secondary' | 'primary';
interface SummaryCardProps {
  label: string;
  amount: number;
  emoji: string;
  tone?: Tone;
  caption?: string;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}

/** Big number, small label. Used for "spent" and "remaining" on the dashboard. */
export default function SummaryCard({
  label,
  amount,
  emoji,
  tone = 'surface',
  caption,
  delay = 0,
  style,
}: SummaryCardProps) {
  const theme = useAppTheme();


  const valueColor =
    tone === 'secondary'
      ? theme.colors.onSecondaryContainer
      : tone === 'primary'
      ? theme.colors.onPrimaryContainer
      : theme.colors.onSurface;


  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()} style={style}>
      <SurfaceCard tone={tone} style={styles.card}>
        <View style={styles.row}>
          <Text variant="labelSmall" style={{color: valueColor, opacity: 0.75}}>
            {label.toUpperCase()}
          </Text>
          <Text style={styles.emoji}>{emoji}</Text>
        </View>
        <Text
          variant="headlineMedium"
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[styles.amount, {color: valueColor}]}>
          {formatCurrency(amount)}
        </Text>
        {Boolean(caption) && (
          <Text variant="bodyMedium" style={{color: valueColor, opacity: 0.7}}>
            {caption}
          </Text>
        )}
      </SurfaceCard>
    </Animated.View>
  );
}


const styles = StyleSheet.create({
  card: {},
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  emoji: {fontSize: 16},
  amount: {marginTop: 6, marginBottom: 2},
});

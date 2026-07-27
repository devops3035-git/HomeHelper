import React from 'react';
import {StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import {ProgressBar, Text} from 'react-native-paper';
import Animated, {FadeInDown} from 'react-native-reanimated';


import {formatCurrency, toPercent} from '../../utils/format';
import useAppTheme from '../../hooks/useAppTheme';
import SurfaceCard from './SurfaceCard';

export interface BudgetSummary {
  progress?: number;
  spent: number;
  budget: number;
  remaining: number;
  over_budget: boolean;
}

export interface BudgetProgressLabels {
  title: string;
  spent: string;
  budget: string;
  remaining: string;
  over: string;
  action?: string;
}

interface BudgetProgressCardProps {
  summary: BudgetSummary;
  labels: BudgetProgressLabels;
  onPress?: () => void;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}

export default function BudgetProgressCard({
  summary,
  labels,
  onPress,
  delay = 0,
  style,
} : BudgetProgressCardProps) {
  const theme = useAppTheme();
  const progress = Math.min(summary.progress ?? 0, 1);
  const barColor = summary.over_budget ? theme.colors.error : theme.colors.primary;


  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()} style={style}>
      <SurfaceCard style={undefined}>
        <View style={styles.headerRow}>
          <Text variant="titleMedium" style={{color: theme.colors.onSurface}}>
            {labels.title}
          </Text>
          <Text variant="labelLarge" style={{color: barColor}}>
            {toPercent(summary.progress ?? 0)}
          </Text>
        </View>


        <ProgressBar
          progress={progress}
          color={barColor}
          style={[styles.bar, {backgroundColor: theme.colors.outlineVariant}]}
        />


        <View style={styles.statsRow}>
          <Stat
            label={labels.spent}
            value={formatCurrency(summary.spent)}
            color={theme.colors.onSurface}
            subColor={theme.colors.onSurfaceVariant}
          />
          <Stat
            label={labels.budget}
            value={formatCurrency(summary.budget)}
            color={theme.colors.onSurface}
            subColor={theme.colors.onSurfaceVariant}
            align="center"
          />
          <Stat
            label={labels.remaining}
            value={formatCurrency(summary.remaining)}
            color={summary.over_budget ? theme.colors.error : theme.colors.success}
            subColor={theme.colors.onSurfaceVariant}
            align="right"
          />
        </View>


        {summary.over_budget && (
          <Text
            variant="bodyMedium"
            style={[styles.warning, {color: theme.colors.error}]}>
            {labels.over}
          </Text>
        )}


        {Boolean(onPress && labels.action) && (
          <Text
            variant="labelLarge"
            onPress={onPress}
            style={[styles.action, {color: theme.colors.primary}]}>
            {labels.action}
          </Text>
        )}
      </SurfaceCard>
    </Animated.View>
  );
}

interface StatProps {
  label: string;
  value: string;
  color: string;
  subColor: string;
  align?: 'left' | 'center' | 'right';
}
function Stat({label, value, color, subColor, align = 'left'} : StatProps) {
  return (
    <View style={{flex: 1, alignItems: alignToFlex(align)}}>
      <Text variant="labelSmall" style={{color: subColor}}>
        {label.toUpperCase()}
      </Text>
      <Text variant="titleMedium" style={{color, marginTop: 2}}>
        {value}
      </Text>
    </View>
  );
}


function alignToFlex(align: 'left' | 'center' | 'right'): 'flex-start' | 'center' | 'flex-end' {
  if (align === 'center') {
    return 'center';
  }
  if (align === 'right') {
    return 'flex-end';
  }
  return 'flex-start';
}


const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bar: {height: 10, borderRadius: 999},
  statsRow: {flexDirection: 'row', marginTop: 16},
  warning: {marginTop: 12},
  action: {marginTop: 14},
});

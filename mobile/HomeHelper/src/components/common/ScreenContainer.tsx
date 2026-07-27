import React from 'react';
import {ScrollView, StyleSheet, View, StyleProp, ViewStyle, ScrollViewProps} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import useAppTheme from '../../hooks/useAppTheme';

interface ScreenEdges {
  top?: boolean;
  bottom?: boolean;
}

interface ScreenContainerProps {
  children: React.ReactNode;
  scroll?: boolean;
  refreshControl?: ScrollViewProps['refreshControl'];
  contentStyle?: StyleProp<ViewStyle>;
  edges?: ScreenEdges;
}
/**
 * Every screen sits on this: safe-area aware, consistent gutters, optional scroll.
 */
export default function ScreenContainer({
  children,
  scroll = false,
  refreshControl,
  contentStyle,
  edges = {top: true, bottom: false},
}: ScreenContainerProps) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();


  const padding = {
    paddingTop: edges.top ? insets.top + theme.spacing.xs : theme.spacing.xs,
    paddingBottom: edges.bottom ? insets.bottom + theme.spacing.md : theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  };


  if (scroll) {
    return (
      <ScrollView
        style={[styles.flex, {backgroundColor: theme.colors.background}]}
        contentContainerStyle={[padding, contentStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}>
        {children}
      </ScrollView>
    );
  }


  return (
    <View
      style={[
        styles.flex,
        {backgroundColor: theme.colors.background},
        padding,
        contentStyle,
      ]}>
      {children}
    </View>
  );
}


const styles = StyleSheet.create({
  flex: {flex: 1},
});

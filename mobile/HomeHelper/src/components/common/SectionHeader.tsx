import React from 'react';
import {StyleSheet, View, StyleProp, ViewStyle} from 'react-native';
import {Text, TouchableRipple} from 'react-native-paper';
import useAppTheme from '../../hooks/useAppTheme';
interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function SectionHeader({title, actionLabel, onActionPress, style} : SectionHeaderProps) {
  const theme = useAppTheme();


  return (
    <View style={[styles.row, {marginBottom: theme.spacing.sm}, style]}>
      <Text variant="titleMedium" style={{color: theme.colors.onBackground}}>
        {title}
      </Text>
      {Boolean(actionLabel) && (
        <TouchableRipple onPress={onActionPress} borderless>
          <Text variant="labelLarge" style={{color: theme.colors.primary}}>
            {actionLabel}
          </Text>
        </TouchableRipple>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

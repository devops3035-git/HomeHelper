import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import Animated, {FadeInDown} from 'react-native-reanimated';


import CategoryTile from '../../components/cards/CategoryTile';
import ScreenContainer from '../../components/common/ScreenContainer';
import useAppTheme from '../../hooks/useAppTheme';
import {CATEGORIES} from '../../constants/categories';
import {ROUTES} from '../../constants/routes';
import useTranslation from '../../hooks/useTranslation';


/** Module 3: the icon grid. Tap an icon, type an amount, done. */
export default function ExpensesScreen({navigation}) {
  const theme = useAppTheme();
  const {t} = useTranslation();


  return (
    <ScreenContainer scroll>
      <Animated.View entering={FadeInDown.springify()} style={styles.header}>
        <Text variant="displayLarge" style={{color: theme.colors.onBackground}}>
          {t('expenses.title')}
        </Text>
        <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
          {t('expenses.pickCategory')}
        </Text>
      </Animated.View>


      <View style={styles.grid}>
        {CATEGORIES.map((category, index) => (
          <CategoryTile
            key={category.id}
            category={category}
            label={t(category.labelKey)}
            delay={index * 30}
            size="30%"
            onPress={() =>
              navigation.navigate(ROUTES.ADD_EXPENSE, {categoryId: category.id})
            }
          />
        ))}
      </View>


      <Text
        variant="labelLarge"
        onPress={() => navigation.navigate(ROUTES.EXPENSE_HISTORY)}
        style={[styles.link, {color: theme.colors.primary}]}>
        {t('expenses.history')}
      </Text>
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  header: {marginBottom: 24},
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  link: {marginTop: 28, textAlign: 'center'},
});

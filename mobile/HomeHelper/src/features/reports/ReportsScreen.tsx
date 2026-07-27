import React, {useEffect, useMemo} from 'react';
import {Dimensions, ScrollView, StyleSheet, View} from 'react-native';
import {Chip, SegmentedButtons, Text} from 'react-native-paper';
import {BarChart, PieChart} from 'react-native-chart-kit';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {useDispatch, useSelector} from 'react-redux';
import useAppTheme from '../../hooks/useAppTheme';


import SurfaceCard from '../../components/cards/SurfaceCard';
import EmptyState from '../../components/common/EmptyState';
import ScreenContainer from '../../components/common/ScreenContainer';
import SectionHeader from '../../components/common/SectionHeader';
import {CATEGORY_BY_ID} from '../../constants/categories';
import useTranslation from '../../hooks/useTranslation';
import {MONTH_NAMES, currentPeriod, yearOptions} from '../../utils/date';
import {formatCurrency} from '../../utils/format';
import {
  fetchMonthlyReport,
  fetchYearlyReport,
  selectMonthlyReport,
  selectReportMode,
  selectReportMonth,
  selectReportYear,
  selectYearlyReport,
  setReportMode,
  setReportMonth,
  setReportYear,
} from './reportsSlice';


const CHART_WIDTH = Dimensions.get('window').width - 64;


const SLICE_COLORS = [
  '#29B6F0', '#FB5375', '#2FAF6B', '#F5A524', '#7C6BF7',
  '#00BFA6', '#FF7A45', '#5B8DEF', '#E5484D', '#8E9AAF',
];


/** Module 5. Two charts, one filter row. Nothing else. */
export default function ReportsScreen() {
  const theme = useAppTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();


  const mode = useSelector(selectReportMode);
  const year = useSelector(selectReportYear);
  const month = useSelector(selectReportMonth);
  const monthly = useSelector(selectMonthlyReport);
  const yearly = useSelector(selectYearlyReport);


  useEffect(() => {
    if (mode === 'monthly') {
      dispatch(fetchMonthlyReport({year, month}));
    } else {
      dispatch(fetchYearlyReport({year}));
    }
  }, [dispatch, mode, year, month]);


  const chartConfig = useMemo(
    () => ({
      backgroundGradientFrom: theme.colors.elevation.level1,
      backgroundGradientTo: theme.colors.elevation.level1,
      decimalPlaces: 0,
      color: (opacity = 1) => `rgba(41, 182, 240, ${opacity})`,
      labelColor: () => theme.colors.onSurfaceVariant,
      barPercentage: 0.6,
      propsForBackgroundLines: {stroke: theme.colors.outlineVariant},
    }),
    [theme],
  );


  const report = mode === 'monthly' ? monthly : yearly;
  const hasData = Boolean(report && report.total > 0);


  const barData = useMemo(() => {
    if (!hasData) {
      return {labels: [], datasets: [{data: []}]};
    }
    if (mode === 'monthly') {
      const days = monthly.by_day;
      return {
        labels: days.map(d => String(d.day)),
        datasets: [{data: days.map(d => d.total)}],
      };
    }
    return {
      labels: MONTH_NAMES,
      datasets: [{data: yearly.by_month.map(m => m.total)}],
    };
  }, [hasData, mode, monthly, yearly]);


  const pieData = useMemo(() => {
    if (!hasData) {
      return [];
    }
    return report.by_category.slice(0, 8).map((entry, index) => ({
      name: `${CATEGORY_BY_ID[entry.category]?.emoji ?? ''} ${t(
        `category.${entry.category}`,
      )}`,
      amount: entry.total,
      color: SLICE_COLORS[index % SLICE_COLORS.length],
      legendFontColor: theme.colors.onSurfaceVariant,
      legendFontSize: 12,
    }));
  }, [hasData, report, t, theme]);


  return (
    <ScreenContainer scroll>
      <Text variant="displayLarge" style={{color: theme.colors.onBackground}}>
        {t('reports.title')}
      </Text>


      <SegmentedButtons
        value={mode}
        onValueChange={value => dispatch(setReportMode(value))}
        style={styles.segments}
        buttons={[
          {value: 'monthly', label: t('reports.monthly')},
          {value: 'yearly', label: t('reports.yearly')},
        ]}
      />


      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        {yearOptions(5).map(option => (
          <Chip
            key={option}
            selected={year === option}
            showSelectedCheck={false}
            onPress={() => dispatch(setReportYear(option))}
            style={[
              styles.chip,
              year === option && {backgroundColor: theme.colors.primaryContainer},
            ]}>
            {option}
          </Chip>
        ))}
      </ScrollView>


      {mode === 'monthly' && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {MONTH_NAMES.map((name, index) => (
            <Chip
              key={name}
              selected={month === index + 1}
              showSelectedCheck={false}
              onPress={() => dispatch(setReportMonth(index + 1))}
              style={[
                styles.chip,
                month === index + 1 && {
                  backgroundColor: theme.colors.secondaryContainer,
                },
              ]}>
              {name}
            </Chip>
          ))}
        </ScrollView>
      )}


      {!hasData ? (
        <EmptyState emoji="📊" message={t('reports.empty')} />
      ) : (
        <>
          <Animated.View entering={FadeInDown.springify()}>
            <SurfaceCard tone="primary" style={styles.totalCard}>
              <Text variant="labelSmall" style={{color: theme.colors.onPrimaryContainer}}>
                {t('reports.total').toUpperCase()}
              </Text>
              <Text
                variant="displayLarge"
                style={{color: theme.colors.onPrimaryContainer, marginTop: 4}}>
                {formatCurrency(report.total)}
              </Text>
            </SurfaceCard>
          </Animated.View>


          <SectionHeader
            title={mode === 'monthly' ? t('reports.byDay') : t('reports.byMonth')}
            style={styles.header}
          />
          <SurfaceCard style={styles.chartCard}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <BarChart
                data={barData}
                width={Math.max(CHART_WIDTH, barData.labels.length * 34)}
                height={220}
                fromZero
                showValuesOnTopOfBars={false}
                withInnerLines
                yAxisLabel="₹"
                yAxisSuffix=""
                chartConfig={chartConfig}
                style={styles.chart}
              />
            </ScrollView>
          </SurfaceCard>


          <SectionHeader title={t('reports.byCategory')} style={styles.header} />
          <SurfaceCard style={styles.chartCard}>
            <PieChart
              data={pieData}
              width={CHART_WIDTH}
              height={200}
              accessor="amount"
              backgroundColor="transparent"
              paddingLeft="8"
              chartConfig={chartConfig}
              absolute={false}
            />
            <View style={styles.legend}>
              {report.by_category.slice(0, 8).map(entry => (
                <View key={entry.category} style={styles.legendRow}>
                  <Text variant="bodyMedium" style={{color: theme.colors.onSurface}}>
                    {CATEGORY_BY_ID[entry.category]?.emoji}{' '}
                    {t(`category.${entry.category}`)}
                  </Text>
                  <Text
                    variant="labelLarge"
                    style={{color: theme.colors.onSurfaceVariant}}>
                    {formatCurrency(entry.total)}
                  </Text>
                </View>
              ))}
            </View>
          </SurfaceCard>
        </>
      )}
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  segments: {marginTop: 16},
  filters: {marginTop: 12},
  chip: {marginRight: 8},
  totalCard: {marginTop: 20},
  header: {marginTop: 28},
  chartCard: {paddingHorizontal: 8, paddingVertical: 12},
  chart: {borderRadius: 16},
  legend: {marginTop: 8, paddingHorizontal: 8},
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
});

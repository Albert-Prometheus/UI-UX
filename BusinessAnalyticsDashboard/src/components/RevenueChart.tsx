import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface RevenueDataPoint {
  date: string;
  value: number;
}

interface RevenueChartProps {
  data: RevenueDataPoint[];
  isDark: boolean;
}

function RevenueChart({ data, isDark }: RevenueChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  return (
    <View style={styles.container}>
      <View style={styles.chartArea}>
        {data.map((point, index) => {
          const heightPercent = ((point.value - minValue) / range) * 100;
          
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View 
                  style={[
                    styles.bar,
                    { height: `${heightPercent}%` },
                    isDark && styles.barDark
                  ]} 
                />
              </View>
              <Text style={[styles.label, isDark && styles.textMuted]}>
                {point.date}
              </Text>
            </View>
          );
        })}
      </View>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.legendDotBlue]} />
          <Text style={[styles.legendText, isDark && styles.textMuted]}>
            Revenue
          </Text>
        </View>
        <Text style={[styles.legendValue, isDark && styles.textLight]}>
          ${maxValue.toLocaleString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 140,
    paddingHorizontal: 8,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    flex: 1,
    width: '60%',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: '100%',
    backgroundColor: '#3B82F6',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: 4,
  },
  barDark: {
    backgroundColor: '#60A5FA',
  },
  label: {
    fontSize: 10,
    color: '#64748B',
  },
  textMuted: {
    color: '#94A3B8',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendDotBlue: {
    backgroundColor: '#3B82F6',
  },
  legendText: {
    fontSize: 12,
    color: '#64748B',
  },
  legendValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  textLight: {
    color: '#F8FAFC',
  },
});

export default RevenueChart;

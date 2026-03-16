import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface UsersDataPoint {
  day: string;
  value: number;
}

interface UsersBarChartProps {
  data: UsersDataPoint[];
  isDark: boolean;
}

function UsersBarChart({ data, isDark }: UsersBarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <View style={styles.container}>
      <View style={styles.chartArea}>
        {data.map((point, index) => {
          const heightPercent = (point.value / maxValue) * 100;
          const isToday = index === data.length - 1;
          
          return (
            <View key={index} style={styles.barContainer}>
              <Text style={[styles.value, isDark && styles.textLight]}>
                {point.value}
              </Text>
              <View style={styles.barWrapper}>
                <View 
                  style={[
                    styles.bar,
                    { height: `${heightPercent}%` },
                    isToday && styles.barToday,
                    isDark && !isToday && styles.barDark
                  ]} 
                />
              </View>
              <Text style={[styles.label, isDark && styles.textMuted]}>
                {point.day}
              </Text>
            </View>
          );
        })}
      </View>
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, isDark && styles.textMuted]}>Total</Text>
          <Text style={[styles.statValue, isDark && styles.textLight]}>
            {data.reduce((sum, d) => sum + d.value, 0).toLocaleString()}
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, isDark && styles.textMuted]}>Avg/Day</Text>
          <Text style={[styles.statValue, isDark && styles.textLight]}>
            {Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length).toLocaleString()}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 180,
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  value: {
    fontSize: 9,
    color: '#64748B',
    marginBottom: 4,
    fontWeight: '500',
  },
  barWrapper: {
    flex: 1,
    width: '50%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
    minHeight: 4,
  },
  barToday: {
    backgroundColor: '#059669',
  },
  barDark: {
    backgroundColor: '#34D399',
  },
  label: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 4,
  },
  textMuted: {
    color: '#94A3B8',
  },
  textLight: {
    color: '#F8FAFC',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
});

export default UsersBarChart;

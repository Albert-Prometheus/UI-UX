/**
 * Dashboard Screen - Business Analytics
 * 
 * A professional, mobile-first dashboard with:
 * - Summary metric cards
 * - Revenue trend chart
 * - Daily active users bar chart
 * - Transaction table
 * 
 * Design follows UI/UX Pro Max principles:
 * - 8dp spacing rhythm
 * - 44pt minimum touch targets
 * - WCAG 4.5:1 contrast
 * - Safe area compliance
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import MetricCard from '../components/MetricCard';
import RevenueChart from '../components/RevenueChart';
import UsersBarChart from '../components/UsersBarChart';
import TransactionTable from '../components/TransactionTable';
import { mockMetrics, mockRevenueData, mockUsersData, mockTransactions } from '../data/mockData';

type DateRange = '7D' | '30D' | '90D';

function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [selectedRange, setSelectedRange] = useState<DateRange>('7D');

  const ranges: DateRange[] = ['7D', '30D', '90D'];

  const getMetricChange = (key: string): { value: number; isPositive: boolean } => {
    const changes: Record<string, { value: number; isPositive: boolean }> = {
      revenue: { value: 12.5, isPositive: true },
      users: { value: 8.2, isPositive: true },
      conversion: { value: -2.1, isPositive: false },
      session: { value: 5.4, isPositive: true },
    };
    return changes[key] || { value: 0, isPositive: true };
  };

  return (
    <SafeAreaView style={[styles.container, isDark && styles.containerDark]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.title, isDark && styles.textLight]}>Dashboard</Text>
        <Text style={[styles.subtitle, isDark && styles.textMuted]}>Business Analytics</Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 24 }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Range Selector */}
        <View style={styles.dateSelector}>
          {ranges.map((range) => (
            <TouchableOpacity
              key={range}
              style={[
                styles.dateButton,
                selectedRange === range && styles.dateButtonActive,
              ]}
              onPress={() => setSelectedRange(range)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.dateButtonText,
                  selectedRange === range && styles.dateButtonTextActive,
                  isDark && selectedRange !== range && styles.textMuted,
                ]}
              >
                Last {range}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary Metrics */}
        <View style={styles.metricsGrid}>
          <MetricCard
            title="Total Revenue"
            value={mockMetrics.revenue}
            change={getMetricChange('revenue')}
            icon="dollar"
            isDark={isDark}
          />
          <MetricCard
            title="Active Users"
            value={mockMetrics.users}
            change={getMetricChange('users')}
            icon="users"
            isDark={isDark}
          />
          <MetricCard
            title="Conversion"
            value={mockMetrics.conversion}
            change={getMetricChange('conversion')}
            icon="percent"
            isDark={isDark}
            isPercentage
          />
          <MetricCard
            title="Avg. Session"
            value={mockMetrics.session}
            change={getMetricChange('session')}
            icon="clock"
            isDark={isDark}
            suffix="min"
          />
        </View>

        {/* Revenue Chart */}
        <View style={[styles.chartCard, isDark && styles.cardDark]}>
          <Text style={[styles.chartTitle, isDark && styles.textLight]}>Revenue Trend</Text>
          <RevenueChart data={mockRevenueData} isDark={isDark} />
        </View>

        {/* Users Bar Chart */}
        <View style={[styles.chartCard, isDark && styles.cardDark]}>
          <Text style={[styles.chartTitle, isDark && styles.textLight]}>Daily Active Users</Text>
          <UsersBarChart data={mockUsersData} isDark={isDark} />
        </View>

        {/* Transaction Table */}
        <View style={[styles.chartCard, isDark && styles.cardDark]}>
          <Text style={[styles.chartTitle, isDark && styles.textLight]}>Recent Transactions</Text>
          <TransactionTable transactions={mockTransactions} isDark={isDark} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  containerDark: {
    backgroundColor: '#0F172A',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  textLight: {
    color: '#F8FAFC',
  },
  textMuted: {
    color: '#94A3B8',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  dateSelector: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  dateButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  dateButtonActive: {
    backgroundColor: '#3B82F6',
  },
  dateButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  dateButtonTextActive: {
    color: '#FFFFFF',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
    marginBottom: 20,
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#1E293B',
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 16,
  },
});

export default DashboardScreen;

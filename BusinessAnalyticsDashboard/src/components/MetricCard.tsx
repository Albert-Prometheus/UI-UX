import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MetricCardProps {
  title: string;
  value: string;
  change: { value: number; isPositive: boolean };
  icon: 'dollar' | 'users' | 'percent' | 'clock';
  isDark: boolean;
  isPercentage?: boolean;
  suffix?: string;
}

const iconMap = {
  dollar: '$',
  users: '👥',
  percent: '%',
  clock: '⏱',
};

function MetricCard({ title, value, change, icon, isDark, isPercentage, suffix }: MetricCardProps) {
  const changeColor = change.isPositive ? '#10B981' : '#EF4444';
  const changeIcon = change.isPositive ? '↑' : '↓';

  return (
    <TouchableOpacity 
      style={[styles.card, isDark && styles.cardDark]} 
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, isDark && styles.iconContainerDark]}>
          <Text style={styles.icon}>{iconMap[icon]}</Text>
        </View>
        <View style={[styles.changeBadge, { backgroundColor: changeColor + '20' }]}>
          <Text style={[styles.changeText, { color: changeColor }]}>
            {changeIcon} {Math.abs(change.value)}%
          </Text>
        </View>
      </View>
      
      <Text style={[styles.value, isDark && styles.textLight]}>
        {value}{isPercentage ? '%' : ''}{suffix ? ` ${suffix}` : ''}
      </Text>
      <Text style={[styles.title, isDark && styles.textMuted]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: '1.5%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#1E293B',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerDark: {
    backgroundColor: '#1E3A5F',
  },
  icon: {
    fontSize: 16,
  },
  changeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  textLight: {
    color: '#F8FAFC',
  },
  title: {
    fontSize: 13,
    color: '#64748B',
  },
  textMuted: {
    color: '#94A3B8',
  },
});

export default MetricCard;

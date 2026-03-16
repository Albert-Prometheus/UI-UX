import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface Transaction {
  id: string;
  customer: string;
  amount: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

interface TransactionTableProps {
  transactions: Transaction[];
  isDark: boolean;
}

const statusColors = {
  completed: { bg: '#D1FAE5', text: '#059669' },
  pending: { bg: '#FEF3C7', text: '#D97706' },
  failed: { bg: '#FEE2E2', text: '#DC2626' },
};

function TransactionTable({ transactions, isDark }: TransactionTableProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.header, isDark && styles.headerDark]}>
        <Text style={[styles.headerText, styles.colCustomer, isDark && styles.textLight]}>Customer</Text>
        <Text style={[styles.headerText, styles.colAmount, isDark && styles.textLight]}>Amount</Text>
        <Text style={[styles.headerText, styles.colStatus, isDark && styles.textLight]}>Status</Text>
      </View>
      
      {transactions.map((transaction, index) => (
        <View 
          key={transaction.id} 
          style={[
            styles.row, 
            index !== transactions.length - 1 && styles.rowBorder,
            isDark && styles.rowDark
          ]}
        >
          <View style={styles.colCustomer}>
            <Text style={[styles.customerName, isDark && styles.textLight]} numberOfLines={1}>
              {transaction.customer}
            </Text>
            <Text style={[styles.date, isDark && styles.textMuted]}>
              {transaction.date}
            </Text>
          </View>
          <Text style={[styles.amount, isDark && styles.textLight]}>
            {transaction.amount}
          </Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColors[transaction.status].bg }]}>
            <Text style={[styles.statusText, { color: statusColors[transaction.status].text }]}>
              {transaction.status}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  header: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerDark: {
    borderBottomColor: '#334155',
  },
  headerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  rowDark: {
    borderBottomColor: '#1E293B',
  },
  colCustomer: {
    flex: 1.5,
  },
  colAmount: {
    flex: 1,
    textAlign: 'right',
  },
  colStatus: {
    flex: 1,
    textAlign: 'right',
  },
  customerName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
  },
  date: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  amount: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'right',
  },
  statusBadge: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-end',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  textLight: {
    color: '#F8FAFC',
  },
  textMuted: {
    color: '#94A3B8',
  },
});

export default TransactionTable;

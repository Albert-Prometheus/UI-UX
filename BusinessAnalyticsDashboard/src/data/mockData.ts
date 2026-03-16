export const mockMetrics = {
  revenue: '$48,574',
  users: '12,847',
  conversion: '3.24',
  session: '4.2',
};

export const mockRevenueData = [
  { date: 'Mon', value: 4200 },
  { date: 'Tue', value: 3800 },
  { date: 'Wed', value: 5100 },
  { date: 'Thu', value: 4700 },
  { date: 'Fri', value: 5300 },
  { date: 'Sat', value: 4900 },
  { date: 'Sun', value: 5600 },
];

export const mockUsersData = [
  { day: 'Mon', value: 1240 },
  { day: 'Tue', value: 1380 },
  { day: 'Wed', value: 1520 },
  { day: 'Thu', value: 1290 },
  { day: 'Fri', value: 1450 },
  { day: 'Sat', value: 1680 },
  { day: 'Sun', value: 1820 },
];

export const mockTransactions = [
  { id: '1', customer: 'Acme Corp', amount: '$1,240', status: 'completed' as const, date: 'Today, 2:30 PM' },
  { id: '2', customer: 'TechStart Inc', amount: '$890', status: 'completed' as const, date: 'Today, 11:15 AM' },
  { id: '3', customer: 'Global Solutions', amount: '$2,100', status: 'pending' as const, date: 'Yesterday' },
  { id: '4', customer: 'Startup Labs', amount: '$450', status: 'completed' as const, date: 'Yesterday' },
  { id: '5', customer: 'DataFlow Ltd', amount: '$1,780', status: 'failed' as const, date: 'Mar 12' },
];

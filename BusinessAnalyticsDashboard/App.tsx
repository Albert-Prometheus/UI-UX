import DashboardScreen from './src/screens/DashboardScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <DashboardScreen />
    </SafeAreaProvider>
  );
}

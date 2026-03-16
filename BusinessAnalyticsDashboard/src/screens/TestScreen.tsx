import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

function TestScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dashboard Works!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },
});

export default TestScreen;

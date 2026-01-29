import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { Calendar } from '../components';

export const CalendarScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Calendar />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});

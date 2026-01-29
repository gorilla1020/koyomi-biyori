import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DayInfo } from '../types';
import { getRokuyoInfo } from '../utils/rokuyo';

interface CalendarDayProps {
  dayInfo: DayInfo;
  onPress: (date: Date) => void;
}

export const CalendarDay: React.FC<CalendarDayProps> = ({ dayInfo, onPress }) => {
  const rokuyoInfo = getRokuyoInfo(dayInfo.rokuyo);

  const containerStyle = [
    styles.container,
    !dayInfo.isCurrentMonth && styles.otherMonth,
    dayInfo.isToday && styles.today,
    dayInfo.isSelected && styles.selected,
  ];

  const dayTextStyle = [
    styles.dayText,
    !dayInfo.isCurrentMonth && styles.otherMonthText,
    dayInfo.isToday && styles.todayText,
    dayInfo.isSelected && styles.selectedText,
  ];

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={() => onPress(dayInfo.date)}
      activeOpacity={0.7}
    >
      <Text style={dayTextStyle}>{dayInfo.day}</Text>
      <View style={[styles.rokuyoBadge, { backgroundColor: rokuyoInfo.color + '20' }]}>
        <Text style={[styles.rokuyoText, { color: rokuyoInfo.color }]}>
          {dayInfo.rokuyo}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 2,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    padding: 4,
  },
  otherMonth: {
    opacity: 0.4,
  },
  today: {
    backgroundColor: '#E3F2FD',
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  selected: {
    backgroundColor: '#1976D2',
  },
  dayText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  otherMonthText: {
    color: '#AAAAAA',
  },
  todayText: {
    color: '#1976D2',
    fontWeight: '700',
  },
  selectedText: {
    color: '#FFFFFF',
  },
  rokuyoBadge: {
    marginTop: 2,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  rokuyoText: {
    fontSize: 9,
    fontWeight: '600',
  },
});

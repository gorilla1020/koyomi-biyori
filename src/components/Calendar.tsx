import React, { useState, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from 'date-fns';
import { DayInfo } from '../types';
import { getRokuyo } from '../utils/rokuyo';
import { CalendarHeader } from './CalendarHeader';
import { CalendarDay } from './CalendarDay';
import { RokuyoDetail } from './RokuyoDetail';

export const Calendar: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

    const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return days.map((date): DayInfo => ({
      date,
      day: date.getDate(),
      rokuyo: getRokuyo(date),
      isCurrentMonth: isSameMonth(date, currentMonth),
      isToday: isSameDay(date, new Date()),
      isSelected: isSameDay(date, selectedDate),
    }));
  }, [currentMonth, selectedDate]);

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    setSelectedDate(today);
  };

  const handleDayPress = (date: Date) => {
    setSelectedDate(date);
    if (!isSameMonth(date, currentMonth)) {
      setCurrentMonth(startOfMonth(date));
    }
  };

  // Split days into weeks
  const weeks: DayInfo[][] = [];
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7));
  }

  const selectedRokuyo = getRokuyo(selectedDate);

  return (
    <View style={styles.container}>
      <CalendarHeader
        currentDate={currentMonth}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onToday={handleToday}
      />

      <View style={styles.calendarGrid}>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.week}>
            {week.map((dayInfo, dayIndex) => (
              <CalendarDay
                key={dayIndex}
                dayInfo={dayInfo}
                onPress={handleDayPress}
              />
            ))}
          </View>
        ))}
      </View>

      <RokuyoDetail date={selectedDate} rokuyo={selectedRokuyo} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  calendarGrid: {
    padding: 8,
    backgroundColor: '#F5F5F5',
  },
  week: {
    flexDirection: 'row',
  },
});

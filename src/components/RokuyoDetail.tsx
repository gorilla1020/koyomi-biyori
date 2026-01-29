import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Rokuyo } from '../types';
import { getRokuyoInfo } from '../utils/rokuyo';

interface RokuyoDetailProps {
  date: Date;
  rokuyo: Rokuyo;
}

export const RokuyoDetail: React.FC<RokuyoDetailProps> = ({ date, rokuyo }) => {
  const info = getRokuyoInfo(rokuyo);
  const dateStr = format(date, 'M月d日（E）', { locale: ja });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.date}>{dateStr}</Text>
        <View style={[styles.rokuyoBadge, { backgroundColor: info.color }]}>
          <Text style={styles.rokuyoName}>{info.name}</Text>
          <Text style={styles.rokuyoReading}>{info.reading}</Text>
        </View>
      </View>

      <Text style={styles.meaning}>{info.meaning}</Text>

      <View style={styles.section}>
        <View style={styles.goodSection}>
          <Text style={styles.sectionTitle}>✓ 向いている行事</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {info.goodFor.length > 0 ? (
              info.goodFor.map((item, index) => (
                <View key={index} style={styles.tagGood}>
                  <Text style={styles.tagGoodText}>{item}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>特になし</Text>
            )}
          </ScrollView>
        </View>

        <View style={styles.badSection}>
          <Text style={styles.sectionTitle}>✗ 避けた方がよい行事</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {info.badFor.length > 0 ? (
              info.badFor.map((item, index) => (
                <View key={index} style={styles.tagBad}>
                  <Text style={styles.tagBadText}>{item}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>特になし</Text>
            )}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  date: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  rokuyoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  rokuyoName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  rokuyoReading: {
    fontSize: 10,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  meaning: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  section: {
    gap: 12,
  },
  goodSection: {
    gap: 8,
  },
  badSection: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  tagGood: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  tagGoodText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '500',
  },
  tagBad: {
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  tagBadText: {
    fontSize: 12,
    color: '#C62828',
    fontWeight: '500',
  },
  emptyText: {
    fontSize: 12,
    color: '#999999',
    fontStyle: 'italic',
  },
});

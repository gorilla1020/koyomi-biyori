import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { format, addMonths, startOfMonth, endOfMonth } from 'date-fns';
import { ja } from 'date-fns/locale';
import {
  searchKichibi,
  getDayKichibi,
  getKichibiInfo,
  KICHIBI_DATA,
  DayKichibi,
} from '../utils/kichibii';
import { KichibiPurpose, KichibiType } from '../types';

const PURPOSES: { label: string; value: KichibiPurpose }[] = [
  { label: '結婚・入籍', value: '結婚・入籍' },
  { label: '引越し', value: '引越し' },
  { label: '開業・起業', value: '開業・起業' },
  { label: '契約', value: '契約' },
  { label: '納車', value: '納車' },
  { label: '旅行', value: '旅行' },
  { label: '財布購入', value: '財布購入' },
  { label: '宝くじ', value: '宝くじ購入' },
];

export const KichibiScreen: React.FC = () => {
  const [selectedPurposes, setSelectedPurposes] = useState<KichibiPurpose[]>([]);
  const [monthOffset, setMonthOffset] = useState(0);

  const currentMonth = useMemo(() => {
    return addMonths(new Date(), monthOffset);
  }, [monthOffset]);

  const kichibiDays = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return searchKichibi(start, end, selectedPurposes);
  }, [currentMonth, selectedPurposes]);

  const togglePurpose = (purpose: KichibiPurpose) => {
    setSelectedPurposes((prev) =>
      prev.includes(purpose)
        ? prev.filter((p) => p !== purpose)
        : [...prev, purpose]
    );
  };

  const todayKichibi = getDayKichibi(new Date());

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 今日の吉日情報 */}
        <View style={styles.todayCard}>
          <Text style={styles.todayTitle}>今日の吉日</Text>
          <Text style={styles.todayDate}>
            {format(new Date(), 'M月d日（E）', { locale: ja })}
          </Text>
          {todayKichibi.kichibiList.length > 0 ? (
            <View style={styles.todayKichibi}>
              {todayKichibi.kichibiList.map((type) => (
                <KichibiBadge key={type} type={type} />
              ))}
            </View>
          ) : (
            <Text style={styles.noKichibi}>特別な吉日ではありません</Text>
          )}
          <Text style={styles.todayRokuyo}>六曜: {todayKichibi.rokuyo}</Text>
        </View>

        {/* 目的フィルター */}
        <View style={styles.filterSection}>
          <Text style={styles.filterTitle}>目的で絞り込み</Text>
          <View style={styles.filterGrid}>
            {PURPOSES.map(({ label, value }) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.filterButton,
                  selectedPurposes.includes(value) && styles.filterButtonActive,
                ]}
                onPress={() => togglePurpose(value)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    selectedPurposes.includes(value) && styles.filterButtonTextActive,
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 月選択 */}
        <View style={styles.monthSelector}>
          <TouchableOpacity
            style={styles.monthButton}
            onPress={() => setMonthOffset((prev) => prev - 1)}
          >
            <Text style={styles.monthButtonText}>◀</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.monthTitle}
            onPress={() => setMonthOffset(0)}
          >
            <Text style={styles.monthTitleText}>
              {format(currentMonth, 'yyyy年M月', { locale: ja })}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.monthButton}
            onPress={() => setMonthOffset((prev) => prev + 1)}
          >
            <Text style={styles.monthButtonText}>▶</Text>
          </TouchableOpacity>
        </View>

        {/* 吉日一覧 */}
        <View style={styles.listSection}>
          {kichibiDays.length > 0 ? (
            kichibiDays.map((day) => (
              <KichibiDayCard key={day.date.toISOString()} dayInfo={day} />
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                {selectedPurposes.length > 0
                  ? '選択した目的に合う吉日が見つかりませんでした'
                  : 'この月に吉日はありません'}
              </Text>
            </View>
          )}
        </View>

        {/* 吉日の説明 */}
        <View style={styles.explanationSection}>
          <Text style={styles.explanationTitle}>吉日の種類</Text>
          {Object.values(KICHIBI_DATA).map((info) => (
            <View key={info.type} style={styles.explanationItem}>
              <View style={styles.explanationHeader}>
                <Text style={styles.explanationName}>{info.type}</Text>
                <Text style={styles.explanationReading}>（{info.reading}）</Text>
                <View style={styles.importanceBadge}>
                  <Text style={styles.importanceText}>
                    {'★'.repeat(info.importance)}
                  </Text>
                </View>
              </View>
              <Text style={styles.explanationDesc}>{info.description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const KichibiBadge: React.FC<{ type: KichibiType }> = ({ type }) => {
  const info = getKichibiInfo(type);
  const colors: Record<KichibiType, string> = {
    '大安': '#E53935',
    '一粒万倍日': '#FFC107',
    '天赦日': '#9C27B0',
    '甲子': '#4CAF50',
    '己巳': '#FF9800',
    '寅の日': '#795548',
    '巳の日': '#607D8B',
    '母倉日': '#E91E63',
    '神吉日': '#3F51B5',
  };

  return (
    <View style={[styles.kichibiBadge, { backgroundColor: colors[type] || '#666666' }]}>
      <Text style={styles.kichibiBadgeText}>{type}</Text>
    </View>
  );
};

const KichibiDayCard: React.FC<{ dayInfo: DayKichibi }> = ({ dayInfo }) => {
  const dateStr = format(dayInfo.date, 'M月d日（E）', { locale: ja });

  return (
    <View style={styles.dayCard}>
      <View style={styles.dayHeader}>
        <Text style={styles.dayDate}>{dateStr}</Text>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>スコア</Text>
          <Text style={styles.scoreValue}>{dayInfo.score}</Text>
        </View>
      </View>
      <View style={styles.dayKichibiList}>
        {dayInfo.kichibiList.map((type) => (
          <KichibiBadge key={type} type={type} />
        ))}
      </View>
      <Text style={styles.dayRokuyo}>六曜: {dayInfo.rokuyo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  todayCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  todayTitle: {
    fontSize: 12,
    color: '#999999',
  },
  todayDate: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
    marginTop: 4,
  },
  todayKichibi: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 12,
    gap: 8,
  },
  noKichibi: {
    fontSize: 14,
    color: '#999999',
    marginTop: 12,
  },
  todayRokuyo: {
    fontSize: 12,
    color: '#666666',
    marginTop: 8,
  },
  filterSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  filterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterButtonActive: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  filterButtonText: {
    fontSize: 12,
    color: '#666666',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 16,
  },
  monthButton: {
    padding: 8,
  },
  monthButtonText: {
    fontSize: 18,
    color: '#1976D2',
  },
  monthTitle: {
    paddingHorizontal: 16,
  },
  monthTitleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  listSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  dayCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dayDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scoreLabel: {
    fontSize: 10,
    color: '#999999',
  },
  scoreValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFC107',
  },
  dayKichibiList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  dayRokuyo: {
    fontSize: 12,
    color: '#666666',
    marginTop: 8,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#999999',
  },
  kichibiBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  kichibiBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  explanationSection: {
    marginHorizontal: 16,
    marginBottom: 32,
  },
  explanationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },
  explanationItem: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  explanationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  explanationReading: {
    fontSize: 11,
    color: '#999999',
    marginLeft: 4,
  },
  importanceBadge: {
    marginLeft: 'auto',
  },
  importanceText: {
    fontSize: 10,
    color: '#FFC107',
  },
  explanationDesc: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 18,
  },
});

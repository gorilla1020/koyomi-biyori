import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import {
  getCurrentSekki,
  getCurrentKou,
  getNextSekki,
  getSeasonColor,
  SEKKI_DATA,
  SekkiInfo,
} from '../utils/sekki';
import { formatWareki, getEto, getKanshi } from '../utils/wareki';

export const SekkiScreen: React.FC = () => {
  const today = new Date();
  const currentSekki = getCurrentSekki(today);
  const currentKou = getCurrentKou(today);
  const nextSekki = getNextSekki(today);
  const seasonColor = getSeasonColor(currentSekki.season);
  const eto = getEto(today.getFullYear());
  const kanshi = getKanshi(today.getFullYear());
  const warekiDate = formatWareki(today);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 今日の情報 */}
        <View style={styles.todayCard}>
          <Text style={styles.todayDate}>{warekiDate}</Text>
          <Text style={styles.todayEto}>
            {kanshi.kanshi}（{kanshi.reading}）・{eto.eto}年（{eto.reading}どし）
          </Text>
        </View>

        {/* 現在の節気 */}
        <View style={[styles.sekkiCard, { borderLeftColor: seasonColor }]}>
          <View style={styles.sekkiHeader}>
            <View style={[styles.seasonBadge, { backgroundColor: seasonColor }]}>
              <Text style={styles.seasonText}>{currentSekki.season}</Text>
            </View>
            <View style={styles.sekkiTitleContainer}>
              <Text style={styles.sekkiName}>{currentSekki.name}</Text>
              <Text style={styles.sekkiReading}>{currentSekki.reading}</Text>
            </View>
          </View>
          <Text style={styles.sekkiMeaning}>{currentSekki.meaning}</Text>

          {currentKou && (
            <View style={styles.kouContainer}>
              <Text style={styles.kouLabel}>
                {currentKou.order === 1 ? '初候' : currentKou.order === 2 ? '次候' : '末候'}
              </Text>
              <Text style={styles.kouName}>{currentKou.name}</Text>
              <Text style={styles.kouReading}>{currentKou.reading}</Text>
              <Text style={styles.kouMeaning}>{currentKou.meaning}</Text>
            </View>
          )}
        </View>

        {/* 次の節気 */}
        <View style={styles.nextSekkiCard}>
          <Text style={styles.nextSekkiLabel}>次の節気まであと</Text>
          <Text style={styles.nextSekkiDays}>{nextSekki.daysUntil}日</Text>
          <View style={styles.nextSekkiInfo}>
            <Text style={styles.nextSekkiName}>{nextSekki.sekki.name}</Text>
            <Text style={styles.nextSekkiReading}>（{nextSekki.sekki.reading}）</Text>
          </View>
        </View>

        {/* 二十四節気一覧 */}
        <View style={styles.listSection}>
          <Text style={styles.listTitle}>二十四節気一覧</Text>
          {(['春', '夏', '秋', '冬'] as const).map((season) => (
            <View key={season} style={styles.seasonSection}>
              <View style={[styles.seasonHeader, { backgroundColor: getSeasonColor(season) + '20' }]}>
                <Text style={[styles.seasonHeaderText, { color: getSeasonColor(season) }]}>
                  {season}
                </Text>
              </View>
              <View style={styles.sekkiList}>
                {SEKKI_DATA.filter(s => s.season === season).map((sekki) => (
                  <SekkiListItem
                    key={sekki.name}
                    sekki={sekki}
                    isCurrent={sekki.name === currentSekki.name}
                  />
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const SekkiListItem: React.FC<{ sekki: SekkiInfo; isCurrent: boolean }> = ({
  sekki,
  isCurrent,
}) => {
  const seasonColor = getSeasonColor(sekki.season);

  return (
    <View style={[styles.listItem, isCurrent && styles.currentListItem]}>
      <View style={styles.listItemDate}>
        <Text style={styles.listItemMonth}>{sekki.approximateDate.month}月</Text>
        <Text style={styles.listItemDay}>{sekki.approximateDate.day}日頃</Text>
      </View>
      <View style={styles.listItemContent}>
        <View style={styles.listItemHeader}>
          <Text style={[styles.listItemName, isCurrent && { color: seasonColor }]}>
            {sekki.name}
          </Text>
          <Text style={styles.listItemReading}>{sekki.reading}</Text>
          {isCurrent && (
            <View style={[styles.currentBadge, { backgroundColor: seasonColor }]}>
              <Text style={styles.currentBadgeText}>今</Text>
            </View>
          )}
        </View>
        <Text style={styles.listItemMeaning}>{sekki.meaning}</Text>
      </View>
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
  todayDate: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  todayEto: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  sekkiCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  sekkiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  seasonBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  seasonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sekkiTitleContainer: {
    marginLeft: 12,
  },
  sekkiName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333333',
  },
  sekkiReading: {
    fontSize: 12,
    color: '#666666',
  },
  sekkiMeaning: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  kouContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  kouLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
  kouName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  kouReading: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  kouMeaning: {
    fontSize: 14,
    color: '#666666',
  },
  nextSekkiCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextSekkiLabel: {
    fontSize: 12,
    color: '#999999',
  },
  nextSekkiDays: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1976D2',
  },
  nextSekkiInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextSekkiName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  nextSekkiReading: {
    fontSize: 14,
    color: '#666666',
  },
  listSection: {
    marginHorizontal: 16,
    marginBottom: 32,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 16,
  },
  seasonSection: {
    marginBottom: 16,
  },
  seasonHeader: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  seasonHeaderText: {
    fontSize: 16,
    fontWeight: '600',
  },
  sekkiList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  listItem: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  currentListItem: {
    backgroundColor: '#E3F2FD',
  },
  listItemDate: {
    width: 60,
    alignItems: 'center',
  },
  listItemMonth: {
    fontSize: 12,
    color: '#999999',
  },
  listItemDay: {
    fontSize: 12,
    color: '#999999',
  },
  listItemContent: {
    flex: 1,
    marginLeft: 12,
  },
  listItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  listItemReading: {
    fontSize: 12,
    color: '#999999',
    marginLeft: 8,
  },
  currentBadge: {
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  listItemMeaning: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
});

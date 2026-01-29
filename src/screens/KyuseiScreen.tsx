import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {
  getHonmeisei,
  getGetsumeisei,
  getKyuseiInfo,
  getTodayFortune,
  getAllKyusei,
  KYUSEI_DATA,
} from '../utils/kyusei';
import { Kyusei } from '../types';

export const KyuseiScreen: React.FC = () => {
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [result, setResult] = useState<{
    honmeisei: Kyusei;
    getsumeisei: Kyusei;
  } | null>(null);

  const handleCalculate = () => {
    const year = parseInt(birthYear, 10);
    const month = parseInt(birthMonth, 10);
    const day = parseInt(birthDay, 10);

    if (isNaN(year) || isNaN(month) || isNaN(day)) {
      return;
    }

    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
      return;
    }

    const honmeisei = getHonmeisei(year, month, day);
    const getsumeisei = getGetsumeisei(year, month, day);
    setResult({ honmeisei, getsumeisei });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 生年月日入力 */}
        <View style={styles.inputCard}>
          <Text style={styles.inputTitle}>生年月日を入力</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.yearInput}
              placeholder="西暦"
              keyboardType="number-pad"
              value={birthYear}
              onChangeText={setBirthYear}
              maxLength={4}
            />
            <Text style={styles.inputLabel}>年</Text>
            <TextInput
              style={styles.monthInput}
              placeholder="月"
              keyboardType="number-pad"
              value={birthMonth}
              onChangeText={setBirthMonth}
              maxLength={2}
            />
            <Text style={styles.inputLabel}>月</Text>
            <TextInput
              style={styles.dayInput}
              placeholder="日"
              keyboardType="number-pad"
              value={birthDay}
              onChangeText={setBirthDay}
              maxLength={2}
            />
            <Text style={styles.inputLabel}>日</Text>
          </View>
          <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
            <Text style={styles.calculateButtonText}>九星を調べる</Text>
          </TouchableOpacity>
        </View>

        {/* 結果表示 */}
        {result && (
          <View style={styles.resultSection}>
            <KyuseiResultCard
              title="本命星"
              subtitle="生まれ年から決まる基本の星"
              kyusei={result.honmeisei}
              showFortune
            />
            <KyuseiResultCard
              title="月命星"
              subtitle="生まれ月から決まる星"
              kyusei={result.getsumeisei}
            />
          </View>
        )}

        {/* 九星一覧 */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>九星一覧</Text>
          <View style={styles.kyuseiGrid}>
            {getAllKyusei().map((kyusei) => {
              const info = getKyuseiInfo(kyusei);
              return (
                <View key={kyusei} style={styles.kyuseiGridItem}>
                  <View style={[styles.kyuseiDot, { backgroundColor: info.color }]} />
                  <Text style={styles.kyuseiGridName}>{info.name}</Text>
                  <Text style={styles.kyuseiGridElement}>{info.element}性</Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const KyuseiResultCard: React.FC<{
  title: string;
  subtitle: string;
  kyusei: Kyusei;
  showFortune?: boolean;
}> = ({ title, subtitle, kyusei, showFortune }) => {
  const info = getKyuseiInfo(kyusei);
  const fortune = showFortune ? getTodayFortune(kyusei) : null;

  const renderStars = (count: number) => {
    return '★'.repeat(count) + '☆'.repeat(5 - count);
  };

  return (
    <View style={[styles.resultCard, { borderLeftColor: info.color }]}>
      <View style={styles.resultHeader}>
        <View>
          <Text style={styles.resultLabel}>{title}</Text>
          <Text style={styles.resultSubtitle}>{subtitle}</Text>
        </View>
        <View style={[styles.kyuseiBadge, { backgroundColor: info.color }]}>
          <Text style={styles.kyuseiBadgeText}>{info.name}</Text>
          <Text style={styles.kyuseiBadgeReading}>{info.reading}</Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>五行</Text>
          <Text style={styles.infoValue}>{info.element}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>方位</Text>
          <Text style={styles.infoValue}>{info.direction}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>ラッキーカラー</Text>
          <Text style={styles.infoValue}>{info.luckyColors.join('、')}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>ラッキーナンバー</Text>
          <Text style={styles.infoValue}>{info.luckyNumbers.join('、')}</Text>
        </View>
      </View>

      <Text style={styles.personality}>{info.personality}</Text>

      {fortune && (
        <View style={styles.fortuneSection}>
          <Text style={styles.fortuneTitle}>今日の運勢</Text>
          <View style={styles.fortuneGrid}>
            <View style={styles.fortuneItem}>
              <Text style={styles.fortuneLabel}>総合</Text>
              <Text style={styles.fortuneStars}>{renderStars(fortune.overall)}</Text>
            </View>
            <View style={styles.fortuneItem}>
              <Text style={styles.fortuneLabel}>仕事</Text>
              <Text style={styles.fortuneStars}>{renderStars(fortune.work)}</Text>
            </View>
            <View style={styles.fortuneItem}>
              <Text style={styles.fortuneLabel}>恋愛</Text>
              <Text style={styles.fortuneStars}>{renderStars(fortune.love)}</Text>
            </View>
            <View style={styles.fortuneItem}>
              <Text style={styles.fortuneLabel}>金運</Text>
              <Text style={styles.fortuneStars}>{renderStars(fortune.money)}</Text>
            </View>
          </View>
          <View style={styles.fortuneAdvice}>
            <Text style={styles.fortuneAdviceLabel}>ラッキー方位: {fortune.luckyDirection}</Text>
            <Text style={styles.fortuneAdviceText}>{fortune.advice}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  inputTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 4,
  },
  yearInput: {
    width: 80,
    height: 44,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    textAlign: 'center',
  },
  monthInput: {
    width: 50,
    height: 44,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 16,
    textAlign: 'center',
  },
  dayInput: {
    width: 50,
    height: 44,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 16,
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: 14,
    color: '#666666',
    marginHorizontal: 4,
  },
  calculateButton: {
    backgroundColor: '#9C27B0',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  calculateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  resultSection: {
    marginHorizontal: 16,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 14,
    color: '#666666',
  },
  resultSubtitle: {
    fontSize: 11,
    color: '#999999',
    marginTop: 2,
  },
  kyuseiBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  kyuseiBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  kyuseiBadgeReading: {
    fontSize: 9,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  infoSection: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  infoLabel: {
    fontSize: 13,
    color: '#666666',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333333',
  },
  personality: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 20,
    marginTop: 8,
  },
  fortuneSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  fortuneTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  fortuneGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  fortuneItem: {
    width: '48%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  fortuneLabel: {
    fontSize: 12,
    color: '#666666',
  },
  fortuneStars: {
    fontSize: 12,
    color: '#FFC107',
  },
  fortuneAdvice: {
    marginTop: 12,
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
  },
  fortuneAdviceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9C27B0',
    marginBottom: 4,
  },
  fortuneAdviceText: {
    fontSize: 13,
    color: '#666666',
  },
  listSection: {
    marginHorizontal: 16,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },
  kyuseiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 8,
  },
  kyuseiGridItem: {
    width: '33.33%',
    alignItems: 'center',
    padding: 12,
  },
  kyuseiDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginBottom: 8,
  },
  kyuseiGridName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  kyuseiGridElement: {
    fontSize: 10,
    color: '#999999',
  },
});

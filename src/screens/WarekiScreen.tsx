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
  toWareki,
  toSeireki,
  getAllGengo,
  getEto,
  getKanshi,
  calculateAge,
} from '../utils/wareki';

type ConversionMode = 'toWareki' | 'toSeireki';

export const WarekiScreen: React.FC = () => {
  const [mode, setMode] = useState<ConversionMode>('toWareki');
  const [seirekiYear, setSeirekiYear] = useState('');
  const [selectedGengo, setSelectedGengo] = useState('令和');
  const [warekiYear, setWarekiYear] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [additionalInfo, setAdditionalInfo] = useState<{
    eto?: string;
    kanshi?: string;
    age?: number;
  } | null>(null);

  const gengoList = getAllGengo();

  const handleConvert = () => {
    if (mode === 'toWareki') {
      const year = parseInt(seirekiYear, 10);
      if (isNaN(year) || year < 1868) {
        setResult('1868年以降の西暦を入力してください');
        setAdditionalInfo(null);
        return;
      }

      const date = new Date(year, 0, 1);
      const wareki = toWareki(date);

      if (wareki) {
        setResult(`${year}年 → ${wareki.fullText}`);
        const eto = getEto(year);
        const kanshi = getKanshi(year);
        const ageInfo = calculateAge(date);
        setAdditionalInfo({
          eto: `${eto.eto}年（${eto.reading}どし）`,
          kanshi: `${kanshi.kanshi}（${kanshi.reading}）`,
          age: ageInfo.age,
        });
      } else {
        setResult('変換できませんでした');
        setAdditionalInfo(null);
      }
    } else {
      const year = parseInt(warekiYear, 10);
      if (isNaN(year) || year < 1) {
        setResult('1以上の年を入力してください');
        setAdditionalInfo(null);
        return;
      }

      const date = toSeireki(selectedGengo, year);
      if (date) {
        const seireki = date.getFullYear();
        setResult(`${selectedGengo}${year}年 → ${seireki}年`);
        const eto = getEto(seireki);
        const kanshi = getKanshi(seireki);
        const ageInfo = calculateAge(date);
        setAdditionalInfo({
          eto: `${eto.eto}年（${eto.reading}どし）`,
          kanshi: `${kanshi.kanshi}（${kanshi.reading}）`,
          age: ageInfo.age,
        });
      } else {
        setResult('変換できませんでした');
        setAdditionalInfo(null);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* モード切り替え */}
        <View style={styles.modeSelector}>
          <TouchableOpacity
            style={[styles.modeButton, mode === 'toWareki' && styles.modeButtonActive]}
            onPress={() => {
              setMode('toWareki');
              setResult(null);
              setAdditionalInfo(null);
            }}
          >
            <Text style={[styles.modeButtonText, mode === 'toWareki' && styles.modeButtonTextActive]}>
              西暦 → 和暦
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeButton, mode === 'toSeireki' && styles.modeButtonActive]}
            onPress={() => {
              setMode('toSeireki');
              setResult(null);
              setAdditionalInfo(null);
            }}
          >
            <Text style={[styles.modeButtonText, mode === 'toSeireki' && styles.modeButtonTextActive]}>
              和暦 → 西暦
            </Text>
          </TouchableOpacity>
        </View>

        {/* 入力フォーム */}
        <View style={styles.inputCard}>
          {mode === 'toWareki' ? (
            <View style={styles.inputRow}>
              <TextInput
                style={styles.yearInput}
                placeholder="西暦年"
                keyboardType="number-pad"
                value={seirekiYear}
                onChangeText={setSeirekiYear}
                maxLength={4}
              />
              <Text style={styles.yearLabel}>年</Text>
            </View>
          ) : (
            <View>
              <View style={styles.gengoSelector}>
                {gengoList.map((gengo) => (
                  <TouchableOpacity
                    key={gengo.name}
                    style={[
                      styles.gengoButton,
                      selectedGengo === gengo.name && styles.gengoButtonActive,
                    ]}
                    onPress={() => setSelectedGengo(gengo.name)}
                  >
                    <Text
                      style={[
                        styles.gengoButtonText,
                        selectedGengo === gengo.name && styles.gengoButtonTextActive,
                      ]}
                    >
                      {gengo.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.yearInput}
                  placeholder="年"
                  keyboardType="number-pad"
                  value={warekiYear}
                  onChangeText={setWarekiYear}
                  maxLength={3}
                />
                <Text style={styles.yearLabel}>年</Text>
              </View>
            </View>
          )}

          <TouchableOpacity style={styles.convertButton} onPress={handleConvert}>
            <Text style={styles.convertButtonText}>変換</Text>
          </TouchableOpacity>
        </View>

        {/* 結果表示 */}
        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultText}>{result}</Text>
            {additionalInfo && (
              <View style={styles.additionalInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>干支</Text>
                  <Text style={styles.infoValue}>{additionalInfo.eto}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>干支（十干十二支）</Text>
                  <Text style={styles.infoValue}>{additionalInfo.kanshi}</Text>
                </View>
                {additionalInfo.age !== undefined && additionalInfo.age >= 0 && (
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>年齢（今年）</Text>
                    <Text style={styles.infoValue}>{additionalInfo.age}歳</Text>
                  </View>
                )}
              </View>
            )}
          </View>
        )}

        {/* 元号一覧 */}
        <View style={styles.gengoListSection}>
          <Text style={styles.sectionTitle}>元号一覧</Text>
          <View style={styles.gengoList}>
            {gengoList.map((gengo) => {
              const startYear = gengo.startDate.getFullYear();
              const endYear = gengo.endDate ? gengo.endDate.getFullYear() : '現在';
              return (
                <View key={gengo.name} style={styles.gengoListItem}>
                  <View style={styles.gengoListHeader}>
                    <Text style={styles.gengoListName}>{gengo.name}</Text>
                    <Text style={styles.gengoListReading}>（{gengo.reading}）</Text>
                  </View>
                  <Text style={styles.gengoListPeriod}>
                    {startYear}年 〜 {endYear}
                    {gengo.endDate ? '年' : ''}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* よく使う年齢早見表 */}
        <View style={styles.ageTableSection}>
          <Text style={styles.sectionTitle}>年齢早見表（2026年）</Text>
          <View style={styles.ageTable}>
            {[
              { label: '還暦（60歳）', year: 1966 },
              { label: '古希（70歳）', year: 1956 },
              { label: '喜寿（77歳）', year: 1949 },
              { label: '傘寿（80歳）', year: 1946 },
              { label: '米寿（88歳）', year: 1938 },
              { label: '卒寿（90歳）', year: 1936 },
              { label: '白寿（99歳）', year: 1927 },
            ].map((item) => {
              const wareki = toWareki(new Date(item.year, 0, 1));
              return (
                <View key={item.label} style={styles.ageTableRow}>
                  <Text style={styles.ageTableLabel}>{item.label}</Text>
                  <Text style={styles.ageTableValue}>
                    {item.year}年（{wareki?.fullText}）生まれ
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  modeSelector: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    padding: 4,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  modeButtonActive: {
    backgroundColor: '#FFFFFF',
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  modeButtonTextActive: {
    color: '#1976D2',
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  yearInput: {
    width: 120,
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 18,
    textAlign: 'center',
  },
  yearLabel: {
    fontSize: 18,
    marginLeft: 8,
    color: '#333333',
  },
  gengoSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 8,
  },
  gengoButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
  },
  gengoButtonActive: {
    backgroundColor: '#1976D2',
  },
  gengoButtonText: {
    fontSize: 14,
    color: '#666666',
  },
  gengoButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  convertButton: {
    backgroundColor: '#1976D2',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  convertButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  resultText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
    textAlign: 'center',
  },
  additionalInfo: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  gengoListSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },
  gengoList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  gengoListItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  gengoListHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gengoListName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  gengoListReading: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 8,
  },
  gengoListPeriod: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  ageTableSection: {
    marginHorizontal: 16,
    marginBottom: 32,
  },
  ageTable: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  ageTableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  ageTableLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  ageTableValue: {
    fontSize: 12,
    color: '#666666',
  },
});

import { KichibiType, KichibiPurpose, Rokuyo } from '../types';
import { getRokuyo } from './rokuyo';

// 吉日の情報
export interface KichibiInfo {
  type: KichibiType;
  reading: string;
  description: string;
  goodFor: KichibiPurpose[];
  importance: number; // 1-5（5が最も重要）
}

export const KICHIBI_DATA: Record<KichibiType, KichibiInfo> = {
  '大安': {
    type: '大安',
    reading: 'たいあん',
    description: '六曜で最も縁起の良い日。万事において吉。',
    goodFor: ['結婚・入籍', '引越し', '開業・起業', '契約', '納車', '旅行', '財布購入', '宝くじ購入'],
    importance: 4,
  },
  '一粒万倍日': {
    type: '一粒万倍日',
    reading: 'いちりゅうまんばいび',
    description: '一粒の籾が万倍に増えるとされる吉日。何かを始めるのに最適。',
    goodFor: ['開業・起業', '契約', '財布購入', '宝くじ購入'],
    importance: 5,
  },
  '天赦日': {
    type: '天赦日',
    reading: 'てんしゃにち',
    description: '天が万物の罪を赦す日。年に数回しかない最上の大吉日。',
    goodFor: ['結婚・入籍', '引越し', '開業・起業', '契約', '納車', '旅行', '財布購入', '宝くじ購入'],
    importance: 5,
  },
  '甲子': {
    type: '甲子',
    reading: 'きのえね',
    description: '六十干支の最初の日。新しいことを始めるのに良い。',
    goodFor: ['開業・起業', '契約'],
    importance: 3,
  },
  '己巳': {
    type: '己巳',
    reading: 'つちのとみ',
    description: '弁財天の縁日。金運に良い日。',
    goodFor: ['財布購入', '宝くじ購入', '契約'],
    importance: 4,
  },
  '寅の日': {
    type: '寅の日',
    reading: 'とらのひ',
    description: '金運招来の日。旅立ちにも良い。',
    goodFor: ['旅行', '財布購入', '宝くじ購入'],
    importance: 3,
  },
  '巳の日': {
    type: '巳の日',
    reading: 'みのひ',
    description: '弁財天に縁のある日。金運上昇。',
    goodFor: ['財布購入', '宝くじ購入'],
    importance: 3,
  },
  '母倉日': {
    type: '母倉日',
    reading: 'ぼそうにち',
    description: '天が人を慈しむ日。特に婚礼に良い。',
    goodFor: ['結婚・入籍'],
    importance: 3,
  },
  '神吉日': {
    type: '神吉日',
    reading: 'かみよしにち',
    description: '神事に良い日。',
    goodFor: ['結婚・入籍'],
    importance: 2,
  },
};

// 一粒万倍日の計算
function getIchiryuManbaibii(year: number, month: number): number[] {
  // 一粒万倍日は月によって決まった日にちがある（簡略化）
  const patterns: Record<number, number[]> = {
    1: [3, 4, 7, 16, 19, 28, 31],
    2: [3, 14, 15, 26, 27],
    3: [10, 11, 22, 23],
    4: [5, 6, 9, 18, 21, 30],
    5: [3, 4, 15, 16, 27, 28],
    6: [10, 11, 22, 23],
    7: [5, 6, 7, 18, 19, 30, 31],
    8: [1, 12, 13, 24, 25],
    9: [5, 6, 17, 18, 29, 30],
    10: [11, 12, 23, 24],
    11: [5, 6, 7, 18, 19, 30],
    12: [1, 2, 13, 14, 25, 26],
  };
  return patterns[month] || [];
}

// 天赦日の計算（年に5-6回程度）
function getTenshabi(year: number): Date[] {
  // 天赦日は季節と干支の組み合わせで決まる
  // 簡略化のため、固定的な日付を返す
  const dates: Date[] = [];

  // 2026年の天赦日（例）
  if (year === 2026) {
    dates.push(new Date(2026, 0, 27)); // 1月27日
    dates.push(new Date(2026, 2, 28)); // 3月28日
    dates.push(new Date(2026, 5, 11)); // 6月11日
    dates.push(new Date(2026, 7, 25)); // 8月25日
    dates.push(new Date(2026, 9, 23)); // 10月23日
  } else {
    // 他の年は概算で計算
    dates.push(new Date(year, 0, 25));
    dates.push(new Date(year, 2, 25));
    dates.push(new Date(year, 5, 10));
    dates.push(new Date(year, 7, 23));
    dates.push(new Date(year, 9, 20));
  }

  return dates;
}

// 寅の日を計算（12日周期）
function getToraNoHi(year: number, month: number): number[] {
  const days: number[] = [];
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0).getDate();

  // 基準日（2024年1月1日は寅の日からの経過を計算）
  const baseDate = new Date(2024, 0, 3); // 2024年1月3日が寅の日
  const diffDays = Math.floor((firstDay.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  const offsetInCycle = ((diffDays % 12) + 12) % 12;
  const firstToraInMonth = offsetInCycle === 0 ? 1 : 12 - offsetInCycle + 1;

  for (let day = firstToraInMonth; day <= lastDay; day += 12) {
    days.push(day);
  }

  return days;
}

// 巳の日を計算（12日周期）
function getMiNoHi(year: number, month: number): number[] {
  const days: number[] = [];
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0).getDate();

  // 基準日
  const baseDate = new Date(2024, 0, 6); // 2024年1月6日が巳の日
  const diffDays = Math.floor((firstDay.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  const offsetInCycle = ((diffDays % 12) + 12) % 12;
  const firstMiInMonth = offsetInCycle === 0 ? 1 : 12 - offsetInCycle + 1;

  for (let day = firstMiInMonth; day <= lastDay; day += 12) {
    days.push(day);
  }

  return days;
}

export interface DayKichibi {
  date: Date;
  kichibiList: KichibiType[];
  rokuyo: Rokuyo;
  score: number; // 総合スコア
}

/**
 * 指定した日の吉日情報を取得
 */
export function getDayKichibi(date: Date): DayKichibi {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const kichibiList: KichibiType[] = [];
  const rokuyo = getRokuyo(date);

  // 大安チェック
  if (rokuyo === '大安') {
    kichibiList.push('大安');
  }

  // 一粒万倍日チェック
  if (getIchiryuManbaibii(year, month).includes(day)) {
    kichibiList.push('一粒万倍日');
  }

  // 天赦日チェック
  const tenshabiDates = getTenshabi(year);
  if (tenshabiDates.some(d =>
    d.getFullYear() === year &&
    d.getMonth() === date.getMonth() &&
    d.getDate() === day
  )) {
    kichibiList.push('天赦日');
  }

  // 寅の日チェック
  if (getToraNoHi(year, month).includes(day)) {
    kichibiList.push('寅の日');
  }

  // 巳の日チェック
  if (getMiNoHi(year, month).includes(day)) {
    kichibiList.push('巳の日');
  }

  // スコア計算
  const score = kichibiList.reduce((sum, type) => sum + KICHIBI_DATA[type].importance, 0);

  return { date, kichibiList, rokuyo, score };
}

/**
 * 指定期間の吉日を検索
 */
export function searchKichibi(
  startDate: Date,
  endDate: Date,
  purposes: KichibiPurpose[] = []
): DayKichibi[] {
  const results: DayKichibi[] = [];
  const current = new Date(startDate);

  while (current <= endDate) {
    const dayInfo = getDayKichibi(current);

    // 目的でフィルタリング
    if (purposes.length > 0) {
      const hasRelevantKichibi = dayInfo.kichibiList.some(type =>
        KICHIBI_DATA[type].goodFor.some(g => purposes.includes(g))
      );
      if (hasRelevantKichibi && dayInfo.kichibiList.length > 0) {
        results.push({ ...dayInfo });
      }
    } else if (dayInfo.kichibiList.length > 0) {
      results.push({ ...dayInfo });
    }

    current.setDate(current.getDate() + 1);
  }

  // スコアの高い順にソート
  return results.sort((a, b) => b.score - a.score);
}

/**
 * 最高の吉日を検索（天赦日 + 一粒万倍日など）
 */
export function findBestDays(
  startDate: Date,
  endDate: Date,
  minScore: number = 8
): DayKichibi[] {
  const allDays = searchKichibi(startDate, endDate);
  return allDays.filter(day => day.score >= minScore);
}

/**
 * 次の特定の吉日を取得
 */
export function getNextKichibi(fromDate: Date, type: KichibiType): Date | null {
  const current = new Date(fromDate);
  const maxDays = 365; // 最大1年先まで検索

  for (let i = 0; i < maxDays; i++) {
    current.setDate(current.getDate() + 1);
    const dayInfo = getDayKichibi(current);
    if (dayInfo.kichibiList.includes(type)) {
      return new Date(current);
    }
  }

  return null;
}

/**
 * 吉日の情報を取得
 */
export function getKichibiInfo(type: KichibiType): KichibiInfo {
  return KICHIBI_DATA[type];
}

/**
 * 目的に合った吉日タイプを取得
 */
export function getKichibiForPurpose(purpose: KichibiPurpose): KichibiType[] {
  return Object.values(KICHIBI_DATA)
    .filter(info => info.goodFor.includes(purpose))
    .map(info => info.type);
}

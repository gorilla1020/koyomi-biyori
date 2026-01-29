import { Kyusei } from '../types';

// 九星の情報
export interface KyuseiInfo {
  name: Kyusei;
  reading: string;
  element: '水' | '土' | '木' | '金' | '火';
  color: string;
  direction: string;
  personality: string;
  luckyColors: string[];
  luckyNumbers: number[];
}

export const KYUSEI_DATA: Record<Kyusei, KyuseiInfo> = {
  '一白水星': {
    name: '一白水星',
    reading: 'いっぱくすいせい',
    element: '水',
    color: '#2196F3',
    direction: '北',
    personality: '柔軟性があり、適応力に優れる。思慮深く、人の気持ちを理解する力がある。',
    luckyColors: ['白', '黒', '青'],
    luckyNumbers: [1, 6],
  },
  '二黒土星': {
    name: '二黒土星',
    reading: 'じこくどせい',
    element: '土',
    color: '#795548',
    direction: '南西',
    personality: '堅実で忍耐強い。縁の下の力持ちタイプ。献身的で家庭的。',
    luckyColors: ['黄', '茶', 'ベージュ'],
    luckyNumbers: [2, 5, 8],
  },
  '三碧木星': {
    name: '三碧木星',
    reading: 'さんぺきもくせい',
    element: '木',
    color: '#4CAF50',
    direction: '東',
    personality: '行動力があり、明るく前向き。新しいことに挑戦する開拓者精神がある。',
    luckyColors: ['青', '緑'],
    luckyNumbers: [3, 8],
  },
  '四緑木星': {
    name: '四緑木星',
    reading: 'しろくもくせい',
    element: '木',
    color: '#8BC34A',
    direction: '南東',
    personality: '社交的で協調性がある。人間関係を大切にし、信頼を得る。',
    luckyColors: ['緑', '青'],
    luckyNumbers: [4, 3],
  },
  '五黄土星': {
    name: '五黄土星',
    reading: 'ごおうどせい',
    element: '土',
    color: '#FFC107',
    direction: '中央',
    personality: '強い意志と統率力を持つ。リーダーシップがあり、周囲を動かす力がある。',
    luckyColors: ['黄', '金', '茶'],
    luckyNumbers: [5, 0],
  },
  '六白金星': {
    name: '六白金星',
    reading: 'ろっぱくきんせい',
    element: '金',
    color: '#9E9E9E',
    direction: '北西',
    personality: '気高く、品格がある。完璧主義で理想が高い。独立心が強い。',
    luckyColors: ['白', '銀', '金'],
    luckyNumbers: [6, 1],
  },
  '七赤金星': {
    name: '七赤金星',
    reading: 'しちせききんせい',
    element: '金',
    color: '#FF5722',
    direction: '西',
    personality: '社交的で話術に長ける。楽天的で明るい。人を楽しませる才能がある。',
    luckyColors: ['赤', 'ピンク', '金'],
    luckyNumbers: [7, 2],
  },
  '八白土星': {
    name: '八白土星',
    reading: 'はっぱくどせい',
    element: '土',
    color: '#FFFFFF',
    direction: '北東',
    personality: '変革を好み、新しいことを始める力がある。粘り強く、目標を達成する。',
    luckyColors: ['白', '黄', '茶'],
    luckyNumbers: [8, 5],
  },
  '九紫火星': {
    name: '九紫火星',
    reading: 'きゅうしかせい',
    element: '火',
    color: '#9C27B0',
    direction: '南',
    personality: '知的で直感力に優れる。美的センスがあり、芸術的才能を持つ。',
    luckyColors: ['紫', '赤', 'オレンジ'],
    luckyNumbers: [9, 4],
  },
};

// 九星の順番（逆回り）
const KYUSEI_ORDER: Kyusei[] = [
  '九紫火星', '八白土星', '七赤金星', '六白金星', '五黄土星',
  '四緑木星', '三碧木星', '二黒土星', '一白水星',
];

/**
 * 本命星を計算（生まれ年から）
 * 節分（2月4日頃）を年の境とする
 */
export function getHonmeisei(birthYear: number, birthMonth: number, birthDay: number): Kyusei {
  // 節分前（1月1日〜2月3日頃）は前年として計算
  let year = birthYear;
  if (birthMonth === 1 || (birthMonth === 2 && birthDay < 4)) {
    year -= 1;
  }

  // 計算式: (11 - (西暦年の各桁の合計を一桁になるまで足す)) % 9
  // ただし、0の場合は9とする
  let sum = year;
  while (sum >= 10) {
    sum = String(sum).split('').reduce((a, b) => a + parseInt(b, 10), 0);
  }

  let index = (11 - sum) % 9;
  if (index === 0) index = 9;

  return KYUSEI_ORDER[index - 1];
}

/**
 * 月命星を計算
 */
export function getGetsumeisei(birthYear: number, birthMonth: number, birthDay: number): Kyusei {
  const honmeisei = getHonmeisei(birthYear, birthMonth, birthDay);

  // 節入り日（各月の4日〜8日頃）を考慮
  // 簡略化のため、各月5日を境とする
  let month = birthMonth;
  if (birthDay < 5) {
    month = month === 1 ? 12 : month - 1;
  }

  // 本命星のグループによって計算が異なる
  const group1: Kyusei[] = ['一白水星', '四緑木星', '七赤金星']; // 子・卯・午グループ
  const group2: Kyusei[] = ['三碧木星', '六白金星', '九紫火星']; // 寅・巳・申グループ
  const group3: Kyusei[] = ['二黒土星', '五黄土星', '八白土星']; // 丑・辰・未・戌グループ

  let baseNumber: number;
  if (group1.includes(honmeisei)) {
    baseNumber = 8; // 2月が八白土星から始まる
  } else if (group2.includes(honmeisei)) {
    baseNumber = 2; // 2月が二黒土星から始まる
  } else {
    baseNumber = 5; // 2月が五黄土星から始まる
  }

  // 月ごとに逆順に進む
  const monthOffset = month - 2;
  let index = (baseNumber - 1 - monthOffset) % 9;
  if (index < 0) index += 9;

  return KYUSEI_ORDER[index];
}

/**
 * 年の九星を計算（その年の本命星）
 */
export function getYearKyusei(year: number): Kyusei {
  return getHonmeisei(year, 6, 15); // 年の中央で計算
}

/**
 * 月の九星を計算
 */
export function getMonthKyusei(year: number, month: number): Kyusei {
  const yearKyusei = getYearKyusei(year);

  const group1: Kyusei[] = ['一白水星', '四緑木星', '七赤金星'];
  const group2: Kyusei[] = ['三碧木星', '六白金星', '九紫火星'];

  let baseNumber: number;
  if (group1.includes(yearKyusei)) {
    baseNumber = 8;
  } else if (group2.includes(yearKyusei)) {
    baseNumber = 2;
  } else {
    baseNumber = 5;
  }

  const monthOffset = month - 2;
  let index = (baseNumber - 1 - monthOffset) % 9;
  if (index < 0) index += 9;

  return KYUSEI_ORDER[index];
}

/**
 * 九星の相性を判定
 */
export function getCompatibility(star1: Kyusei, star2: Kyusei): {
  level: '大吉' | '吉' | '中吉' | '凶';
  description: string;
} {
  const info1 = KYUSEI_DATA[star1];
  const info2 = KYUSEI_DATA[star2];

  // 五行の相生相剋による相性判定
  const generateRelation: Record<string, string[]> = {
    '水': ['木'], // 水生木
    '木': ['火'], // 木生火
    '火': ['土'], // 火生土
    '土': ['金'], // 土生金
    '金': ['水'], // 金生水
  };

  const overcomeRelation: Record<string, string[]> = {
    '水': ['火'], // 水剋火
    '火': ['金'], // 火剋金
    '金': ['木'], // 金剋木
    '木': ['土'], // 木剋土
    '土': ['水'], // 土剋水
  };

  // 同じ星
  if (star1 === star2) {
    return { level: '中吉', description: '同じ気質を持ち、理解し合える関係' };
  }

  // 相生関係（生む側）
  if (generateRelation[info1.element]?.includes(info2.element)) {
    return { level: '大吉', description: `${info1.element}が${info2.element}を生む相生関係。支え合える良縁` };
  }

  // 相生関係（生まれる側）
  if (generateRelation[info2.element]?.includes(info1.element)) {
    return { level: '吉', description: `${info2.element}から生まれる関係。恩恵を受ける縁` };
  }

  // 相剋関係
  if (overcomeRelation[info1.element]?.includes(info2.element) ||
      overcomeRelation[info2.element]?.includes(info1.element)) {
    return { level: '凶', description: '相剋関係。衝突しやすいが、成長の機会にもなる' };
  }

  return { level: '中吉', description: '比和関係。安定した関係を築ける' };
}

/**
 * 今日の運勢を計算（簡易版）
 */
export function getTodayFortune(honmeisei: Kyusei, date: Date = new Date()): {
  overall: number; // 1-5
  work: number;
  love: number;
  money: number;
  health: number;
  luckyDirection: string;
  advice: string;
} {
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const kyuseiIndex = KYUSEI_ORDER.indexOf(honmeisei);

  // 擬似的な運勢計算（実際の九星気学はより複雑）
  const seed = (dayOfYear + kyuseiIndex * 17) % 100;

  const overall = Math.min(5, Math.max(1, Math.floor(seed / 20) + 1));
  const work = Math.min(5, Math.max(1, Math.floor((seed * 3) % 100 / 20) + 1));
  const love = Math.min(5, Math.max(1, Math.floor((seed * 7) % 100 / 20) + 1));
  const money = Math.min(5, Math.max(1, Math.floor((seed * 11) % 100 / 20) + 1));
  const health = Math.min(5, Math.max(1, Math.floor((seed * 13) % 100 / 20) + 1));

  const directions = ['北', '北東', '東', '南東', '南', '南西', '西', '北西'];
  const luckyDirection = directions[(seed + kyuseiIndex) % 8];

  const advices = [
    '新しいことを始めるのに良い日です',
    '周囲との協調を大切にしましょう',
    '慎重な判断が吉となります',
    '積極的な行動が運を開きます',
    '休息を取り、エネルギーを蓄えましょう',
    '人との出会いに恵まれる日です',
    '金銭面での判断は慎重に',
    '直感を信じて行動しましょう',
    '過去を振り返り、反省する日',
    '未来に向けた計画を立てましょう',
  ];
  const advice = advices[seed % advices.length];

  return { overall, work, love, money, health, luckyDirection, advice };
}

/**
 * 九星の情報を取得
 */
export function getKyuseiInfo(kyusei: Kyusei): KyuseiInfo {
  return KYUSEI_DATA[kyusei];
}

/**
 * 全ての九星を取得
 */
export function getAllKyusei(): Kyusei[] {
  return [...KYUSEI_ORDER];
}

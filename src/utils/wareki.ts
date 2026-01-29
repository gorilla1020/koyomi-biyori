import { Gengo } from '../types';

// 元号データ（明治以降）
export const GENGO_DATA: Gengo[] = [
  {
    name: '明治',
    reading: 'めいじ',
    startDate: new Date(1868, 9, 23), // 1868年10月23日
    endDate: new Date(1912, 6, 29),   // 1912年7月29日
  },
  {
    name: '大正',
    reading: 'たいしょう',
    startDate: new Date(1912, 6, 30), // 1912年7月30日
    endDate: new Date(1926, 11, 24),  // 1926年12月24日
  },
  {
    name: '昭和',
    reading: 'しょうわ',
    startDate: new Date(1926, 11, 25), // 1926年12月25日
    endDate: new Date(1989, 0, 7),     // 1989年1月7日
  },
  {
    name: '平成',
    reading: 'へいせい',
    startDate: new Date(1989, 0, 8),   // 1989年1月8日
    endDate: new Date(2019, 3, 30),    // 2019年4月30日
  },
  {
    name: '令和',
    reading: 'れいわ',
    startDate: new Date(2019, 4, 1),   // 2019年5月1日
    endDate: null,                      // 現在
  },
];

export interface WarekiResult {
  gengo: string;
  gengoReading: string;
  year: number;
  fullText: string;
  shortText: string;
}

/**
 * 西暦から和暦に変換
 */
export function toWareki(date: Date): WarekiResult | null {
  for (let i = GENGO_DATA.length - 1; i >= 0; i--) {
    const gengo = GENGO_DATA[i];
    if (date >= gengo.startDate && (gengo.endDate === null || date <= gengo.endDate)) {
      const year = date.getFullYear() - gengo.startDate.getFullYear() + 1;
      const yearText = year === 1 ? '元' : String(year);
      return {
        gengo: gengo.name,
        gengoReading: gengo.reading,
        year,
        fullText: `${gengo.name}${yearText}年`,
        shortText: `${gengo.name[0]}${year}`,
      };
    }
  }
  return null;
}

/**
 * 和暦から西暦に変換
 */
export function toSeireki(gengoName: string, year: number): Date | null {
  const gengo = GENGO_DATA.find(g => g.name === gengoName);
  if (!gengo) return null;

  const seirekiYear = gengo.startDate.getFullYear() + year - 1;
  return new Date(seirekiYear, 0, 1);
}

/**
 * 元号を取得
 */
export function getGengo(date: Date): Gengo | null {
  for (let i = GENGO_DATA.length - 1; i >= 0; i--) {
    const gengo = GENGO_DATA[i];
    if (date >= gengo.startDate && (gengo.endDate === null || date <= gengo.endDate)) {
      return gengo;
    }
  }
  return null;
}

/**
 * 現在の元号を取得
 */
export function getCurrentGengo(): Gengo {
  return GENGO_DATA[GENGO_DATA.length - 1];
}

/**
 * 和暦の年を計算
 */
export function getWarekiYear(date: Date): number | null {
  const wareki = toWareki(date);
  return wareki ? wareki.year : null;
}

/**
 * 日付をフォーマット（和暦形式）
 */
export function formatWareki(date: Date, includeDay: boolean = true): string {
  const wareki = toWareki(date);
  if (!wareki) return '';

  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (includeDay) {
    return `${wareki.fullText}${month}月${day}日`;
  }
  return `${wareki.fullText}${month}月`;
}

/**
 * 西暦と和暦の両方を表示
 */
export function formatBothCalendars(date: Date): string {
  const wareki = toWareki(date);
  const seireki = date.getFullYear();

  if (wareki) {
    return `${seireki}年（${wareki.fullText}）`;
  }
  return `${seireki}年`;
}

/**
 * 元号の一覧を取得
 */
export function getAllGengo(): Gengo[] {
  return [...GENGO_DATA];
}

/**
 * 年齢計算（和暦対応）
 */
export function calculateAge(birthDate: Date, targetDate: Date = new Date()): {
  age: number;
  warekiBirth: WarekiResult | null;
} {
  let age = targetDate.getFullYear() - birthDate.getFullYear();
  const monthDiff = targetDate.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && targetDate.getDate() < birthDate.getDate())) {
    age--;
  }

  return {
    age,
    warekiBirth: toWareki(birthDate),
  };
}

/**
 * 干支を計算
 */
export function getEto(year: number): { eto: string; reading: string } {
  const etos = [
    { eto: '子', reading: 'ね' },
    { eto: '丑', reading: 'うし' },
    { eto: '寅', reading: 'とら' },
    { eto: '卯', reading: 'う' },
    { eto: '辰', reading: 'たつ' },
    { eto: '巳', reading: 'み' },
    { eto: '午', reading: 'うま' },
    { eto: '未', reading: 'ひつじ' },
    { eto: '申', reading: 'さる' },
    { eto: '酉', reading: 'とり' },
    { eto: '戌', reading: 'いぬ' },
    { eto: '亥', reading: 'い' },
  ];

  // 干支の計算（西暦年 - 4）を12で割った余り
  const index = (year - 4) % 12;
  return etos[index];
}

/**
 * 十干十二支（六十干支）を計算
 */
export function getKanshi(year: number): { kanshi: string; reading: string } {
  const jikkan = [
    { kan: '甲', reading: 'きのえ' },
    { kan: '乙', reading: 'きのと' },
    { kan: '丙', reading: 'ひのえ' },
    { kan: '丁', reading: 'ひのと' },
    { kan: '戊', reading: 'つちのえ' },
    { kan: '己', reading: 'つちのと' },
    { kan: '庚', reading: 'かのえ' },
    { kan: '辛', reading: 'かのと' },
    { kan: '壬', reading: 'みずのえ' },
    { kan: '癸', reading: 'みずのと' },
  ];

  const junishi = [
    { shi: '子', reading: 'ね' },
    { shi: '丑', reading: 'うし' },
    { shi: '寅', reading: 'とら' },
    { shi: '卯', reading: 'う' },
    { shi: '辰', reading: 'たつ' },
    { shi: '巳', reading: 'み' },
    { shi: '午', reading: 'うま' },
    { shi: '未', reading: 'ひつじ' },
    { shi: '申', reading: 'さる' },
    { shi: '酉', reading: 'とり' },
    { shi: '戌', reading: 'いぬ' },
    { shi: '亥', reading: 'い' },
  ];

  const kanIndex = (year - 4) % 10;
  const shiIndex = (year - 4) % 12;

  return {
    kanshi: jikkan[kanIndex].kan + junishi[shiIndex].shi,
    reading: jikkan[kanIndex].reading + junishi[shiIndex].reading,
  };
}

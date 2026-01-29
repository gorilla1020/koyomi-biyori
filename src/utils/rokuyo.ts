import { Rokuyo, RokuyoInfo } from '../types';

// 六曜の詳細情報
export const ROKUYO_INFO: Record<Rokuyo, RokuyoInfo> = {
  '大安': {
    name: '大安',
    reading: 'たいあん',
    meaning: '大いに安し。万事において吉日',
    goodFor: ['結婚式', '入籍', '引越し', '開業', '契約', '納車'],
    badFor: [],
    color: '#E53935', // 赤
  },
  '赤口': {
    name: '赤口',
    reading: 'しゃっこう',
    meaning: '正午のみ吉。それ以外は凶',
    goodFor: ['正午の行事'],
    badFor: ['祝い事', '契約', '訴訟'],
    color: '#757575', // グレー
  },
  '先勝': {
    name: '先勝',
    reading: 'せんしょう',
    meaning: '先んずれば勝つ。午前中は吉、午後は凶',
    goodFor: ['午前中の祝い事', '急ぎの用事'],
    badFor: ['午後の行事'],
    color: '#1976D2', // 青
  },
  '友引': {
    name: '友引',
    reading: 'ともびき',
    meaning: '友を引く。祝い事は良いが、葬式は避ける',
    goodFor: ['結婚式', '入学式', '引越し'],
    badFor: ['葬式', '法事'],
    color: '#388E3C', // 緑
  },
  '先負': {
    name: '先負',
    reading: 'せんぶ',
    meaning: '先んずれば負ける。午前は凶、午後は吉',
    goodFor: ['午後の行事', '控えめな行動'],
    badFor: ['午前中の祝い事', '急ぎの用事'],
    color: '#7B1FA2', // 紫
  },
  '仏滅': {
    name: '仏滅',
    reading: 'ぶつめつ',
    meaning: '仏も滅するような大凶日',
    goodFor: ['物事を終わらせる', '断捨離'],
    badFor: ['結婚式', '開業', '引越し', '契約'],
    color: '#212121', // 黒
  },
};

// 六曜の順番
const ROKUYO_ORDER: Rokuyo[] = ['大安', '赤口', '先勝', '友引', '先負', '仏滅'];

/**
 * 旧暦を計算するための簡易関数
 * 注意: これは近似計算です。正確な旧暦計算には天文計算が必要です。
 */
function getLunarDate(date: Date): { month: number; day: number } {
  // 基準日: 2024年2月10日 = 旧暦2024年1月1日（甲辰年 正月朔日）
  const baseDate = new Date(2024, 1, 10); // 2024年2月10日
  const baseLunarMonth = 1;
  const baseLunarDay = 1;

  // 日数差を計算
  const diffTime = date.getTime() - baseDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // 朔望月の平均日数（約29.53日）
  const lunarMonthLength = 29.530588853;

  // 経過した月数と日数を計算
  let totalDays = baseLunarDay + diffDays;
  let month = baseLunarMonth;

  // 正の日数の場合
  if (totalDays > 0) {
    while (totalDays > Math.round(lunarMonthLength)) {
      totalDays -= Math.round(lunarMonthLength);
      month++;
      if (month > 12) {
        month = 1;
      }
    }
  } else {
    // 負の日数の場合（基準日より前）
    while (totalDays <= 0) {
      month--;
      if (month < 1) {
        month = 12;
      }
      totalDays += Math.round(lunarMonthLength);
    }
  }

  return {
    month: month,
    day: Math.max(1, Math.min(30, totalDays)),
  };
}

/**
 * 六曜を計算
 * 六曜は旧暦の月と日の合計を6で割った余りで決まる
 * (旧暦月 + 旧暦日) % 6 の結果で六曜が決まる
 * 0: 大安, 1: 赤口, 2: 先勝, 3: 友引, 4: 先負, 5: 仏滅
 */
export function getRokuyo(date: Date): Rokuyo {
  const lunar = getLunarDate(date);
  const index = (lunar.month + lunar.day) % 6;
  return ROKUYO_ORDER[index];
}

/**
 * 六曜の詳細情報を取得
 */
export function getRokuyoInfo(rokuyo: Rokuyo): RokuyoInfo {
  return ROKUYO_INFO[rokuyo];
}

/**
 * 指定した六曜の日を検索
 */
export function findRokuyoDays(
  startDate: Date,
  endDate: Date,
  targetRokuyo: Rokuyo
): Date[] {
  const results: Date[] = [];
  const current = new Date(startDate);

  while (current <= endDate) {
    if (getRokuyo(current) === targetRokuyo) {
      results.push(new Date(current));
    }
    current.setDate(current.getDate() + 1);
  }

  return results;
}

/**
 * 次の特定六曜の日を取得
 */
export function getNextRokuyoDay(fromDate: Date, targetRokuyo: Rokuyo): Date {
  const current = new Date(fromDate);
  current.setDate(current.getDate() + 1);

  while (getRokuyo(current) !== targetRokuyo) {
    current.setDate(current.getDate() + 1);
  }

  return current;
}

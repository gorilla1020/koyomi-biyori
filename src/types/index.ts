// 六曜の種類
export type Rokuyo = '大安' | '赤口' | '先勝' | '友引' | '先負' | '仏滅';

// 六曜の詳細情報
export interface RokuyoInfo {
  name: Rokuyo;
  reading: string;
  meaning: string;
  goodFor: string[];
  badFor: string[];
  color: string;
}

// 日付情報
export interface DayInfo {
  date: Date;
  day: number;
  rokuyo: Rokuyo;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
}

// 二十四節気
export type Sekki =
  | '立春' | '雨水' | '啓蟄' | '春分' | '清明' | '穀雨'
  | '立夏' | '小満' | '芒種' | '夏至' | '小暑' | '大暑'
  | '立秋' | '処暑' | '白露' | '秋分' | '寒露' | '霜降'
  | '立冬' | '小雪' | '大雪' | '冬至' | '小寒' | '大寒';

// 九星
export type Kyusei =
  | '一白水星' | '二黒土星' | '三碧木星' | '四緑木星'
  | '五黄土星' | '六白金星' | '七赤金星' | '八白土星' | '九紫火星';

// 和暦の元号
export interface Gengo {
  name: string;
  reading: string;
  startDate: Date;
  endDate: Date | null;
}

// 吉日の種類
export type KichibiType =
  | '大安' | '一粒万倍日' | '天赦日' | '甲子' | '己巳'
  | '寅の日' | '巳の日' | '母倉日' | '神吉日';

// 吉日検索の用途
export type KichibiPurpose =
  | '結婚・入籍' | '引越し' | '開業・起業' | '契約'
  | '納車' | '旅行' | '財布購入' | '宝くじ購入';

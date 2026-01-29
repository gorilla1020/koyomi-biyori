import { Sekki } from '../types';

// 二十四節気の情報
export interface SekkiInfo {
  name: Sekki;
  reading: string;
  meaning: string;
  season: '春' | '夏' | '秋' | '冬';
  approximateDate: { month: number; day: number };
}

// 二十四節気データ（太陽黄経に基づく近似日付）
export const SEKKI_DATA: SekkiInfo[] = [
  { name: '小寒', reading: 'しょうかん', meaning: '寒さが厳しくなり始める', season: '冬', approximateDate: { month: 1, day: 5 } },
  { name: '大寒', reading: 'だいかん', meaning: '一年で最も寒い時期', season: '冬', approximateDate: { month: 1, day: 20 } },
  { name: '立春', reading: 'りっしゅん', meaning: '春の始まり', season: '春', approximateDate: { month: 2, day: 4 } },
  { name: '雨水', reading: 'うすい', meaning: '雪が雨に変わり、氷が解け始める', season: '春', approximateDate: { month: 2, day: 19 } },
  { name: '啓蟄', reading: 'けいちつ', meaning: '冬ごもりの虫が出てくる', season: '春', approximateDate: { month: 3, day: 6 } },
  { name: '春分', reading: 'しゅんぶん', meaning: '昼と夜の長さがほぼ同じ', season: '春', approximateDate: { month: 3, day: 21 } },
  { name: '清明', reading: 'せいめい', meaning: '万物が清らかで明るい', season: '春', approximateDate: { month: 4, day: 5 } },
  { name: '穀雨', reading: 'こくう', meaning: '穀物を潤す春の雨', season: '春', approximateDate: { month: 4, day: 20 } },
  { name: '立夏', reading: 'りっか', meaning: '夏の始まり', season: '夏', approximateDate: { month: 5, day: 6 } },
  { name: '小満', reading: 'しょうまん', meaning: '草木が茂り始める', season: '夏', approximateDate: { month: 5, day: 21 } },
  { name: '芒種', reading: 'ぼうしゅ', meaning: '稲などの種をまく時期', season: '夏', approximateDate: { month: 6, day: 6 } },
  { name: '夏至', reading: 'げし', meaning: '一年で最も昼が長い', season: '夏', approximateDate: { month: 6, day: 21 } },
  { name: '小暑', reading: 'しょうしょ', meaning: '暑さが本格的になる', season: '夏', approximateDate: { month: 7, day: 7 } },
  { name: '大暑', reading: 'たいしょ', meaning: '一年で最も暑い時期', season: '夏', approximateDate: { month: 7, day: 23 } },
  { name: '立秋', reading: 'りっしゅう', meaning: '秋の始まり', season: '秋', approximateDate: { month: 8, day: 7 } },
  { name: '処暑', reading: 'しょしょ', meaning: '暑さが収まり始める', season: '秋', approximateDate: { month: 8, day: 23 } },
  { name: '白露', reading: 'はくろ', meaning: '草に白い露が降りる', season: '秋', approximateDate: { month: 9, day: 8 } },
  { name: '秋分', reading: 'しゅうぶん', meaning: '昼と夜の長さがほぼ同じ', season: '秋', approximateDate: { month: 9, day: 23 } },
  { name: '寒露', reading: 'かんろ', meaning: '露が冷たく感じられる', season: '秋', approximateDate: { month: 10, day: 8 } },
  { name: '霜降', reading: 'そうこう', meaning: '霜が降り始める', season: '秋', approximateDate: { month: 10, day: 23 } },
  { name: '立冬', reading: 'りっとう', meaning: '冬の始まり', season: '冬', approximateDate: { month: 11, day: 7 } },
  { name: '小雪', reading: 'しょうせつ', meaning: '小雪がちらつき始める', season: '冬', approximateDate: { month: 11, day: 22 } },
  { name: '大雪', reading: 'たいせつ', meaning: '本格的に雪が降る', season: '冬', approximateDate: { month: 12, day: 7 } },
  { name: '冬至', reading: 'とうじ', meaning: '一年で最も夜が長い', season: '冬', approximateDate: { month: 12, day: 22 } },
];

// 七十二候データ
export interface KouInfo {
  name: string;
  reading: string;
  meaning: string;
  sekki: Sekki;
  order: 1 | 2 | 3; // 初候、次候、末候
}

export const KOU_DATA: KouInfo[] = [
  // 小寒
  { name: '芹乃栄', reading: 'せりすなわちさかう', meaning: '芹が盛んに茂る', sekki: '小寒', order: 1 },
  { name: '水泉動', reading: 'しみずあたたかをふくむ', meaning: '地中の泉が動き始める', sekki: '小寒', order: 2 },
  { name: '雉始雊', reading: 'きじはじめてなく', meaning: '雄の雉が鳴き始める', sekki: '小寒', order: 3 },
  // 大寒
  { name: '款冬華', reading: 'ふきのはなさく', meaning: 'フキノトウが出始める', sekki: '大寒', order: 1 },
  { name: '水沢腹堅', reading: 'さわみずこおりつめる', meaning: '沢の水が厚く凍る', sekki: '大寒', order: 2 },
  { name: '鶏始乳', reading: 'にわとりはじめてとやにつく', meaning: '鶏が卵を産み始める', sekki: '大寒', order: 3 },
  // 立春
  { name: '東風解凍', reading: 'はるかぜこおりをとく', meaning: '東風が吹いて氷を解かす', sekki: '立春', order: 1 },
  { name: '黄鶯睍睆', reading: 'うぐいすなく', meaning: 'ウグイスが鳴き始める', sekki: '立春', order: 2 },
  { name: '魚上氷', reading: 'うおこおりをいずる', meaning: '魚が氷の下から出てくる', sekki: '立春', order: 3 },
  // 雨水
  { name: '土脉潤起', reading: 'つちのしょううるおいおこる', meaning: '大地が潤い始める', sekki: '雨水', order: 1 },
  { name: '霞始靆', reading: 'かすみはじめてたなびく', meaning: '霞がたなびき始める', sekki: '雨水', order: 2 },
  { name: '草木萌動', reading: 'そうもくめばえいずる', meaning: '草木が芽吹き始める', sekki: '雨水', order: 3 },
  // 啓蟄
  { name: '蟄虫啓戸', reading: 'すごもりむしとをひらく', meaning: '冬ごもりの虫が出てくる', sekki: '啓蟄', order: 1 },
  { name: '桃始笑', reading: 'ももはじめてさく', meaning: '桃の花が咲き始める', sekki: '啓蟄', order: 2 },
  { name: '菜虫化蝶', reading: 'なむしちょうとなる', meaning: '青虫が蝶になる', sekki: '啓蟄', order: 3 },
  // 春分
  { name: '雀始巣', reading: 'すずめはじめてすくう', meaning: '雀が巣を作り始める', sekki: '春分', order: 1 },
  { name: '桜始開', reading: 'さくらはじめてひらく', meaning: '桜の花が咲き始める', sekki: '春分', order: 2 },
  { name: '雷乃発声', reading: 'かみなりすなわちこえをはっす', meaning: '春雷が鳴り始める', sekki: '春分', order: 3 },
  // 清明
  { name: '玄鳥至', reading: 'つばめきたる', meaning: 'ツバメが渡ってくる', sekki: '清明', order: 1 },
  { name: '鴻雁北', reading: 'こうがんきたへかえる', meaning: '雁が北へ帰る', sekki: '清明', order: 2 },
  { name: '虹始見', reading: 'にじはじめてあらわる', meaning: '虹が見え始める', sekki: '清明', order: 3 },
  // 穀雨
  { name: '葭始生', reading: 'あしはじめてしょうず', meaning: '葦が芽を出し始める', sekki: '穀雨', order: 1 },
  { name: '霜止出苗', reading: 'しもやんでなえいずる', meaning: '霜が止んで苗が育つ', sekki: '穀雨', order: 2 },
  { name: '牡丹華', reading: 'ぼたんはなさく', meaning: '牡丹の花が咲く', sekki: '穀雨', order: 3 },
  // 立夏
  { name: '蛙始鳴', reading: 'かわずはじめてなく', meaning: '蛙が鳴き始める', sekki: '立夏', order: 1 },
  { name: '蚯蚓出', reading: 'みみずいずる', meaning: 'ミミズが地上に出てくる', sekki: '立夏', order: 2 },
  { name: '竹笋生', reading: 'たけのこしょうず', meaning: 'タケノコが生えてくる', sekki: '立夏', order: 3 },
  // 小満
  { name: '蚕起食桑', reading: 'かいこおきてくわをはむ', meaning: '蚕が桑を盛んに食べる', sekki: '小満', order: 1 },
  { name: '紅花栄', reading: 'べにばなさかう', meaning: '紅花が盛んに咲く', sekki: '小満', order: 2 },
  { name: '麦秋至', reading: 'むぎのときいたる', meaning: '麦が熟す', sekki: '小満', order: 3 },
  // 芒種
  { name: '螳螂生', reading: 'かまきりしょうず', meaning: 'カマキリが生まれる', sekki: '芒種', order: 1 },
  { name: '腐草為螢', reading: 'くされたるくさほたるとなる', meaning: '蛍が飛び始める', sekki: '芒種', order: 2 },
  { name: '梅子黄', reading: 'うめのみきばむ', meaning: '梅の実が黄色く熟す', sekki: '芒種', order: 3 },
  // 夏至
  { name: '乃東枯', reading: 'なつかれくさかるる', meaning: '夏枯草が枯れる', sekki: '夏至', order: 1 },
  { name: '菖蒲華', reading: 'あやめはなさく', meaning: 'アヤメの花が咲く', sekki: '夏至', order: 2 },
  { name: '半夏生', reading: 'はんげしょうず', meaning: 'カラスビシャクが生える', sekki: '夏至', order: 3 },
  // 小暑
  { name: '温風至', reading: 'あつかぜいたる', meaning: '暖かい風が吹く', sekki: '小暑', order: 1 },
  { name: '蓮始開', reading: 'はすはじめてひらく', meaning: '蓮の花が咲き始める', sekki: '小暑', order: 2 },
  { name: '鷹乃学習', reading: 'たかすなわちわざをなす', meaning: '鷹の幼鳥が飛ぶ練習をする', sekki: '小暑', order: 3 },
  // 大暑
  { name: '桐始結花', reading: 'きりはじめてはなをむすぶ', meaning: '桐の花が咲き始める', sekki: '大暑', order: 1 },
  { name: '土潤溽暑', reading: 'つちうるおうてむしあつし', meaning: '土が湿って蒸し暑い', sekki: '大暑', order: 2 },
  { name: '大雨時行', reading: 'たいうときどきふる', meaning: '時々大雨が降る', sekki: '大暑', order: 3 },
  // 立秋
  { name: '涼風至', reading: 'すずかぜいたる', meaning: '涼しい風が吹き始める', sekki: '立秋', order: 1 },
  { name: '寒蝉鳴', reading: 'ひぐらしなく', meaning: 'ヒグラシが鳴く', sekki: '立秋', order: 2 },
  { name: '蒙霧升降', reading: 'ふかききりまとう', meaning: '深い霧が立ち込める', sekki: '立秋', order: 3 },
  // 処暑
  { name: '綿柎開', reading: 'わたのはなしべひらく', meaning: '綿の実がはじける', sekki: '処暑', order: 1 },
  { name: '天地始粛', reading: 'てんちはじめてさむし', meaning: '暑さが収まり始める', sekki: '処暑', order: 2 },
  { name: '禾乃登', reading: 'こくものすなわちみのる', meaning: '稲が実る', sekki: '処暑', order: 3 },
  // 白露
  { name: '草露白', reading: 'くさのつゆしろし', meaning: '草に白い露が降りる', sekki: '白露', order: 1 },
  { name: '鶺鴒鳴', reading: 'せきれいなく', meaning: 'セキレイが鳴く', sekki: '白露', order: 2 },
  { name: '玄鳥去', reading: 'つばめさる', meaning: 'ツバメが南へ去る', sekki: '白露', order: 3 },
  // 秋分
  { name: '雷乃収声', reading: 'かみなりすなわちこえをおさむ', meaning: '雷が鳴らなくなる', sekki: '秋分', order: 1 },
  { name: '蟄虫坏戸', reading: 'むしかくれてとをふさぐ', meaning: '虫が土に隠れる', sekki: '秋分', order: 2 },
  { name: '水始涸', reading: 'みずはじめてかるる', meaning: '田の水が涸れ始める', sekki: '秋分', order: 3 },
  // 寒露
  { name: '鴻雁来', reading: 'こうがんきたる', meaning: '雁が渡ってくる', sekki: '寒露', order: 1 },
  { name: '菊花開', reading: 'きくのはなひらく', meaning: '菊の花が咲く', sekki: '寒露', order: 2 },
  { name: '蟋蟀在戸', reading: 'きりぎりすとにあり', meaning: 'コオロギが戸口で鳴く', sekki: '寒露', order: 3 },
  // 霜降
  { name: '霜始降', reading: 'しもはじめてふる', meaning: '霜が降り始める', sekki: '霜降', order: 1 },
  { name: '霎時施', reading: 'こさめときどきふる', meaning: '小雨が時々降る', sekki: '霜降', order: 2 },
  { name: '楓蔦黄', reading: 'もみじつたきばむ', meaning: '紅葉や蔦が色づく', sekki: '霜降', order: 3 },
  // 立冬
  { name: '山茶始開', reading: 'つばきはじめてひらく', meaning: '山茶花が咲き始める', sekki: '立冬', order: 1 },
  { name: '地始凍', reading: 'ちはじめてこおる', meaning: '大地が凍り始める', sekki: '立冬', order: 2 },
  { name: '金盞香', reading: 'きんせんかさく', meaning: '水仙の花が咲く', sekki: '立冬', order: 3 },
  // 小雪
  { name: '虹蔵不見', reading: 'にじかくれてみえず', meaning: '虹が見えなくなる', sekki: '小雪', order: 1 },
  { name: '朔風払葉', reading: 'きたかぜこのはをはらう', meaning: '北風が木の葉を払う', sekki: '小雪', order: 2 },
  { name: '橘始黄', reading: 'たちばなはじめてきばむ', meaning: '橘の実が黄色くなる', sekki: '小雪', order: 3 },
  // 大雪
  { name: '閉塞成冬', reading: 'そらさむくふゆとなる', meaning: '天地の気が塞がれ冬となる', sekki: '大雪', order: 1 },
  { name: '熊蟄穴', reading: 'くまあなにこもる', meaning: '熊が冬眠に入る', sekki: '大雪', order: 2 },
  { name: '鱖魚群', reading: 'さけのうおむらがる', meaning: '鮭が群れをなす', sekki: '大雪', order: 3 },
  // 冬至
  { name: '乃東生', reading: 'なつかれくさしょうず', meaning: '夏枯草が芽を出す', sekki: '冬至', order: 1 },
  { name: '麋角解', reading: 'さわしかのつのおつる', meaning: '鹿の角が落ちる', sekki: '冬至', order: 2 },
  { name: '雪下出麦', reading: 'ゆきわたりてむぎのびる', meaning: '雪の下で麦が芽を出す', sekki: '冬至', order: 3 },
];

/**
 * 指定した日付の二十四節気を取得（該当する場合のみ）
 */
export function getSekkiForDate(date: Date): SekkiInfo | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (const sekki of SEKKI_DATA) {
    // 節気の日付は±1日の範囲で該当とみなす
    if (
      sekki.approximateDate.month === month &&
      Math.abs(sekki.approximateDate.day - day) <= 1
    ) {
      return sekki;
    }
  }
  return null;
}

/**
 * 指定した日付が属する節気を取得
 */
export function getCurrentSekki(date: Date): SekkiInfo {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // 現在の日付以前で最も近い節気を探す
  let currentSekki = SEKKI_DATA[0];

  for (const sekki of SEKKI_DATA) {
    const sekkiMonth = sekki.approximateDate.month;
    const sekkiDay = sekki.approximateDate.day;

    if (
      sekkiMonth < month ||
      (sekkiMonth === month && sekkiDay <= day)
    ) {
      currentSekki = sekki;
    } else {
      break;
    }
  }

  // 年をまたぐ場合（1月初旬で冬至以降の場合）
  if (month === 1 && day < SEKKI_DATA[0].approximateDate.day) {
    currentSekki = SEKKI_DATA[SEKKI_DATA.length - 1]; // 冬至
  }

  return currentSekki;
}

/**
 * 指定した日付の七十二候を取得
 */
export function getCurrentKou(date: Date): KouInfo | null {
  const sekki = getCurrentSekki(date);
  const kous = KOU_DATA.filter(k => k.sekki === sekki.name);

  if (kous.length === 0) return null;

  const month = date.getMonth() + 1;
  const day = date.getDate();
  const sekkiDay = sekki.approximateDate.day;

  // 節気の期間（約15日）を3等分して候を決定
  let daysSinceSekki = day - sekkiDay;
  if (month > sekki.approximateDate.month) {
    // 月をまたいでいる場合
    const daysInPrevMonth = new Date(date.getFullYear(), sekki.approximateDate.month, 0).getDate();
    daysSinceSekki = (daysInPrevMonth - sekkiDay) + day;
  }

  if (daysSinceSekki < 0) daysSinceSekki = 0;

  if (daysSinceSekki < 5) {
    return kous.find(k => k.order === 1) || kous[0];
  } else if (daysSinceSekki < 10) {
    return kous.find(k => k.order === 2) || kous[1];
  } else {
    return kous.find(k => k.order === 3) || kous[2];
  }
}

/**
 * 季節の色を取得
 */
export function getSeasonColor(season: '春' | '夏' | '秋' | '冬'): string {
  const colors = {
    '春': '#E91E63', // ピンク
    '夏': '#4CAF50', // 緑
    '秋': '#FF9800', // オレンジ
    '冬': '#2196F3', // 青
  };
  return colors[season];
}

/**
 * 次の節気を取得
 */
export function getNextSekki(date: Date): { sekki: SekkiInfo; daysUntil: number } {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (const sekki of SEKKI_DATA) {
    const sekkiMonth = sekki.approximateDate.month;
    const sekkiDay = sekki.approximateDate.day;

    if (
      sekkiMonth > month ||
      (sekkiMonth === month && sekkiDay > day)
    ) {
      // 日数を計算
      const sekkiDate = new Date(date.getFullYear(), sekkiMonth - 1, sekkiDay);
      const diffTime = sekkiDate.getTime() - date.getTime();
      const daysUntil = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return { sekki, daysUntil };
    }
  }

  // 年末の場合、来年の小寒を返す
  const nextYearSekki = SEKKI_DATA[0];
  const sekkiDate = new Date(date.getFullYear() + 1, nextYearSekki.approximateDate.month - 1, nextYearSekki.approximateDate.day);
  const diffTime = sekkiDate.getTime() - date.getTime();
  const daysUntil = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return { sekki: nextYearSekki, daysUntil };
}

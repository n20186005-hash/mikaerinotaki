import type { Localized } from '../i18n/types';
export const attractionKinds = {
  ruin: { ja: '史跡', en: 'Historic site', 'zh-Hant': '歷史遺址' },
  terrace: { ja: '農業景観・棚田', en: 'Working rice terraces', 'zh-Hant': '耕作梯田' },
  house: { ja: '歴史的建造物', en: 'Historic building', 'zh-Hant': '歷史建築' },
  water: { ja: '滝・渓谷', en: 'Waterfall and gorge', 'zh-Hant': '瀑布與溪谷' },
  shrine: { ja: '神社', en: 'Shinto shrine', 'zh-Hant': '神社' },
  art: { ja: '展示・文化施設', en: 'Museum or cultural venue', 'zh-Hant': '展覽與文化設施' },
} satisfies Record<string, Localized>;

export const kindBySlug: Record<string, keyof typeof attractionKinds> = { 'udono-sekibutsu': 'ruin', warabino: 'terrace', 'oshima-residence': 'house', 'old-karatsu-bank': 'house', 'takatori-residence': 'house', 'kannon-falls': 'water', 'karatsu-castle': 'house', 'karatsu-library': 'art', 'karatsu-shrine': 'shrine', 'hoto-shrine': 'shrine' };

interface OpeningDetails {
  hours?: Localized;
  fee?: Localized;
  source: string;
}

export const openingDetails: Record<string, OpeningDetails> = {
  'udono-sekibutsu': {
    source: 'https://www.karatsu-kankou.jp/sp/spots/detail/207/',
    fee: { ja: '見学無料。', en: 'Free admission.', 'zh-Hant': '免費參觀。' },
  },
  'oshima-residence': {
    source: 'https://www.city.karatsu.lg.jp/page/3849.html',
    hours: { ja: '9:00–17:00。月曜休館（祝日の場合は翌日）、12月29日～1月3日休館。', en: '09:00–17:00. Closed Monday (Tuesday if Monday is a public holiday) and December 29–January 3.', 'zh-Hant': '09:00–17:00。週一休館，遇國定假日改為週二；12 月 29 日至 1 月 3 日休館。' },
    fee: { ja: '見学無料。部屋の貸し切りは有料。', en: 'Free to visit. Private room hire is charged separately.', 'zh-Hant': '免費參觀，包租房間另行收費。' },
  },
  'old-karatsu-bank': {
    source: 'https://www.city.karatsu.lg.jp/page/3845.html',
    hours: { ja: '9:00–18:00（最終入館17:40）。12月29–31日休館。', en: '09:00–18:00, last entry 17:40. Closed December 29–31.', 'zh-Hant': '09:00–18:00，最晚 17:40 入館。12 月 29 至 31 日休館。' },
    fee: { ja: '入館無料。', en: 'Free admission.', 'zh-Hant': '免費入館。' },
  },
  'takatori-residence': {
    source: 'https://www.city.karatsu.lg.jp/page/3842.html',
    hours: { ja: '9:30–17:00（最終入館16:30）。月曜休館（祝日の場合は翌日）、12月29日～1月3日休館。', en: '09:30–17:00, last entry 16:30. Closed Monday (Tuesday if Monday is a public holiday) and December 29–January 3.', 'zh-Hant': '09:30–17:00，最晚 16:30 入館。週一休館，遇國定假日改為週二；12 月 29 日至 1 月 3 日休館。' },
    fee: { ja: '2027年3月31日まで一般520円、小中学生260円。4月1日から市外在住者は一般800円・小中高校生400円、市内在住者は一般400円・小中高校生200円。未就学児無料。', en: 'Through March 31, 2027: ¥520 general admission, ¥260 for primary and junior high students. From April 1, non-residents pay ¥800 or ¥400 for primary through high school students. Karatsu residents pay ¥400 or ¥200 for students. Preschool children enter free.', 'zh-Hant': '至 2027 年 3 月 31 日：一般票 520 日圓，中小學生 260 日圓。4 月 1 日起，唐津市外居民一般票 800 日圓、中小學生及高中生 400 日圓；市內居民分別為 400 及 200 日圓。學齡前兒童免費。' },
  },
  'karatsu-castle': {
    source: 'https://www.city.karatsu.lg.jp/page/4578.html',
    hours: { ja: '天守閣 9:00–17:00（最終入館16:40）。天守台 5:00–22:00。', en: 'Castle keep 09:00–17:00, last entry 16:40. Upper terrace 05:00–22:00.', 'zh-Hant': '天守閣 09:00–17:00，最晚 16:40 入館。天守台 05:00–22:00。' },
    fee: { ja: '天守閣は一般500円、小中学生250円、未就学児無料。エレベーターは別料金。', en: 'Castle keep: ¥500 general admission, ¥250 for primary and junior high students, free for preschool children. Lift fare is separate.', 'zh-Hant': '天守閣一般票 500 日圓，中小學生 250 日圓，學齡前兒童免費。電梯另計。' },
  },
  'karatsu-library': {
    source: 'https://www.city.karatsu.lg.jp/site/library/44440.html',
    hours: { ja: '閲覧室は火～金曜10:00–19:00、土日10:00–18:00。美術ホールは展覧会期間中10:00–18:00。2026年12月28日～2027年1月4日休館。', en: 'Reading rooms: Tuesday–Friday 10:00–19:00, Saturday and Sunday 10:00–18:00. The art hall opens 10:00–18:00 during exhibitions. Closed December 28, 2026–January 4, 2027.', 'zh-Hant': '閱覽室週二至週五 10:00–19:00，週六、週日 10:00–18:00。美術展廳於展期開放，時間為 10:00–18:00。2026 年 12 月 28 日至 2027 年 1 月 4 日休館。' },
  },
};

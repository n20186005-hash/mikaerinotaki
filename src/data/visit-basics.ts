import type { Localized } from '../i18n/types';
export const attractionKinds = {
  ruin: { ja: '史跡', en: 'Historic site', 'zh-Hant': '歷史遺址' },
  terrace: { ja: '農業景観・棚田', en: 'Working rice terraces', 'zh-Hant': '耕作梯田' },
  house: { ja: '歴史的建造物', en: 'Historic building', 'zh-Hant': '歷史建築' },
  water: { ja: '滝・渓谷', en: 'Waterfall and gorge', 'zh-Hant': '瀑布與溪谷' },
  shrine: { ja: '神社', en: 'Shinto shrine', 'zh-Hant': '神社' },
  art: { ja: '展示・文化施設', en: 'Museum or cultural venue', 'zh-Hant': '展覽與文化設施' },
  bath: { ja: '日帰り温泉', en: 'Day-use hot spring', 'zh-Hant': '日歸溫泉' },
  stop: { ja: '道の駅・物産館', en: 'Roadside station and produce hall', 'zh-Hant': '道路休息站與特產館' },
  coast: { ja: '海岸景観', en: 'Coastal landscape', 'zh-Hant': '海岸景觀' },
  forest: { ja: '海岸の松林', en: 'Coastal pine woodland', 'zh-Hant': '海岸松林' },
  bridge: { ja: '道路橋', en: 'Road bridge', 'zh-Hant': '公路橋' },
  market: { ja: '朝市', en: 'Morning market', 'zh-Hant': '早市' },
  lookout: { ja: '公園・展望地', en: 'Park and viewpoint', 'zh-Hant': '公園與展望地' },
  wetland: { ja: '湿地・自然保全地域', en: 'Wetland reserve', 'zh-Hant': '濕地保全區' },
} satisfies Record<string, Localized>;

export const kindBySlug: Record<string, keyof typeof attractionKinds> = { 'udono-sekibutsu': 'ruin', warabino: 'terrace', 'oshima-residence': 'house', 'old-karatsu-bank': 'house', 'takatori-residence': 'house', 'kannon-falls': 'water', 'karatsu-castle': 'house', 'karatsu-library': 'art', 'karatsu-shrine': 'shrine', 'hoto-shrine': 'shrine', 'hizen-nagoya-castle': 'ruin', 'nagoya-museum': 'art', 'kyuragi-roadside': 'stop', 'sayohime-onsen': 'bath', 'nabatake': 'ruin', 'nakao-residence': 'house', 'cape-hado': 'coast', 'nanatsugama': 'coast', 'nijinomatsubara': 'forest', 'yobuko-bridge': 'bridge', 'yobuko-market': 'market', 'hikiyama-hall': 'art', 'kagami-shrine': 'shrine', 'kashibaru-wetland': 'wetland', 'kaze-park': 'lookout', 'mount-kagami': 'lookout', 'murozono-shrine': 'shrine', 'oura-terraces': 'terrace', 'tateishi-kannon': 'ruin', 'yobuko-atago': 'shrine' };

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
  'nagoya-museum': {
    source: 'https://www.saga-museum.jp/nagoya/',
    hours: { ja: '9:00–17:00。月曜休館（祝日の場合は翌平日）、12月29日～1月3日休館。', en: '09:00–17:00. Closed Monday or the next weekday if Monday is a public holiday, and December 29–January 3.', 'zh-Hant': '09:00–17:00。週一休館，遇國定假日改為下一個平日，12 月 29 日至 1 月 3 日休館。' },
    fee: { ja: '入館無料。特別企画展は有料。', en: 'Free general admission. Special exhibitions are ticketed separately.', 'zh-Hant': '免費入館，特別企劃展另行收費。' },
  },
  nabatake: {
    source: 'https://www.city.karatsu.lg.jp/page/1223.html',
    hours: { ja: '末盧館 9:00–17:00（最終入館16:30）。月曜休館（祝日の場合は翌日）。2026年12月28日～2027年1月4日休館。', en: 'Matsurokan 09:00–17:00, last entry 16:30. Closed Monday or the day after if Monday is a public holiday. Closed December 28, 2026–January 4, 2027.', 'zh-Hant': '末盧館 09:00–17:00，最晚 16:30 入館。週一休館，遇國定假日改為翌日。2026 年 12 月 28 日至 2027 年 1 月 4 日休館。' },
    fee: { ja: '2027年3月31日まで一般210円・小中学生100円・未就学児無料。4月1日から入館無料。', en: 'Through March 31, 2027: ¥210 general admission, ¥100 for primary and junior high students, free for preschool children. Free from April 1, 2027.', 'zh-Hant': '至 2027 年 3 月 31 日：一般票 210 日圓，中小學生 100 日圓，學齡前免費。2027 年 4 月 1 日起免費。' },
  },
  'nakao-residence': {
    source: 'https://www.city.karatsu.lg.jp/page/3843.html',
    hours: { ja: '8:45–17:00（最終入館16:30）。水曜休館（祝日の場合は翌日）、12月29日～1月3日休館。', en: '08:45–17:00, last entry 16:30. Closed Wednesday or the day after if Wednesday is a public holiday. Closed December 29–January 3.', 'zh-Hant': '08:45–17:00，最晚 16:30 入館。週三休館，遇國定假日改為翌日。12 月 29 日至 1 月 3 日休館。' },
    fee: { ja: '2027年3月31日まで一般210円、小中学生100円。4月1日から市外在住者は一般310円・小中高校生150円、市内在住者は一般150円・小中高校生70円。未就学児無料。', en: 'Through March 31, 2027: ¥210 general admission or ¥100 for primary and junior high students. From April 1, admission for non-residents is ¥310 for adults and ¥150 for primary through high school students. Karatsu residents pay ¥150 and ¥70 respectively. Preschool children enter free.', 'zh-Hant': '至 2027 年 3 月 31 日：一般票 210 日圓，中小學生 100 日圓。4 月 1 日起，非唐津市民一般票 310 日圓、中小學生及高中生 150 日圓。唐津市民分別為 150 及 70 日圓。學齡前兒童免費。' },
  },
  'kyuragi-roadside': {
    source: 'https://www.city.karatsu.lg.jp/page/4455.html',
    hours: { ja: '物産館 8:00–18:00、食堂 11:00–15:00。1月1日・2日休館、食堂は木曜も休み。2026年12月31日は15:00閉館。', en: 'Produce hall 08:00–18:00, dining room 11:00–15:00. Both close January 1–2 and the dining room also closes Thursday. The facility closes at 15:00 on December 31, 2026.', 'zh-Hant': '特產館 08:00–18:00，餐廳 11:00–15:00。1 月 1 至 2 日休館，餐廳週四也休息。2026 年 12 月 31 日 15:00 閉館。' },
  },
  'sayohime-onsen': {
    source: 'https://www.souyu.co.jp/shisetsu/sayohime',
    hours: { ja: '9:30–21:00（最終受付20:30）。火曜休館（祝日の火曜は営業）。', en: '09:30–21:00, last check-in 20:30. Closed on Tuesdays except public holidays.', 'zh-Hant': '09:30–21:00，最晚 20:30 受理入場。週二休館，遇國定假日照常營業。' },
    fee: { ja: '一般浴場は中学生以上600円（17:00以降460円）、4歳～小学生300円（17:00以降230円）。貸切風呂・岩盤浴は別料金。', en: 'Public baths cost ¥600 from junior high age (¥460 from 17:00) or ¥300 for children from age four through primary school (¥230 from 17:00). Private baths and the heated-stone room cost extra.', 'zh-Hant': '大眾浴池中學生以上 600 日圓，17:00 起 460 日圓。4 歲至小學生 300 日圓，17:00 起 230 日圓。包廂浴池及岩盤浴另計。' },
  },
  'cape-hado': {
    source: 'https://www.city.karatsu.lg.jp/page/2670.html',
    hours: { ja: '海中展望塔は4～9月9:00–18:00、10～3月9:00–17:00。荒天時に休館する場合があります。', en: 'Undersea observatory: 09:00–18:00 April–September and 09:00–17:00 October–March. It may close in severe weather.', 'zh-Hant': '海中展望塔 4 至 9 月 09:00–18:00，10 至 3 月 09:00–17:00。天候惡劣時可能休館。' },
    fee: { ja: '海中展望塔は一般1,000円、小中学生500円、未就学児無料。', en: 'Undersea observatory: ¥1,000 general admission, ¥500 for primary and junior high students, and free for preschool children.', 'zh-Hant': '海中展望塔一般票 1,000 日圓，中小學生 500 日圓，學齡前免費。' },
  },
  'yobuko-market': {
    source: 'https://www.karatsu-kankou.jp/sp/spots/detail/52/',
    hours: { ja: '7:30–12:00。元日は休み。出店者によって開店時刻が異なります。', en: '07:30–12:00, except New Year’s Day. Individual stalls open at different times.', 'zh-Hant': '07:30–12:00，元旦休市。各攤開攤時間不同。' },
  },
  'hikiyama-hall': {
    source: 'https://www.city.karatsu.lg.jp/page/4819.html',
    hours: { ja: '9:00–17:00（最終入館16:40）。12月29–31日休館。', en: '09:00–17:00, last entry 16:40. Closed December 29–31.', 'zh-Hant': '09:00–17:00，最晚 16:40 入館。12 月 29 至 31 日休館。' },
    fee: { ja: '一般310円、小中学生150円、未就学児無料。', en: '¥310 general admission, ¥150 for primary and junior high students, free for preschool children.', 'zh-Hant': '一般票 310 日圓，中小學生 150 日圓，學齡前兒童免費。' },
  },
  'kaze-park': {
    source: 'https://www.asobo-saga.jp/spots/detail/c9fc8622-77a1-4b3b-aa66-fb75d50e004d',
    hours: { ja: '施設 9:00–17:00。火曜休館。2026年12月29日～2027年1月3日休館。', en: 'Visitor facility 09:00–17:00. Closed Tuesday and December 29, 2026 through January 3, 2027.', 'zh-Hant': '設施 09:00–17:00。週二休館，2026 年 12 月 29 日至 2027 年 1 月 3 日休館。' },
    fee: { ja: '入園無料。', en: 'Free park admission.', 'zh-Hant': '免費入園。' },
  },
};

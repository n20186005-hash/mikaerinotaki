import type { Localized } from '../i18n/types';

export interface SeasonStatus {
  season: 'spring' | 'earlysummer' | 'summer' | 'autumn' | 'winter';
  title: Localized;
  highlights: Localized[];
  state: Localized;
  /** 表示内容の最終確認日（変動情報であるため明示） */
  checkedAt: Localized;
}

// 季節ステータス。実況・リアルタイム情報ではなく、最終確認日付きの静的案内。
export const status: SeasonStatus = {
  season: 'autumn',
  title: {
    ja: '紅葉',
    en: 'Autumn leaves',
    'zh-Hant': '紅葉',
  },
  highlights: [
    { ja: '滝', en: 'Falls', 'zh-Hant': '瀑布' },
    { ja: '渓谷', en: 'Gorge', 'zh-Hant': '溪谷' },
    { ja: '紅葉', en: 'Foliage', 'zh-Hant': '紅葉' },
  ],
  state: {
    ja: '散策路は通常開放されています。開花・紅葉・交通規制の最新情報は、唐津観光協会の公式案内をご確認ください。',
    en: 'The trail is generally open. For the latest bloom, foliage and traffic-control info, check the Karatsu Tourism Association notice.',
    'zh-Hant': '步道一般開放中。最新花況、紅葉與交通管制，請見唐津觀光協會官方公告。',
  },
  checkedAt: {
    ja: '最終確認：2026年10月14日',
    en: 'Last checked: 14 Oct 2026',
    'zh-Hant': '最後確認：2026年10月14日',
  },
};

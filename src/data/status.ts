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
    ja: '遊歩道は現地で通行できる区間だけを歩き、通行止めの手前で引き返してください。大雨や増水時は渓谷に入らず、出発前に唐津観光協会の案内で交通規制を確認してください。',
    en: 'Use the trail sections open on the day and turn back at any closure. Stay out of the gorge in heavy rain or high water. Check the Karatsu Tourism Association for traffic restrictions before leaving.',
    'zh-Hant': '請走當天開放的步道，遇到封閉就折返。大雨或溪水上漲時請勿進入溪谷；出發前請至唐津觀光協會網站查看交通管制。',
  },
  checkedAt: {
    ja: '最終確認：2026年10月14日',
    en: 'Last checked: 14 Oct 2026',
    'zh-Hant': '最後確認：2026年10月14日',
  },
};

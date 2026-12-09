import type { Localized } from '../i18n/types';
export const attractionKinds = {
  ruin: { ja: '史跡', en: 'Historic site', 'zh-Hant': '歷史遺址' },
  terrace: { ja: '農業景観・棚田', en: 'Working rice terraces', 'zh-Hant': '耕作梯田' },
} satisfies Record<string, Localized>;

export const kindBySlug: Record<string, keyof typeof attractionKinds> = { 'udono-sekibutsu': 'ruin', warabino: 'terrace' };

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
};

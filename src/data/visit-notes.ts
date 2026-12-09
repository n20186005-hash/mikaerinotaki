import type { Localized } from '../i18n/types';

interface VisitNotes {
  stewardship: Localized;
  source: string;
  walk: Localized[];
  photo: Localized;
}

export const visitNotes: Record<string, VisitNotes> = {
  'udono-sekibutsu': {
    stewardship: {
      ja: '唐津市の生涯学習文化財課が、県指定史跡である鵜殿石仏群の保存対策調査を行っています。',
      en: 'Karatsu City’s cultural heritage division conducts conservation surveys at this prefecturally designated historic site.',
      'zh-Hant': '唐津市文化財部門為這處佐賀縣指定史跡進行保存調查。',
    },
    source: 'https://www.city.karatsu.lg.jp/uploaded/attachment/27461.pdf',
    walk: [
      { ja: '肥前久保駅から歩く場合は、天徳の史跡入口を目的地にします。', en: 'If walking from Hizen-Kubo Station, set your destination to the site entrance in Tentoku.', 'zh-Hant': '從肥前久保站步行時，以天德的史跡入口為目的地。' },
      { ja: '公開範囲から岩壁を見上げ、像が岩と一体になっているところを観察します。', en: 'From the visitor area, look up at the cliff and notice how the figures are carved into the rock itself.', 'zh-Hant': '在開放區域仰望岩壁，觀察佛像如何直接雕在岩石上。' },
    ],
    photo: { ja: '通路側から岩壁と複数の像を一緒に収めると、彫刻の位置関係が伝わります。', en: 'From the visitor path, frame several figures with the cliff to show how they are grouped.', 'zh-Hant': '從遊客通道把岩壁與數尊佛像一起入鏡，呈現造像的分布。' },
  },
  'warabino': {
    stewardship: {
      ja: '蕨野の棚田は今も耕作されており、NPO法人「蕨野の棚田を守ろう会」が保全に関わっています。',
      en: 'The terraces are still farmed. The nonprofit Warabino Rice Terrace Preservation Association helps conserve this working landscape.',
      'zh-Hant': '蕨野梯田仍在耕作，非營利組織「蕨野の棚田を守ろう会」參與景觀保全。',
    },
    source: 'https://tanada.or.jp/conservation/hozonkai_list/',
    walk: [
      { ja: '見学は公道から。車を止める際は、農作業車が通る道を塞がない場所を選びます。', en: 'View the terraces from public roads, and leave farm lanes clear if you stop by car.', 'zh-Hant': '從公共道路看梯田，自駕停車時避開農機進出的通道。' },
      { ja: '田の縁から離れた場所で、斜面に合わせて曲がる石垣と水田の段差を見比べます。', en: 'From a safe setback, compare the curves of the retaining walls and the levels of the paddies.', 'zh-Hant': '在離田埂有距離的位置，觀察順坡彎曲的石牆與水田高差。' },
    ],
    photo: { ja: '公道の安全な場所から、石垣を画面の手前に、田の段を奥に入れます。', en: 'From a safe spot on a public road, put a stone wall in the foreground and the stepped fields behind it.', 'zh-Hant': '從公共道路的安全位置拍攝，把石牆放在前景，讓梯田層層向後延伸。' },
  },
};

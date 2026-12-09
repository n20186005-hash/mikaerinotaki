import type { FaqItem } from './faq';

export const planningFaq: Record<string, FaqItem[]> = {
  'old-karatsu-bank': [
    {
      q: { ja: '時間が短いときは何階から見ればいいですか？', en: 'Which floor should I visit if I am short on time?', 'zh-Hant': '停留時間短，該先看哪一層？' },
      a: { ja: '銀行としての面影を見るなら、まず1階の営業室と金庫室へ。辰野金吾の資料は2階にあります。', en: 'Start on the ground floor with the banking hall and vault. The Kingo Tatsuno exhibits are upstairs.', 'zh-Hant': '先看一樓原銀行營業廳與金庫室。二樓才是辰野金吾的相關展覽。' },
    },
    {
      q: { ja: '駅とバスセンターのどちらから近いですか？', en: 'Is the station or the bus centre closer?', 'zh-Hant': '從車站還是巴士中心走比較近？' },
      a: { ja: '唐津市の案内では、大手口バスセンターから徒歩約5分、JR唐津駅から約10分です。', en: 'Karatsu City gives about five minutes on foot from Oteguchi Bus Center and ten from JR Karatsu Station.', 'zh-Hant': '唐津市列出從大手口巴士中心步行約 5 分鐘，從 JR 唐津站約 10 分鐘。' },
    },
  ],
};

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
  'nagoya-museum': [
    {
      q: { ja: '城跡と博物館はどちらを先に回るとよいですか？', en: 'Should I visit the museum or the ruins first?', 'zh-Hant': '先看博物館還是先走城址？' },
      a: { ja: '初めてなら博物館の2階から。瓦や陣跡の展示を見てから城跡を歩くと、石垣の位置や城の広がりをつかみやすくなります。', en: 'Start upstairs at the museum on your first visit. Seeing the tiles and exhibits about the surrounding camps makes it easier to read the walls and layout when you reach the ruins.', 'zh-Hant': '第一次到訪可先上博物館二樓。看過出土屋瓦和營地展覽，再到城址比較容易辨認石垣位置與城郭範圍。' },
    },
    {
      q: { ja: '黄金の茶室はどの展示で見られますか？', en: 'Where is the Golden Tea Room displayed?', 'zh-Hant': '黃金茶室在哪個展區？' },
      a: { ja: '館内の常設展示で、史料をもとに再現した茶室を見学できます。', en: 'The reconstruction is part of the permanent exhibition and is based on historical records.', 'zh-Hant': '復原茶室位於常設展，是館方依歷史資料重現的展示。' },
    },
  ],
  'kaze-park': [
    {
      q: { ja: '呼子のバスから直接、公園に行けますか？', en: 'Does the bus from Karatsu go straight to the park?', 'zh-Hant': '從唐津搭巴士可直接到公園嗎？' },
      a: { ja: '昭和バスは呼子の終点まで。加部島の公園へは、事前登録と予約を済ませた乗合タクシー「チョイソコからつ」を利用します。', en: 'The Showa Bus takes you to Yobuko terminus. For the park on Kabe Island, register in advance and reserve a Choisoko Karatsu shared taxi.', 'zh-Hant': '昭和巴士搭到呼子終點。前往加部島公園須先註冊，再預約「チョイソコからつ」共乘計程車。' },
    },
  ],
};

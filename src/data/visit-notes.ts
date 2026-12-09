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
  'oshima-residence': {
    stewardship: { ja: "唐津市は旧大島邸及び南城内駐車場管理運営パートナーズを指定管理者としています。庭と主屋を合わせて見ると、和風住宅の構成が分かります。", en: "Karatsu City identifies the Former Oshima Residence and Minami-jonai Parking Management Partners as the designated operator. View the garden and house together to understand the layout.", 'zh-Hant': "唐津市列舊大島邸及南城內停車場管理營運夥伴為指定管理者。連同庭園觀看主屋，更能理解住宅格局。" },
    source: 'https://www.city.karatsu.lg.jp/site/ikenbako/36101.html',
    walk: [
      { ja: "大手口から南城内の公開入口へ向かいます。", en: "From Oteguchi, head to the visitor entrance in Minami-jonai.", 'zh-Hant': "從大手口步行至南城內的公開入口。" },
      { ja: "公開範囲で、座敷と庭の位置関係を見ます。", en: "From the public route, look at how the reception rooms face the garden.", 'zh-Hant': "沿開放動線觀察座敷如何面向庭園。" },
    ],
    photo: { ja: "庭の通行可能な場所から、軒と植栽を一緒に写します。", en: "Frame the eaves and garden planting together from the permitted visitor path.", 'zh-Hant': "從開放步道把屋簷與庭園植栽一起拍入。" },
  },
  'old-karatsu-bank': {
    stewardship: {
      ja: '唐津市の管理運営評価では、旧唐津銀行の指定管理者は唐津観光協会です。県指定重要文化財の建物に、銀行営業室や金庫室が残ります。',
      en: 'Karatsu City lists the Karatsu Tourism Association as the designated operator in its management review. The protected building retains its banking hall and vault.',
      'zh-Hant': '唐津市的管理評估資料列唐津觀光協會為指定管理者。這棟縣指定重要文化財仍保有銀行營業廳與金庫室。',
    },
    source: 'https://www.city.karatsu.lg.jp/page/38538.html',
    walk: [
      { ja: '大手口バスセンターから来る場合は、本町の建物を目指します。市の案内では徒歩約5分です。', en: 'From Oteguchi Bus Center, walk to the building in Honmachi. The city lists about five minutes on foot.', 'zh-Hant': '從大手口巴士中心前往本町的館舍，市府列出步行約五分鐘。' },
      { ja: '1階の営業室と金庫室を見てから、2階の辰野金吾に関する展示へ進みます。', en: 'Start in the ground-floor banking hall and vault, then go upstairs to the Kingo Tatsuno exhibits.', 'zh-Hant': '先看一樓的營業廳與金庫室，再上二樓參觀辰野金吾相關展示。' },
    ],
    photo: { ja: '歩道から建物の角を斜めに入れると、正面と側面の窓の並びを一枚に収められます。', en: 'From the pavement, frame the corner at an angle to capture the window patterns on both façades.', 'zh-Hant': '從人行道斜拍建築轉角，可在同一張照片收進正面與側面的窗列。' },
  },
  'takatori-residence': {
    stewardship: {
      ja: '旧高取邸の指定管理者は公益財団法人唐津市文化事業団です。旧邸宅では、住まいの中に設けられた能舞台が見どころです。',
      en: 'The Karatsu City Cultural Foundation is the designated operator of the Former Takatori Residence. Look for the Noh stage built into this historic home.',
      'zh-Hant': '舊高取邸的指定管理者是唐津市文化事業團。宅邸內設有能劇舞台，值得留意。',
    },
    source: 'https://www.city.karatsu.lg.jp/page/3842.html',
    walk: [
      { ja: 'バス利用なら「城内二の門」から市の案内に沿って入口へ。', en: 'If arriving by bus, follow the city’s directions from Jonai Ninomon stop to the entrance.', 'zh-Hant': '搭巴士可在「城內二之門」下車，再依市府指引步行至入口。' },
      { ja: '受付後は案内に従って進み、居室の広さや造りを能舞台の空間と見比べます。', en: 'After checking in, follow the visitor route and compare the domestic rooms with the space given to the Noh stage.', 'zh-Hant': '入館後沿指定動線參觀，比較日常居室與能劇舞台的空間安排。' },
    ],
    photo: { ja: '屋外の通行を妨げない位置から、屋根の重なりを斜めに写します。館内は現地の撮影案内に従ってください。', en: 'From an unobstructed outdoor spot, angle the camera to show the overlapping rooflines. Follow the venue’s rules indoors.', 'zh-Hant': '站在室外不妨礙通行的位置，斜拍重疊的屋頂線條。館內拍攝依現場規定。' },
  },
  'kannon-falls': {
    stewardship: { ja: "唐津市道路河川管理課が周辺市道の規制を案内しています。遊歩道の開放範囲は現地表示と別の観光案内で確認します。", en: "Karatsu City’s road division publishes restrictions on nearby municipal roads. Check visitor notices and signs separately for trail access.", 'zh-Hant': "唐津市道路河川管理課公布周邊市道管制。步道開放範圍另看旅遊公告與現場標示。" },
    source: 'https://www.city.karatsu.lg.jp/page/1382.html',
    walk: [
      { ja: "出発前に滝ノ観音線の規制を確認します。", en: "Check restrictions on the Taki-no-Kannon road before departure.", 'zh-Hant': "出發前查看滝ノ観音線的交通管制。" },
      { ja: "現地では通行可能と示された範囲で引き返し地点を決めます。", en: "At the site, set your turnaround point within the area explicitly open to visitors.", 'zh-Hant': "抵達後，只在明確開放的範圍內安排折返點。" },
    ],
    photo: { ja: "安全な公開場所から滝が見える場合だけ、望遠で岩と水の筋を切り取ります。", en: "If the falls are visible from a safe open area, use a longer lens to frame the water against the rock.", 'zh-Hant': "只有在安全開放處看得到瀑布時，才用長焦拍攝水流與岩面。" },
  },
  'karatsu-castle': {
    stewardship: { ja: "唐津市の管理運営評価では、唐津城関連施設の指定管理者は唐津城関連施設マネジメント共同企業体です。", en: "The city’s management review lists the Karatsu Castle Facilities Management Joint Venture as the designated operator for castle-related facilities.", 'zh-Hant': "唐津市管理評估列唐津城相關設施管理共同企業體為相關設施的指定管理者。" },
    source: 'https://www.city.karatsu.lg.jp/uploaded/attachment/27194.pdf',
    walk: [
      { ja: "登城口で石段とエレベーターの案内を確認します。市によると、石段は天守閣まで222段です。", en: "At the entrance, choose the stone stairs or the lift. The city counts 222 stone steps to the keep.", 'zh-Hant': "到登城口可選石階或電梯。市府資料列出通往天守閣的石階共有222級。" },
      { ja: "舞鶴公園上段で石垣と天守の位置関係を見てから、入館する場合は受付へ進みます。", en: "On the upper terrace of Maizuru Park, look at how the stone base supports the keep, then go to reception if visiting the interior.", 'zh-Hant': "先在舞鶴公園上層觀察石垣與天守的關係，打算入內再前往售票處。" },
    ],
    photo: { ja: "天守の外では、広場の歩行範囲から石垣を手前に入れて見上げると、建物と台座を一枚に収められます。", en: "Outside the keep, include the stone base in a low-angle shot from the public plaza.", 'zh-Hant': "在天守外的公共廣場仰拍，把石垣與上方建築一起收進畫面。" },
  },
  'karatsu-library': {
    stewardship: { ja: "唐津市の近代図書館は閲覧施設と美術ホールを備えています。展覧会の会期は図書館の利用日と分けて確認します。", en: "Karatsu City’s modern library combines reading spaces with an art hall. Check exhibition dates separately from library opening days.", 'zh-Hant': "唐津市近代圖書館設有閱覽空間及美術展廳，展期需與圖書館開放日分別確認。" },
    source: 'https://www.city.karatsu.lg.jp/site/library/3833.html',
    walk: [
      { ja: "JR唐津駅の南口から新興町の図書館入口を目指します。", en: "From the south exit of JR Karatsu Station, head to the library entrance in Shinkō-machi.", 'zh-Hant': "從 JR 唐津站南口前往新興町的圖書館入口。" },
      { ja: "入口で館内案内を見て、閲覧室と美術ホールの行き先を選びます。", en: "Check the entrance directory for the reading rooms and art hall.", 'zh-Hant': "在入口看樓層指引，選擇閱覽室或美術展廳。" },
    ],
    photo: { ja: "駅側の歩道から建物の外観を撮り、館内では撮影案内を確認します。", en: "Photograph the exterior from the station-side pavement and check the rules before taking indoor photos.", 'zh-Hant': "可從靠車站的人行道拍外觀，館內拍照先確認規定。" },
  },
  'karatsu-shrine': {
    stewardship: { ja: "唐津神社は戦後、宗教法人として境内を運営しています。神社の由緒によると、寺沢氏が唐津城を築く際、1602年に現在地を社地としました。", en: "Karatsu Shrine has operated as a religious corporation since the postwar period. According to the shrine’s history, the Terasawa clan established it at the present site in 1602 as Karatsu Castle was being built.", 'zh-Hant': "唐津神社戰後以宗教法人身分運作。依神社沿革，寺澤氏於1602年建造唐津城時，選定現址為社地。" },
    source: 'https://www.karatsu-jinja.org/about',
    walk: [
      { ja: "JR唐津駅から南城内へ歩き、鳥居のある入口を目印にします。", en: "Walk from JR Karatsu Station to Minami-jonai and look for the torii at the entrance.", 'zh-Hant': "從 JR 唐津站步行至南城內，以入口鳥居為地標。" },
      { ja: "参道から拝殿を見て、祭礼中は係員の案内に従います。", en: "See the worship hall from the approach and follow staff directions during festivals.", 'zh-Hant': "從參道觀察拜殿，祭典期間依工作人員指引。" },
    ],
    photo: { ja: "参道の脇から拝殿を正面寄りに構え、中央の通路を空けます。", en: "Frame the worship hall from one side of the approach, leaving the centre clear.", 'zh-Hant': "從參道一側拍攝拜殿，保留中央通道。" },
  },
  'hoto-shrine': {
    stewardship: { ja: "高島の守り神として野崎隠岐守綱吉を祀る神社です。島への船の帰便を先に確認すると安心です。", en: "The shrine honours Nozaki Tsunayoshi as Takashima’s guardian. Check your return sailing before setting out on the island.", 'zh-Hant': "神社祭祀高島的守護者野崎綱吉。登島前先確認回程船班。" },
    source: 'https://www.karatsu-kankou.jp/sp/history_and_culture/detail/182/HistoryAndCulture',
    walk: [
      { ja: "高島の船着場から宝当神社の表示をたどります。", en: "From Takashima pier, follow signs to Hoto Shrine.", 'zh-Hant': "從高島碼頭沿標示前往寶當神社。" },
      { ja: "境内では参拝の列と脇の通路を見分け、列を横切らずに進みます。", en: "At the shrine, keep the worship queue clear and use the side path where marked.", 'zh-Hant': "進入境內後留意參拜隊伍，依標示走側邊通道。" },
    ],
    photo: { ja: "入口側の公開範囲から社殿を撮り、参拝者が入らない構図にします。", en: "Frame the shrine building from the public entrance area without including worshippers.", 'zh-Hant': "從入口開放區拍攝社殿，避開入鏡的參拜者。" },
  },
};

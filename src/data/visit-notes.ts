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
  'hizen-nagoya-castle': {
    stewardship: { ja: "佐賀県立名護屋城博物館は城跡の発掘と保存整備を紹介しています。1591年に築城が始まり、現在は石垣や御殿の礎石跡から規模を読み取れます。", en: "The Saga Prefectural Nagoya Castle Museum documents excavation and conservation. Construction began in 1591, and the walls and palace foundations show the scale of the former complex.", 'zh-Hant': "佐賀縣立名護屋城博物館介紹遺址發掘與保存。城於1591年起建，今天可從石垣與御殿基址看出當年規模。" },
    source: 'https://saga-museum.jp/nagoya/nagoya-castle/nagoya.html',
    walk: [
      { ja: "博物館側から三ノ丸へ向かい、坂や足元の状態を確かめます。", en: "From the museum, head toward Sannomaru and check the slope and footing.", 'zh-Hant': "從博物館往三之丸，注意坡道及地面狀況。" },
      { ja: "本丸では御殿跡の表示と天守台を見て、開放中の道を博物館へ戻ります。", en: "At Honmaru, look for the palace outline and keep platform, then return to the museum by an open path.", 'zh-Hant': "到本丸看御殿平面標示與天守台，再循開放道路返回博物館。" },
    ],
    photo: { ja: "公開通路から石垣の角を斜めに撮ると、段の高さが伝わります。", en: "From the visitor path, shoot a wall corner diagonally to show the height of the tiers.", 'zh-Hant': "站在開放步道斜拍石垣轉角，可呈現層級高差。" },
  },
  'nagoya-museum': {
    stewardship: { ja: "佐賀県立の博物館です。常設展示では名護屋城跡を手がかりに、日本列島と朝鮮半島の交流や戦争の歴史を紹介しています。", en: "Saga Prefecture operates the museum. Its permanent exhibition uses the castle site to explore exchange and conflict between Japan and the Korean Peninsula.", 'zh-Hant': "這座博物館由佐賀縣設立。常設展以名護屋城遺址為線索，介紹日本列島與朝鮮半島的交流及戰爭歷史。" },
    source: 'https://saga-museum.jp/nagoya/exhibition/permanent.html',
    walk: [
      { ja: "2階の常設展示で、出土した瓦と陶磁器から城と陣跡の姿を読み取ります。", en: "Start on the second floor with excavated tiles and ceramics from the castle and the commanders’ camps.", 'zh-Hant': "先到二樓常設展，看城址與武將營地出土的屋瓦和陶瓷。" },
      { ja: "黄金の茶室の再現と展示解説を見てから、時間と天候が許せば隣の城跡へ向かいます。", en: "See the reconstructed Golden Tea Room and its interpretation, then continue to the adjacent ruins if time and weather allow.", 'zh-Hant': "看完復原的黃金茶室與說明，有時間且天候合適時再走訪鄰近城址。" },
    ],
    photo: { ja: "屋外では一般通路から館の外観を撮影できます。展示室では作品ごとの撮影表示を確認してください。", en: "For an exterior shot, use the public approach. In the galleries, check the photography signs for each display.", 'zh-Hant': "拍建築外觀可站在公共通道，展廳內請查看各展品的拍攝標示。" },
  },
  'kyuragi-roadside': {
    stewardship: { ja: "唐津市は、特産品展示販売施設の2025年4月からの指定管理者候補に株式会社風のふるさと館を選定しました。屋外の佐用姫像は到着時の目印です。", en: "Karatsu City selected Kaze no Furusato-kan Co. as the designated operator candidate for the local produce hall’s term starting in April 2025. The outdoor Sayohime statue marks the stop.", 'zh-Hant': "唐津市選定風之故鄉館公司為特產展售設施自2025年4月起的指定管理候選者。戶外佐用姬像是抵達時的地標。" },
    source: 'https://www.city.karatsu.lg.jp/page/26108.html',
    walk: [
      { ja: "駐車場から車両の動線を避けて売店入口へ向かいます。", en: "From the car park, use the marked pedestrian approach to the shop.", 'zh-Hant': "從停車場沿行人動線前往商店入口。" },
      { ja: "売店で地元の加工品を見て、屋外に戻ったら佐用姫像を確認します。", en: "Browse the local produce and preserved foods, then look for the statue on your way out.", 'zh-Hant': "先看店內地方農產與加工品，再到戶外找佐用姬像。" },
    ],
    photo: { ja: "車の通路から離れた位置で、佐用姫像と施設名を一緒に写します。", en: "From clear of traffic, frame the Sayohime statue with the station sign.", 'zh-Hant': "避開車道，把佐用姬像與設施招牌一起入鏡。" },
  },
  'sayohime-onsen': {
    stewardship: { ja: "唐津市は2025年4月からの指定管理者候補に株式会社創裕を選定しました。温泉には大浴場のほか、家族風呂などがあります。", en: "Karatsu City selected Sōyū as its designated management candidate for the term starting in April 2025. The hot spring offers a communal bath and family baths.", 'zh-Hant': "唐津市選定創裕公司為2025年4月起的指定管理候選者。溫泉設公共浴場，也有家庭浴池等設施。" },
    source: 'https://www.city.karatsu.lg.jp/page/26106.html',
    walk: [
      { ja: "JR厳木駅から牧瀬の温泉入口へ。徒歩の場合は明るい時間帯に往復の道を確認します。", en: "From JR Kyuragi Station, head to the bathhouse in Makise. If walking, check the route for both legs in daylight.", 'zh-Hant': "從 JR 嚴木站前往牧瀨的溫泉入口，步行建議趁天亮確認往返路線。" },
      { ja: "受付で利用したい浴室の空きと利用方法を聞いてから進みます。", en: "At reception, ask how to use the bath you want and check whether it is available.", 'zh-Hant': "到櫃檯後先問想使用的浴池如何使用、是否有空位。" },
    ],
    photo: { ja: "旅の記録は建物の外の看板で。浴室と脱衣所では撮影を控えます。", en: "Use the outdoor sign for a trip photo and keep cameras out of baths and changing rooms.", 'zh-Hant': "旅行紀錄可拍室外招牌，浴場與更衣室請勿拍攝。" },
  },
  'nabatake': {
    stewardship: { ja: "唐津市の資料では、出土品を展示する末盧館の指定管理者は唐津市文化事業団です。", en: "Karatsu City lists the Karatsu City Cultural Foundation as the designated operator of Matsurokan, the museum that displays finds from the site.", 'zh-Hant': "唐津市資料列唐津市文化事業團為末盧館的指定管理者。館內展示遺址出土文物。" },
    source: 'https://www.city.karatsu.lg.jp/page/38538.html',
    walk: [
      { ja: "まず末盧館で炭化米と石庖丁を見て、稲作に使った道具を確認します。", en: "Start with the carbonised rice and stone harvesting tools in Matsurokan to see how people worked the fields.", 'zh-Hant': "先到末盧館看炭化米與石製收割工具，了解早期稻作。" },
      { ja: "次に遺跡公園の復元水田と竪穴住居を見比べ、田と暮らしの近さを確かめます。", en: "Continue to the reconstructed paddies and pit dwellings in the site park to see how close homes were to the fields.", 'zh-Hant': "接著到遺址公園看復原水田與豎穴住居，觀察耕地與居住空間的關係。" },
    ],
    photo: { ja: "園路から、復元水田の区画と畦が見える角度を選びます。", en: "From the park path, frame the ridges dividing the reconstructed paddy.", 'zh-Hant': "從公園步道取景，收進復原水田與分隔田區的田埂。" },
  },
  'nakao-residence': {
    stewardship: { ja: "唐津市の管理運営評価では呼子鯨組が指定管理者です。県指定重要文化財の主屋は、捕鯨で栄えた呼子の町家建築を伝えています。", en: "Karatsu City’s management review names the Yobuko Kujiragumi as designated operator. The protected main house preserves the form of a merchant home from Yobuko’s whaling era.", 'zh-Hant': "唐津市的管理評估列呼子鯨組為指定管理者。列為縣級重要文化財的主屋保留了呼子捕鯨時代的町家格局。" },
    source: 'https://www.city.karatsu.lg.jp/page/38538.html',
    walk: [
      { ja: "国道204号の愛宕神社交差点を目印に屋敷の入口へ。車は近隣の有料駐車場を利用します。", en: "Use the Atago Shrine junction on Route 204 to find the entrance. Drivers can use nearby paid parking.", 'zh-Hant': "以國道204號的愛宕神社路口為地標，自駕可使用附近收費停車場。" },
      { ja: "通りから主屋の間口を見てから、公開範囲で町家の奥行きを確かめます。", en: "Look at the frontage from the street, then follow the public route inside to see the depth of the townhouse.", 'zh-Hant': "先從街上看主屋門面，再沿室內開放動線觀察町家的縱深。" },
    ],
    photo: { ja: "通行を妨げない場所から斜めに構え、主屋の外観と通りの関係を写します。", en: "From a spot clear of traffic, frame the frontage at an angle to show how the house sits on the street.", 'zh-Hant': "在不妨礙通行的位置斜拍主屋，呈現建築與街道的關係。" },
  },
  'cape-hado': {
    stewardship: { ja: "唐津市は岬の玄海海中展望塔の案内業務を発注しています。浜辺と塔は利用条件が異なります。", en: "Karatsu City commissions visitor services at the cape’s Genkai Undersea Observation Tower. Check access to the beach and tower separately.", 'zh-Hant': "唐津市委託岬角海中展望塔的導覽服務。海灘和展望塔的開放條件各自確認。" },
    source: 'https://www.city.karatsu.lg.jp/site/nyusatsu/39478.html',
    walk: [
      { ja: "波戸岬バス停から浜への案内に沿って歩きます。", en: "Follow the beach signs from the Cape Hado bus stop.", 'zh-Hant': "從波戶岬巴士站沿標示走向海灘。" },
      { ja: "浜を見てから、展望塔へ行く場合は営業を確認して公開通路へ。", en: "After the beach, check whether the tower is open before using its public approach.", 'zh-Hant': "看完海灘，若要參觀展望塔，先確認開放再走公共通道。" },
    ],
    photo: { ja: "砂浜の端から浜の弧と岬を一緒に収めます。", en: "Frame the sweep of the beach and the headland from dry sand.", 'zh-Hant': "站在乾燥沙地，把弧形海灘與岬角同框。" },
  },
  'nanatsugama': {
    stewardship: { ja: "七ツ釜は国の天然記念物です。唐津市は七ツ釜線の一部区間の通行止めを案内しており、陸からの見学前に確認が必要です。", en: "Nanatsugama is a national natural monument. Karatsu City lists a closure on part of the access road, so check land access before visiting.", 'zh-Hant': "七釜是日本國家天然紀念物。唐津市列有七釜線部分路段封閉，陸路到訪前先確認。" },
    source: 'https://www.city.karatsu.lg.jp/page/1382.html',
    walk: [
      { ja: "陸からの見学は、当日通れる入口を確認してから計画します。", en: "Plan an overland visit only after checking which approach is open that day.", 'zh-Hant': "先核對當日可走的入口，再安排行程。" },
      { ja: "開いている展望場所から洞口と柱状の岩を見比べます。海から見る場合は呼子発の船の運航を別に確認します。", en: "From an open lookout, compare the cave mouths with the rock columns. For the sea view, check sailings from Yobuko separately.", 'zh-Hant': "從開放展望處比較洞口與柱狀岩壁。想從海上看，另查呼子出發的船班。" },
    ],
    photo: { ja: "柵の内側から洞口を横に並べて撮影します。", en: "From behind the railing, frame several cave mouths across the image.", 'zh-Hant': "在護欄內拍攝，讓多個洞口沿畫面橫向排列。" },
  },
  'nijinomatsubara': {
    stewardship: { ja: "国有林の管理者は佐賀森林管理署です。佐賀県や唐津市、住民も保全に参加しています。海岸のクロマツは、潮風から田畑を守るために植えられたと伝わります。", en: "The Saga Forest Management Office manages this national forest, with Saga Prefecture, Karatsu City and residents involved in conservation. The coastal black pines were originally planted to protect fields from salt winds.", 'zh-Hant': "國有林由佐賀森林管理署管理，佐賀縣、唐津市與居民也參與保全。沿海黑松相傳原為保護農田免受海風鹽害而種植。" },
    source: 'https://www.city.karatsu.lg.jp/page/42113.html',
    walk: [
      { ja: "林内へは、現地で歩行者向けに案内されている入口から入ります。", en: "Enter the pine grove at a signed pedestrian access point.", 'zh-Hant': "從有行人指引的入口進入松林。" },
      { ja: "指定の歩道から、幹の傾きや海岸に沿う樹列を観察します。車道には立ち止まりません。", en: "Follow the marked path and look for leaning trunks and rows of trees along the coast. Keep clear of the carriageway.", 'zh-Hant': "沿指定步道觀察傾斜的樹幹與順海岸延伸的樹列，避免在車道停留。" },
    ],
    photo: { ja: "林内の歩道から手前の幹と奥の樹列を重ねると、松林の奥行きが出ます。", en: "From the footpath, put a nearby trunk in front of the receding rows to show the depth of the grove.", 'zh-Hant': "站在步道上，以近處樹幹為前景，讓後方松樹呈現林帶縱深。" },
  },
  'yobuko-bridge': {
    stewardship: { ja: "唐津市が呼子大橋線の補修規制を案内しています。斜張橋の車道と弁天島への遊歩橋は別の構造物です。", en: "Karatsu City publishes repair closures for the bridge road. The cable-stayed road bridge and the footbridge to Benten Island are separate structures.", 'zh-Hant': "唐津市公布呼子大橋線的施工管制。斜張車橋與往弁天島的步行橋是不同構造。" },
    source: 'https://www.city.karatsu.lg.jp/page/1382.html',
    walk: [
      { ja: "車で渡る場合は市の規制情報を確認し、見学は駐車場から始めます。", en: "Check the city’s road notices before driving across, and start sightseeing from a car park.", 'zh-Hant': "開車過橋前查市府道路公告，下車參觀由停車場出發。" },
      { ja: "公開通路からケーブルと主塔を見て、遊歩橋は入口の表示で通行可否を確かめます。", en: "Look at the cables and towers from a public path and check signs before using the footbridge.", 'zh-Hant': "從公共通道看斜拉索與橋塔，步行橋則先查入口標示。" },
    ],
    photo: { ja: "駐車場側の安全な場所から主塔とケーブルを斜めに写します。", en: "From a safe point near the car park, shoot the tower and cables at an angle.", 'zh-Hant': "從停車場旁的安全處斜拍橋塔與斜拉索。" },
  },
  'yobuko-market': {
    stewardship: { ja: "朝市通りでは出店者が魚介、干物や農産物を売ります。店舗ごとに品ぞろえが違うので、一巡してから選ぶと比較できます。", en: "Vendors along the morning-market street sell seafood, dried fish and produce. Walk the lane once to compare what each stall has.", 'zh-Hant': "早市街的攤販售賣海產、魚乾與農產品。可先走一圈，比較各攤當天的品項。" },
    source: 'https://www.karatsu-kankou.jp/tw/sp/products/detail/52/Products',
    walk: [
      { ja: "呼子のバス降車後、朝市通りの入口へ向かいます。", en: "From the Yobuko bus stop, head to the entrance of Morning Market Street.", 'zh-Hant': "抵達呼子巴士站後走向早市街入口。" },
      { ja: "先に通りを歩いて品を見比べ、買い物は来た道を戻りながら。", en: "Walk the lane to compare stalls, then make your purchases on the way back.", 'zh-Hant': "先走過早市街比較攤位，再沿原路回來選購。" },
    ],
    photo: { ja: "通りの端から軒と品物を撮り、売り手や商品を近くで撮る前には声をかけます。", en: "Frame awnings and displays from the side of the lane and ask before taking close-ups of a stall or its vendor.", 'zh-Hant': "從街邊拍棚架和商品，近拍攤位或攤販前先詢問。" },
  },
};

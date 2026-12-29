export const mapLabels = {
  "title": [
    "唐津観光マップ｜城下町・呼子・見帰りの滝を巡る5ルート",
    "Karatsu travel map: 5 routes from castle town to falls",
    "唐津旅遊地圖｜城下町、呼子與見歸里之瀧的五條路線"
  ],
  "intro": [
    "初めての唐津なら、駅から歩ける城下町、朝に訪ねたい呼子、車で回りやすい相知を別々に考えると予定が立てやすくなります。半日なら一つ、2日あるなら市街地と郊外を一つずつ。移動時間は通常時の目安です。",
    "Karatsu is easier to plan in clusters: the walkable castle town, Yobuko for an early start, and Ōchi for a day with a car. Pick one route for a half day. With two days, pair central Karatsu with one outlying area. Travel times are estimates.",
    "把唐津分區規劃最省力：從車站步行逛城下町，早上到呼子，有車再往相知。半天選一條，兩天可搭配市區和一條郊區路線。接駁時間為平日規劃用的估算。"
  ],
  "description": [
    "唐津の観光を5ルートから選ぼう。城下町、虹の松原、呼子、子連れの見学先、見帰りの滝の回り方と移動時間を紹介。",
    "Pick one of five Karatsu routes for your trip. Compare travel times and stops for the castle town, pine grove, Yobuko and Mikaeri Falls.",
    "從五條唐津路線選出適合的一條，比較城下町、虹之松原、呼子、親子景點與見歸里之瀧的交通及遊玩時間。"
  ],
  "crumb": [
    "唐津観光マップ",
    "Karatsu travel map",
    "唐津旅遊地圖"
  ],
  "diagram": [
    "唐津の位置関係",
    "How the areas fit together",
    "唐津各區的相對位置"
  ],
  "caption": [
    "北が上の概略図です。色付き線は各エリア内の回り方を示し、道路や距離は表していません。立ち寄り順・交通手段は各ルートをご覧ください。",
    "North is up. The coloured lines show the order within each area. Use the route cards for stops and connections. The diagram is not to scale and does not show roads.",
    "上方為北。彩線示意各區遊覽順序，並非道路或比例尺；請以各路線卡的停靠順序與接駁說明規劃。"
  ],
  "choices": [
    "5つのルートを選ぶ",
    "Choose a route",
    "選擇遊覽路線"
  ],
  "visit": [
    "旅の準備",
    "Before you go",
    "出發前準備"
  ],
  "tips": [
    "JRとバスは復路の時刻から確認を。レンタカーやタクシーは、鏡山や相知へ行く日だけ手配すると動きやすくなります。朝市の小さな店用に現金も用意し、郊外では地図と帰りの時刻を端末に保存しておきましょう。大雨後は公式情報と現地の通行表示を確認してください。",
    "Check return trains and buses first. A rental car or pre-arranged taxi is most useful on the Mount Kagami or Ōchi day. Carry some cash for market stalls and save the rural map and return schedule offline. After heavy rain, check local notices and obey barriers.",
    "先查回程鐵路與巴士，再決定去程。租車或預約計程車可集中在鏡山或相知那天；朝市攤位備些現金，並先下載鄉郊地圖及回程班次。大雨後留意官方與現場通行告示。"
  ],
  "localWalk": [
    "滝に着いてからの散策マップ",
    "Waterfall trail map",
    "抵達瀑布後的散步地圖"
  ],
  "access": [
    "見帰りの滝のアクセスと駐車場",
    "Waterfall access and parking",
    "見歸里之瀧交通與停車"
  ],
  "weather": [
    "公式の天気予報",
    "Official weather forecast",
    "官方天氣預報"
  ],
  "faq": [
    "ルート選びのよくある質問",
    "Questions about choosing a route",
    "行程選擇常見問題"
  ],
  "official": [
    "公式の案内",
    "Official visitor information",
    "官方遊覽資訊"
  ],
  "time": [
    "滞在の目安",
    "Time at each stop",
    "建議停留"
  ],
  "areas": [
    [
      "呼子・加部島",
      "Yobuko / Kabe Island",
      "呼子・加部島"
    ],
    [
      "唐津駅・城下町",
      "Karatsu Station / castle town",
      "唐津車站・城下町"
    ],
    [
      "虹の松原・鏡山",
      "Pine grove / Mount Kagami",
      "虹之松原・鏡山"
    ],
    [
      "相知",
      "Ōchi",
      "相知"
    ],
    [
      "唐津湾",
      "Karatsu Bay",
      "唐津灣"
    ]
  ],
  "north": [
    "北",
    "N",
    "北"
  ]
} as const;

export const mapRoutes = [
  {
    "id": "heritage",
    "color": "#8c4d2d",
    "title": [
      "城下町の人文ルート",
      "Castle-town heritage",
      "城下町人文線"
    ],
    "plan": [
      "徒歩で約3〜4時間。JR唐津駅から旧唐津銀行、唐津神社、旧高取邸へ。見学後は海側から駅へ戻ります。",
      "Allow 3–4 hours on foot. From JR Karatsu Station, walk to the former bank, the shrine and the former Takatori residence, then return to the station from the waterfront.",
      "步行約 3–4 小時。由 JR 唐津站走訪舊唐津銀行、唐津神社與舊高取邸，參觀後從靠海的一側步行回站。"
    ],
    "advice": [
      "建物の中を見たい方は、まず旧高取邸の休館日・最終入館を確認。休館日は銀行と神社を軸にし、城下町の散歩を長めに取れます。",
      "If interiors matter, check the Takatori residence’s closing days and last admission first. If it is closed, spend longer at the bank and shrine and in the surrounding streets.",
      "想看室內建築，先查舊高取邸休館日與末次入場。遇到休館，可把時間留給銀行、神社及周邊老街。"
    ],
    "stops": [
      [
        "old-karatsu-bank",
        "https://www.karatsu-bank.jp/profile.html",
        [
          "旧唐津銀行",
          "Former Karatsu Bank",
          "舊唐津銀行"
        ],
        [
          "25〜40分",
          "25–40 min",
          "25–40 分鐘"
        ],
        [
          "JR唐津駅から徒歩約6〜10分。午前に煉瓦の外観と館内を見学。通常の入館は無料です。",
          "Walk about 6–10 min from JR Karatsu Station. Start in the morning with the brick facade and interior. Regular admission is free.",
          "從 JR 唐津站步行約 6–10 分鐘。上午先看紅磚外觀及室內展覽；一般入館免費。"
        ]
      ],
      [
        "karatsu-shrine",
        "https://www.city.karatsu.lg.jp/page/4819.html",
        [
          "唐津神社",
          "Karatsu Shrine",
          "唐津神社"
        ],
        [
          "20〜30分",
          "20–30 min",
          "20–30 分鐘"
        ],
        [
          "銀行から徒歩約5〜8分。午前の境内散策は無料。祭事の際は参拝の動線や掲示に従ってください。",
          "Walk about 5–8 min from the bank. Visit the free shrine grounds in the morning. Follow signs and leave space for worshippers during ceremonies.",
          "由銀行步行約 5–8 分鐘。上午可免費走訪神社境內；有祭典時依告示通行並讓出參拜動線。"
        ]
      ],
      [
        "takatori-residence",
        "https://www.karatsu-bunka.or.jp/facilities/kyutakatoritei/",
        [
          "旧高取邸",
          "Former Takatori Residence",
          "舊高取邸"
        ],
        [
          "45〜60分",
          "45–60 min",
          "45–60 分鐘"
        ],
        [
          "神社から徒歩約8〜12分。午後の早い時間に座敷や能舞台へ。入館は有料。帰りの駅まで徒歩約20分を見込みます。",
          "Walk about 8–12 min from the shrine. Visit early in the afternoon for the rooms and Noh stage. Paid admission. Allow about 20 min to walk back to the station.",
          "從神社步行約 8–12 分鐘。宜安排午後較早時段，留時間看座敷與能舞台。入館收費；回車站預留約 20 分鐘步程。"
        ]
      ]
    ]
  },
  {
    "id": "ecology",
    "color": "#2f6744",
    "title": [
      "松原と鏡山の自然ルート",
      "Pine grove and Mount Kagami",
      "松林與鏡山生態線"
    ],
    "plan": [
      "車で約3〜4時間。唐津湾の虹の松原から山麓の鏡神社へ寄り、鏡山の展望台へ。唐津市街へ戻る時間も含みます。",
      "Allow 3–4 hours by car, including the return to central Karatsu. Start in the coastal pine grove, stop at Kagami Shrine at the foot of the hill and finish at the summit lookout.",
      "開車約 3–4 小時，含返回唐津市區。從海岸松林出發，經山腳鏡神社，再上鏡山展望台。"
    ],
    "advice": [
      "松原だけならJR虹ノ松原駅からの散策も候補。展望台までの山道は別の行程として考え、車がなければタクシーの帰りも先に手配を。低い雲の日は松原を長めに。",
      "For the grove alone, consider starting at JR Niji-no-Matsubara Station. Treat the summit road as a separate leg and arrange a return taxi in advance if needed. With low clouds, give the grove more time.",
      "只逛松林可從 JR 虹之松原站開始。上山是另一段行程，無車時先安排回程計程車。低雲遮蔽展望時，可把時間留給松林。"
    ],
    "stops": [
      [
        "nijinomatsubara",
        "https://www.karatsu-kankou.jp/spots/detail/1/",
        [
          "虹の松原",
          "Niji-no-Matsubara pine grove",
          "虹之松原"
        ],
        [
          "35〜55分",
          "35–55 min",
          "35–55 分鐘"
        ],
        [
          "唐津駅周辺から車で約15〜20分。午前に無料の駐車場から松林の散策路へ。車道を横切る箇所では車に注意。",
          "Drive about 15–20 min from central Karatsu. In the morning, start from the free parking area and follow paths through the pines. Watch for traffic at road crossings.",
          "從唐津站一帶開車約 15–20 分鐘。上午由免費停車區進入松林步道，穿越車道時注意來車。"
        ]
      ],
      [
        "kagami-shrine",
        "https://kagami.or.jp/access/",
        [
          "鏡神社",
          "Kagami Shrine",
          "鏡神社"
        ],
        [
          "20〜30分",
          "20–30 min",
          "20–30 分鐘"
        ],
        [
          "松原から車で約5〜15分。昼前後に山麓の境内へ。通常の参拝は無料で、祈願の受付は神社に確認を。",
          "Drive about 5–15 min from the grove. Visit the shrine grounds near midday. General access is free. Check with the shrine for a formal prayer service.",
          "從松林開車約 5–15 分鐘。近中午到山腳神社，一般參拜免費；祈願儀式另向神社查詢。"
        ]
      ],
      [
        "mount-kagami",
        "https://www.city.karatsu.lg.jp/page/4798.html",
        [
          "鏡山展望台",
          "Mount Kagami lookout",
          "鏡山展望台"
        ],
        [
          "35〜50分",
          "35–50 min",
          "35–50 分鐘"
        ],
        [
          "神社から曲がりくねった山道を車で約15〜25分。見通しの良い日中に無料の展望台へ。市街までは車で約25〜35分。",
          "Drive about 15–25 min from the shrine via the winding hill road. Visit the free lookout in daylight when visibility is good. Allow about 25–35 min back to town.",
          "由神社沿多彎山路開車約 15–25 分鐘。選能見度佳的白天到免費展望台，開車回市區約 25–35 分鐘。"
        ]
      ]
    ]
  },
  {
    "id": "coast",
    "color": "#1c627c",
    "title": [
      "呼子の港と島の海辺ルート",
      "Yobuko harbour and island coast",
      "呼子港與島嶼濱海線"
    ],
    "plan": [
      "車で約4〜5時間。唐津市街から朝市へ向かい、呼子大橋を渡って加部島へ。昼食と唐津までの帰りを含む半日プランです。",
      "Allow 4–5 hours by car, including lunch and the return to Karatsu. Start at Yobuko Morning Market, cross Yobuko Bridge and finish on Kabe Island.",
      "開車約 4–5 小時，含午餐及回程。從唐津市區先往呼子朝市，越過呼子大橋，最後到加部島。"
    ],
    "advice": [
      "車なしなら大手口バスセンターから呼子へ。橋と公園まで足を延ばす日はタクシーを事前に確認。風が強い日は橋の上での滞在を短くし、港で昼食を取って戻れます。",
      "Without a car, take the bus from Ōteguchi Bus Center to Yobuko. Arrange a taxi first if you want to reach the bridge and park. On windy days, shorten the bridge stop and have lunch at the harbour before returning.",
      "無車可從大手口巴士中心搭車到呼子，想到大橋和公園則先安排計程車。強風日縮短橋上停留，在港邊午餐後折返也成行。"
    ],
    "stops": [
      [
        "yobuko-market",
        "https://www.asobo-saga.jp/spots/detail/358d07ba-acf4-4be5-9573-9f73abc8dba1",
        [
          "呼子朝市",
          "Yobuko Morning Market",
          "呼子朝市"
        ],
        [
          "45〜70分",
          "45–70 min",
          "45–70 分鐘"
        ],
        [
          "唐津市街から車で約30〜45分。売り場が並ぶ午前の早い時間がおすすめ。入場無料、買い物は別。",
          "Drive about 30–45 min from central Karatsu. Go early in the morning while stalls are setting out their catch. Free to browse, with food and purchases paid separately.",
          "從唐津市區開車約 30–45 分鐘。建議趁早到攤販聚集的朝市街；逛市集免費，餐食或採買另付。"
        ]
      ],
      [
        "yobuko-bridge",
        "https://www.karatsu-kankou.jp/spots/detail/54",
        [
          "呼子大橋",
          "Yobuko Bridge",
          "呼子大橋"
        ],
        [
          "20〜30分",
          "20–30 min",
          "20–30 分鐘"
        ],
        [
          "朝市から橋の駐車場まで車で約5〜10分。午前後半に橋のたもとから湾を眺めます。通行無料。撮影のために車道で止まらないでください。",
          "Drive about 5–10 min from the market to the bridge parking area. In late morning, look back over the bay from the bridge approach. Crossing is free. Use a designated parking area for photo stops.",
          "由朝市開車約 5–10 分鐘到橋頭停車區。上午稍晚從橋邊看港灣，過橋免費；拍照請先停進指定停車區。"
        ]
      ],
      [
        "kaze-park",
        "https://www.karatsu-kankou.jp/spots/detail/399/",
        [
          "風の見える丘公園",
          "Kaze no Mieru Oka Park",
          "風之見丘公園"
        ],
        [
          "30〜45分",
          "30–45 min",
          "30–45 分鐘"
        ],
        [
          "橋から車で約5〜10分。昼前後に加部島の丘から玄界灘を見渡せます。園地の散策は無料。唐津市街へは約35〜50分の運転を見込みます。",
          "Drive about 5–10 min from the bridge. Look over the Genkai Sea from Kabe Island near midday. The grounds are free to visit. Allow about 35–50 min to drive back to central Karatsu.",
          "從大橋開車約 5–10 分鐘。近午可從加部島山丘眺望玄界灘。公園戶外免費，開回唐津市區約 35–50 分鐘。"
        ]
      ]
    ]
  },
  {
    "id": "family",
    "color": "#784887",
    "title": [
      "子どもと楽しむ唐津ルート",
      "Karatsu with children",
      "唐津親子線"
    ],
    "plan": [
      "徒歩中心で約3〜4時間。菜畑の復元住居、駅横の曳山、唐津城の順。駅から菜畑へは徒歩約15分。帰りは城から駅まで徒歩約20〜25分です。",
      "Allow 3–4 hours mostly on foot. Walk about 15 min from JR Karatsu Station to Nabatake, then see the festival floats by the station and finish at Karatsu Castle. Allow around 20–25 min back from the castle.",
      "以步行為主，約 3–4 小時。由 JR 唐津站步行約 15 分鐘到菜畑遺跡，再回站旁看曳山，最後走到唐津城。從城返回車站約 20–25 分鐘。"
    ],
    "advice": [
      "ベビーカーなら城の階段に入る前に、エレベーターの運行と広場の動線を公式案内で確認。雨の日は末盧館と曳山展示場を主役にして、城は天候が回復してから。",
      "With a stroller, check the castle lift’s operating status and grounds access before tackling the hill. On wet days build the outing around Matsurokan and the float hall and save the castle for clearer weather.",
      "帶嬰兒車先查唐津城電梯運行及廣場動線。雨天可把末盧館與曳山展示場當主行程，等天氣轉好再上城。"
    ],
    "stops": [
      [
        "nabatake",
        "https://www.city.karatsu.lg.jp/page/1223.html",
        [
          "菜畑遺跡・末盧館",
          "Nabatake Site and Matsurokan",
          "菜畑遺跡與末盧館"
        ],
        [
          "35〜50分",
          "35–50 min",
          "35–50 分鐘"
        ],
        [
          "午前のうちに復元した竪穴住居や水田を見学。屋外広場と資料館の入館区分・休館日は市の案内で確認。",
          "See the reconstructed pit dwellings and rice paddies in the morning. Check the city page for separate park and museum access, admission and closing days.",
          "上午看復原的穴居與稻田。戶外廣場和資料館的開放、休館及收費，以市府公告為準。"
        ]
      ],
      [
        "hikiyama-hall",
        "https://www.city.karatsu.lg.jp/shiminkaikan02/tenji.html",
        [
          "曳山展示場（アルピノ）",
          "Hikiyama Float Hall at Arpino",
          "曳山展示場（Arpino）"
        ],
        [
          "30〜45分",
          "30–45 min",
          "30–45 分鐘"
        ],
        [
          "菜畑から駅横のアルピノまで徒歩約15〜20分。昼前に祭りの曳山を見学。入館は有料区分があり、祭事時の展示は公式ページを確認。",
          "Walk about 15–20 min from Nabatake to Arpino by the station. See the festival floats before lunch. Check admission categories and any festival-period changes on the official page.",
          "由菜畑步行約 15–20 分鐘到車站旁的 Arpino，午餐前看祭典曳山。館內有收費類別；祭典期間展示安排請查官方。"
        ]
      ],
      [
        "karatsu-castle",
        "https://www.city.karatsu.lg.jp/page/4578.html",
        [
          "唐津城",
          "Karatsu Castle",
          "唐津城"
        ],
        [
          "45〜60分",
          "45–60 min",
          "45–60 分鐘"
        ],
        [
          "展示場から徒歩約20〜25分。午後の早い時間に舞鶴公園で休憩し、天守は家族の体力に合わせて。天守とエレベーターの料金は事前に確認を。",
          "Walk about 20–25 min from the hall. Take a break in Maizuru Park in the early afternoon and add the keep if everyone still has energy. Check the separate keep and lift fees beforehand.",
          "從曳山展館步行約 20–25 分鐘。下午較早在舞鶴公園休息，再依孩子體力決定是否登天守。先確認天守及電梯各自的收費。"
        ]
      ]
    ]
  },
  {
    "id": "rural",
    "color": "#815c18",
    "title": [
      "相知の滝と棚田を巡る里山ルート",
      "Ōchi waterfall and terraced countryside",
      "相知瀑布與梯田鄉野線"
    ],
    "plan": [
      "車で約4〜5時間。唐津駅周辺から鵜殿石仏群、見帰りの滝、蕨野の棚田の順で相知を回り、市街地へ戻ります。",
      "Allow 4–5 hours by car from central Karatsu and back, with stops at the Udono carvings, Mikaeri Falls and the Warabino terraces in Ōchi.",
      "從唐津市區出發並折返，開車約 4–5 小時，依序走訪相知的鵜殿石佛群、見歸里之瀧與蕨野梯田。"
    ],
    "advice": [
      "JR相知駅を利用する場合は、駅から滝までの往復タクシーを先に相談し、残り二か所は余裕がある日に。棚田では農作業車を優先し、畦や石積みに入らないでください。",
      "If arriving at JR Ōchi Station, arrange a taxi to the falls and back first, then leave the other two stops for a day with more time. At the terraces, give way to farm vehicles and stay off field edges and walls.",
      "搭 JR 到相知站者，先安排往返瀑布的計程車，另外兩站留給有餘裕的日子。梯田路窄，請禮讓農車，別踏入田埂或攀爬石牆。"
    ],
    "stops": [
      [
        "udono-sekibutsu",
        "https://www.karatsu-kankou.jp/spots/detail/207",
        [
          "鵜殿石仏群",
          "Udono Stone Buddhas",
          "鵜殿石佛群"
        ],
        [
          "25〜40分",
          "25–40 min",
          "25–40 分鐘"
        ],
        [
          "唐津中心部から車で約25〜35分。午前に無料の公開範囲から岩壁を見学。足元がぬれた日は平らな場所で引き返します。",
          "Drive about 25–35 min from central Karatsu. In the morning, look at the carvings from the free public area. After rain, turn back if the ground becomes slippery.",
          "由唐津市區開車約 25–35 分鐘。上午從免費開放區看岩壁雕刻，雨後地面濕滑就提前折返。"
        ]
      ],
      [
        "",
        "https://www.asobo-saga.jp/spots/detail/24a65cb2-10f4-462d-abd0-1775b2b7c902",
        [
          "見帰りの滝",
          "Mikaeri No Taki Falls",
          "見歸里之瀧"
        ],
        [
          "45〜75分",
          "45–75 min",
          "45–75 分鐘"
        ],
        [
          "石仏群から車で約10〜20分。昼前の明るい時間に無料の観瀑へ。花の時期や荒天後は駐車場所と通行情報を当日確認。",
          "Drive about 10–20 min from the carvings. Visit in bright late-morning light. Waterfall viewing is free. During flower season or after storms, check parking and access notices on the day.",
          "從石佛群開車約 10–20 分鐘。宜在中午前光線充足時前往，觀瀑免費；花季或大雨後當天再查停車與步道通行。"
        ]
      ],
      [
        "warabino",
        "https://www.asobo-saga.jp/spots/detail/04aed5a4-c632-4b26-b4b7-1fd9868086c4",
        [
          "蕨野の棚田",
          "Warabino Rice Terraces",
          "蕨野梯田"
        ],
        [
          "25〜45分",
          "25–45 min",
          "25–45 分鐘"
        ],
        [
          "滝から車で約25〜35分。午後の明るいうちに指定の展望場所へ。通常の展望に入場券は不要。唐津市街への帰りは約35〜50分。",
          "Drive about 25–35 min from the falls. Use the designated viewpoint while there is afternoon daylight. No ticket is needed for ordinary viewing. Allow about 35–50 min back to central Karatsu.",
          "由瀑布開車約 25–35 分鐘。午後仍有日光時抵達指定觀景處，一般觀景無需購票。開回唐津市區約 35–50 分鐘。"
        ]
      ]
    ]
  }
] as const;

export const mapFaqs = [
  [
    [
      "車なしで半日だけならどのルート？",
      "Which half-day route works without a car?",
      "無車只有半天，應選哪一條？"
    ],
    [
      "JR唐津駅から人文ルートが最も組みやすいです。小さな子ども連れなら末盧館と曳山展示場を先に選び、唐津城は余裕があるときに。",
      "The castle-town heritage loop is the easiest from JR Karatsu Station. With younger children, start with Matsurokan and the float hall and add the castle if time and energy permit.",
      "由 JR 唐津站走人文線最方便。帶幼童可以先選末盧館及曳山展示場，有體力和時間再到唐津城。"
    ]
  ],
  [
    [
      "呼子の朝市と見帰りの滝は同じ半日で行けますか？",
      "Can I fit Yobuko Morning Market and Mikaeri Falls into the same half day?",
      "呼子朝市與見歸里之瀧能排在同一個半天嗎？"
    ],
    [
      "呼子は市街地の北西側、滝は南の相知にあります。半日ずつ分けると朝市の時間を守りやすく、相知の狭い道や駐車待ちにも余裕ができます。",
      "Yobuko is northwest of central Karatsu and the falls are inland to the south. Give each its own half day to make the morning market and leave a buffer for rural roads and parking.",
      "呼子在市區西北，瀑布在南面的相知內陸。各留半天比較容易趕上朝市，也有餘裕處理鄉間道路和等車位。"
    ]
  ],
  [
    [
      "ベビーカーで無理なく回るには？",
      "What works best with a stroller?",
      "帶嬰兒車時怎麼安排？"
    ],
    [
      "駅横の曳山展示場を軸に、短い市街地の立ち寄りを足してください。城はエレベーターの運行を確認し、滝の階段やぬれた峡谷は別の機会に。",
      "Base the visit around the float hall by the station and add a short stop in town. Check the castle lift before going uphill, and save the waterfall steps and wet gorge for another visit.",
      "以車站旁的曳山展示場為主，再加一個市區短停。上城前先確認電梯，把瀑布石階與濕滑溪谷留待下次。"
    ]
  ],
  [
    [
      "あじさいを目当てに行く日は何を確認しますか？",
      "What should I check before a hydrangea trip?",
      "為繡球花出發前，要先查什麼？"
    ],
    [
      "例年は初夏が目安です。観光協会の開花・催事情報と、当日の駐車場・遊歩道の案内を確認してから相知へ。大雨後は無理に渓谷へ入らず市街地の屋内見学へ切り替えられます。",
      "Early summer is the usual window. Check the tourism association’s bloom and event notices plus that day’s parking and trail information before going to Ōchi. After heavy rain, switch to indoor sights in town if access is restricted.",
      "往年約在初夏。前往相知前先看觀光協會的花況與活動，以及當天的停車與步道公告。大雨後若通行受限，可改排市區室內景點。"
    ]
  ]
] as const;

/* ============================================================
 * 2026–2027 首爾四天三夜跨年旅遊手冊 — 完整資料模組
 * 資料來源：Google Doc《2026-2027 首爾四天三夜跨年完整行程表》
 * 注意：未確認實付金額的項目皆設為 0（待填實付），絕不編造個人花費
 * ============================================================ */

window.TRAVEL_DATA = {
  TRIP_META: {
    title: "首爾跨年旅遊手冊",
    subtitle: "2026–2027 明洞聖誕燈飾、古宮晨遊、聖水漢南慢逛＆樂天跨年煙火",
    destination: "韓國・首爾（Seoul, South Korea）",
    startDate: "2026-12-31",
    endDate: "2027-01-03",
    dateRangeLabel: "2026/12/31（四）～ 2027/01/03（日）",
    departureISO: "2026-12-31T11:05:00+08:00",
    returnISO: "2027-01-03T15:55:00+08:00",
    days: 4,
    nights: 3,
    adults: 2,
    children: 0,
    defaultTravelers: ["Haowen", "Weiwen"],
    sourceDocUrl: "https://docs.google.com/document/d/1YufqsFzvQHCJnwpeviSJIGdxeSaVJGqXjLmt7rAfl4A/edit",
    coverImage: "assets/cover-seoul.jpg",
    defaultRates: {
      TWD: 1,
      KRW: 0.0222,
      USD: 32.5,
      JPY: 0.215
    },
    flights: {
      outbound: {
        direction: "去程 OUTBOUND",
        date: "2026/12/31（四）",
        airline: "大韓航空",
        code: "KE2022",
        noteCode: "原韓亞 OZ712，合併後更名，時間航廈不變",
        fromAirport: "桃園國際機場 T1",
        fromCode: "TPE",
        fromTime: "11:05",
        toAirport: "仁川國際機場 T2",
        toCode: "ICN",
        toTime: "14:40",
        duration: "2h 35m",
        reminder: "票面顯示仁川機場 T2，起飛前 24 小時線上報到請再次確認航廈。",
        links: [
          { label: "仁川 T2 Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ7TZN-XaQezUR0UAqfjDR5eU", type: "gmap" },
          { label: "Naver Map", url: "https://map.naver.com/p/search/인천국제공항%20제2여객터미널", type: "nmap" }
        ]
      },
      inbound: {
        direction: "回程 INBOUND",
        date: "2027/01/03（日）",
        airline: "大韓航空",
        code: "KE2027",
        noteCode: "原韓亞 OZ713",
        fromAirport: "仁川國際機場 T2",
        fromCode: "ICN",
        fromTime: "13:50",
        toAirport: "桃園國際機場 T1",
        toCode: "TPE",
        toTime: "15:55",
        duration: "3h 05m",
        reminder: "最晚 11:30 抵達仁川 T2；託運退稅品務必先過退稅機／海關確認再交寄行李（退稅額逾 7.5 萬或單件逾 100 萬韓元必查驗）。",
        links: [
          { label: "AREX 官網訂票", url: "https://www.airportrailroad.com/ticket/rsv", type: "ticket" },
          { label: "仁川 T2 Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ7TZN-XaQezUR0UAqfjDR5eU", type: "gmap" }
        ]
      }
    },
    hotels: [
      {
        id: "hotel-unit-m",
        name: "Unit M Hostel Myeongdong",
        subtitle: "首爾明洞｜3 晚續住同一間旅宿（已確認）",
        status: "已確認",
        stayDates: "2026/12/31（四）～ 2027/01/03（日）· 共 3 晚",
        address: "Unit M Hostel, 12 Myeongdong 3-gil, Jung-gu, Seoul",
        addressFloor: "4F–5F, 12 Myeongdong 3-gil, Jung-gu, Seoul, South Korea",
        checkIn: "15:00 – 24:00（行程預計 12/31 17:15 抵達入住）",
        checkOut: "11:00 前（行程預計 01/03 08:30 退房）",
        notes: [
          "紙本入境卡請直接抄寫此英文地址（Unit M Hostel, 12 Myeongdong 3-gil, Jung-gu, Seoul）。",
          "跨年夜明洞樂天 Young Plaza 周邊有大規模人車管制，出發前先於 Naver Map 記好回旅宿替代巷弄路線。",
          "本次行程 3 晚皆續住同一間旅宿；若有臨時加訂第二間飯店，可點右上角「＋ 新增住宿」紀錄。"
        ],
        links: [
          { label: "旅宿 Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJl5nBywGjfDURso6FxTdIcfY", type: "gmap" },
          { label: "旅宿 Naver Map", url: "https://map.naver.com/p/search/서울%20중구%20명동3길%2012", type: "nmap" },
          { label: "首爾站往旅宿路線", url: "https://www.google.com/maps/dir/Seoul+Station,+405+%ED%95%9C%EA%B0%95%EB%8C%80%EB%A1%9C,+%EC%9A%A9%EC%82%B0%EA%B5%AC+%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C,+South+Korea/Unit+M+Hostel+Myeongdong,+4%EC%B8%B5+5%EC%B8%B5,+%EB%AA%85%EB%8F%99%EB%B9%8C%EB%94%A9,+12+%EB%AA%85%EB%8F%993%EA%B8%B8,+%EC%A4%91%EA%B5%AC+%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C,+South+Korea/data=!4m18!4m17!1m5!1m1!19sChIJlU6-zWiifDURBCDQ_VkAI7s!2m2!1d126.9708338!2d37.5540455!1m5!1m1!19sChIJl5nBywGjfDURso6FxTdIcfY!2m2!1d126.98362069999999!2d37.564242899999996!2m3!6e0!7e2!8j1798735200!3e3?entry=gemini&utm_source=gemini&utm_campaign=gem-default", type: "route" }
        ]
      }
    ],
    arexTicket: {
      trainNo: "A1036",
      date: "2026/12/31（四）",
      route: "仁川機場第二航廈（ICN T2）→ 首爾站（Seoul Station）",
      departTime: "15:45",
      arriveTime: "16:36",
      duration: "51 分鐘",
      car: "1 號車廂",
      seats: ["3C", "3D"],
      passengers: "成人 2 名（相鄰座位）",
      bookingNo: null,
      encryptedBundle: "assets/arex-tickets.enc.json",
      tip: "一人掃一張 QR 進站；務必於出發前 3 分鐘（15:42 前）抵達月台。若入境延誤趕不上，發車前可改簽下班車。車票 QR 請勿公開分享。",
      officialFareNote: "AREX 直達車官方成人單程票價 KRW 13,000／人（2 人 KRW 26,000）",
      links: [
        { label: "AREX 官網訂票／改簽", url: "https://www.airportrailroad.com/ticket/rsv", type: "ticket" }
      ]
    },
    arrivalCard: {
      image: "assets/arrival-card-guide.jpg",
      title: "韓國紙本入境卡專屬填寫對照圖",
      caption: "韓國紙本入境卡填寫對照圖（個資欄請依護照親填；離境航班建議填大韓新班號 KE2027）",
      addressCopy: "UNIT M HOSTEL MYEONGDONG, 12 MYEONGDONG 3-GIL, 4-5FL, JUNG-GU, SEOUL 04534",
      phoneCopy: "010-3433-0625",
      departureDate: "2027/01/03",
      departureFlight: "KE2027",
      flightNote: "小提醒：圖中離境航班 OZ713 為韓亞合併前舊班號，機上填寫請改填大韓新班號 KE2027（另地址樓層為 4-5FL）。"
    },
    airportGuide: {
      returnOptions: [
        {
          mode: "機場巴士 6015",
          price: "官方成人 KRW 17,000／人",
          detail: "明洞周邊上車直達仁川機場 T2，免搬行李上下樓梯；預留約 90 分鐘車程，建議 10:00 前出發。"
        },
        {
          mode: "AREX 直達車",
          price: "官方成人 KRW 13,000／人",
          detail: "由明洞轉首爾站搭乘，車程 51 分鐘不塞車；如需訂票可上 AREX 官網預約。"
        }
      ],
      apps: [
        { name: "Naver Map", desc: "韓國必備導航，將所有景點餐廳加星號" },
        { name: "CatchTable", desc: "國際版線上候位／搶訂位（金豬食堂、Artist Bakery、陵洞水芹菜、肉統領）" },
        { name: "Papago", desc: "韓文菜單／招牌即時拍照翻譯" },
        { name: "Uber / Kakao T", desc: "聖水洞→漢南洞、藥水→光化門叫車省轉乘" }
      ]
    },
    urgentAlerts: [
      {
        title: "入境改填紙本入境卡",
        text: "韓國 e-Arrival Card 系統維護至 1/6，涵蓋 12/31 抵達日！請隨身帶筆並依下方對照圖填寫。",
        tone: "warn",
        zoomImage: "assets/arrival-card-guide.jpg",
        zoomLabel: "📝 點我看入境卡對照圖 🔍",
        zoomCaption: "韓國紙本入境卡填寫對照圖（個資欄請依護照親填；離境航班建議填新班號 KE2027）"
      },
      {
        title: "12/28（一）16:00 搶金豬食堂",
        text: "透過 CatchTable 試搶 1/2 17:30–18:00；若未搶到，照原計畫 1/2 17:00 現場抽號。",
        tone: "info",
        link: { label: "CatchTable", url: "https://www.catchtable.net/shop/Goldpig" }
      },
      {
        title: "12/29 前刷蠶室退票",
        text: "蠶室樂天塔聖誕市集 Klook 免費票已滿，偶爾刷釋票；未搶到則 1/1 15:30 現場排隊。",
        tone: "info",
        link: { label: "Klook 連結", url: "https://www.klook.com/zh-TW/activity/240028-2026-lotte-town-christmas-market-general-admission-ticket/" }
      },
      {
        title: "極寒＆元旦休店提醒",
        text: "跨年夜近 -10°C 且明洞有大規模人車管制；1/1 韓國各大百貨（現代、樂天、新世界）依慣例元旦休店，COEX 商場照常開放。",
        tone: "cold"
      }
    ],
    footnote: "附註：浪漫漢江聖誕市集（12/24–12/27）已結束；The Hyundai Seoul H Village、樂天世界城堡燈光秀與狎鷗亭現代百貨僅展至 12/31；1/1 韓國各大百貨依慣例元旦休店，故相關行程已調整或移除。"
  },

  ITINERARY_DAYS: [
    {
      id: "day1",
      dayLabel: "Day 1",
      date: "12/31",
      fullDate: "2026/12/31",
      weekday: "四",
      title: "明洞聖誕燈飾、韓牛與樂天跨年煙火",
      summary: "仁川 T2 → AREX 直達車 → 明洞旅宿 → Noon Square 領購物季優惠券 → 樂天＆新世界聖誕巡禮 → 韓食王妃家 → 樂天 Young Plaza 跨年",
      weatherTip: "跨年夜近 -10°C 且明洞有大規模人車管制，先備齊防寒裝備並記好回旅宿替代路線。",
      hotelName: "Unit M Hostel Myeongdong",
      coverImage: "assets/day1-myeongdong.jpg",
      stops: [
        {
          id: "d1-s1",
          time: "14:40",
          duration: "約 65 分鐘",
          transportMode: "flight",
          transportLabel: "大韓 KE2022",
          transportDetail: "大韓 KE2022 降落，入境提領行李後前往 T2 交通中心 B1 搭 AREX 直達車",
          title: "仁川國際機場第二航廈（ICN T2）",
          badge: "航班降落",
          category: "transport",
          notes: [
            "落地距發車僅 65 分，下機請加快腳步",
            "抵達填紙本入境卡，先抄住宿英文地址",
            "趕時間可到首爾站再買／儲值交通卡"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ7TZN-XaQezUR0UAqfjDR5eU", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/인천국제공항%20제2여객터미널", type: "nmap" },
            { label: "AREX 訂票", url: "https://www.airportrailroad.com/ticket/rsv", type: "ticket" }
          ]
        },
        {
          id: "d1-s2",
          time: "15:45",
          duration: "約 51 分鐘",
          transportMode: "arex",
          transportLabel: "AREX 直達車",
          transportDetail: "15:45 仁川 T2 發車 → 16:36 抵首爾站（51 分鐘），轉地鐵 4 號線 2 站至「明洞站」（或公車 152 號 2 站至樂天 Young Plaza）",
          title: "AREX 機場快線直達車 A1036",
          badge: "已訂位",
          category: "transport",
          notes: [
            "1 號車廂 3C、3D（至「航班住宿」分頁輸入密碼查看預訂編號與 QR）",
            "一人掃一張 QR，最晚 15:42 抵達月台",
            "若入境延誤趕不上，發車前改簽下班車"
          ],
          links: [
            { label: "首爾站往旅宿路線", url: "https://www.google.com/maps/dir/Seoul+Station,+405+%ED%95%9C%EA%B0%95%EB%8C%80%EB%A1%9C,+%EC%9A%A9%EC%82%B0%EA%B5%AC+%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C,+South+Korea/Unit+M+Hostel+Myeongdong,+4%EC%B8%B5+5%EC%B8%B5,+%EB%AA%85%EB%8F%99%EB%B9%8C%EB%94%A9,+12+%EB%AA%85%EB%8F%993%EA%B8%B8,+%EC%A4%91%EA%B5%AC+%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C,+South+Korea/data=!4m18!4m17!1m5!1m1!19sChIJlU6-zWiifDURBCDQ_VkAI7s!2m2!1d126.9708338!2d37.5540455!1m5!1m1!19sChIJl5nBywGjfDURso6FxTdIcfY!2m2!1d126.98362069999999!2d37.564242899999996!2m3!6e0!7e2!8j1798735200!3e3?entry=gemini&utm_source=gemini&utm_campaign=gem-default", type: "route" },
            { label: "AREX 官網", url: "https://www.airportrailroad.com/ticket/rsv", type: "ticket" }
          ]
        },
        {
          id: "d1-s3",
          time: "17:15",
          duration: "約 45 分鐘",
          transportMode: "subway",
          transportLabel: "地鐵 4 號線／公車",
          transportDetail: "16:36 抵首爾站後轉地鐵 4 號線至明洞站（或 152 公車）步行抵達，總程約 30–40 分鐘",
          title: "Unit M Hostel Myeongdong",
          badge: "已確認",
          category: "hotel",
          notes: [
            "卸下行李並換穿全套防寒裝備",
            "先記好避開跨年管制區的回程巷弄路線"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJl5nBywGjfDURso6FxTdIcfY", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/서울%20중구%20명동3길%2012", type: "nmap" }
          ]
        },
        {
          id: "d1-s3b",
          time: "18:00",
          duration: "約 10–15 分鐘",
          transportMode: "walk",
          transportLabel: "步行 1–2 分鐘",
          transportDetail: "由 Unit M Hostel 出門隔壁街口即達明洞 Noon Square 1 樓大廳（서울 중구 명동길 14）",
          title: "明洞 Noon Square 1F — Korea Grand Sale 領券",
          badge: "11:00–20:00 免費領券",
          category: "shop",
          notes: [
            "活動期間 2026/12/23–2027/02/13，外國旅客限定（務必隨身帶護照！）",
            "先免費領取韓國購物季優惠券包（Olive Young、免稅店等折價券，依現場發放為準）",
            "明洞消費滿 ₩50,000 記得保留紙本收據，11:00–20:00 可回 Welcome Center 換獎勵＆幸運抽獎"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=Noon%20Square%2014%20Myeongdong-gil%20Jung-gu%20Seoul", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/%EB%AA%85%EB%8F%99%20%EB%88%88%EC%8A%A4%ED%80%98%EC%96%B4", type: "nmap" },
            { label: "活動官網", url: "https://en.koreagrandsale.co.kr/", type: "ticket" }
          ]
        },
        {
          id: "d1-s4",
          time: "18:15",
          duration: "約 45 分鐘",
          transportMode: "walk",
          transportLabel: "步行",
          transportDetail: "由 Noon Square 步行約 3 分鐘前往明洞樂天百貨本館",
          title: "明洞樂天百貨聖誕村",
          badge: "必拍景點",
          category: "spot",
          notes: [
            "必拍外牆華麗燈飾與冬季聖誕村造景",
            "順便先勘查晚間樂天 Young Plaza 跨年場地",
            "順路可至本館 1F 機台憑護照＋可收信 Email 免費領「LOTTE Tourist Membership × CHECK IN SEOUL」螺鈿卡（1/1 百貨公休，趁 12/31 領最順路）",
            "領卡時確認卡背是否有 T-money／EZL 交通卡標誌（部分純會員版無交通卡功能）；可享樂天體系折扣，但刷卡仍以高回饋信用卡優先"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ91oV-fGifDURtBoizcsB2Hc", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/롯데백화점%20본점", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E6%98%8E%E6%B4%9E+%E6%A8%82%E5%A4%A9%E7%99%BE%E8%B2%A8+%E8%81%96%E8%AA%95%E6%9D%91", type: "yt" }
          ]
        },
        {
          id: "d1-s5",
          time: "19:00",
          duration: "約 1.5 小時",
          transportMode: "walk",
          transportLabel: "步行約 5 分鐘",
          transportDetail: "由樂天百貨步行約 5 分鐘",
          title: "明洞新世界百貨聖誕燈光秀＆市集",
          badge: "必拍景點",
          category: "spot",
          notes: [
            "燈光秀 17:00 起輪播，對街拍最清楚",
            "餐前拍完外牆投影並快逛周邊市集"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJGXh8WPGifDURZOTN-wc3Tdc", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/신세계백화점%20본점", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E6%98%8E%E6%B4%9E+%E6%96%B0%E4%B8%96%E7%95%8C%E7%99%BE%E8%B2%A8+%E8%81%96%E8%AA%95%E7%87%88%E5%85%89%E7%A7%80", type: "yt" }
          ]
        },
        {
          id: "d1-s6",
          time: "20:30",
          duration: "約 1 小時 15 分",
          transportMode: "walk",
          transportLabel: "步行即達",
          transportDetail: "位於明洞7街21 B101，明洞商圈步行即達",
          title: "韓食王妃家 乙支路店",
          badge: "已訂位",
          category: "food",
          notes: [
            "預約 20:30–21:00，務必準時入座",
            "必吃專人代烤調味牛排與韓牛拼盤"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJuUKJVACjfDURnW1f6CkorhQ", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/서울%20중구%20명동7길%2021", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E9%A6%96%E7%88%BE+%E7%8E%8B%E5%A6%83%E5%AE%B6+%E7%83%A4%E8%82%89", type: "yt" }
          ]
        },
        {
          id: "d1-s7",
          time: "21:45",
          duration: "約 2.5 小時（至倒數結束）",
          transportMode: "walk",
          transportLabel: "步行約 5 分鐘",
          transportDetail: "晚餐後直接由王妃家步行約 5 分鐘至樂天 Young Plaza ＆樂天百貨本館前廣場",
          title: "明洞樂天 Young Plaza「2027 明洞廣場跨年節」主場",
          badge: "跨年主場",
          category: "spot",
          notes: [
            "21:30 遊行、23:00 舞台表演，餐後直接卡位",
            "00:00 巨型螢幕倒數加 3 分鐘煙火雷射秀",
            "散場走替代巷弄步行回旅宿免擠地鐵"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ91oV-fGifDURtBoizcsB2Hc", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/롯데백화점%20본점", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E6%98%8E%E6%B4%9E+%E6%A8%82%E5%A4%A9+%E8%B7%A8%E5%B9%B4+%E7%85%99%E7%81%AB", type: "yt" }
          ]
        }
      ],
      backups: [
        {
          id: "d1-b1",
          tag: "跨年備案",
          transportMode: "walk",
          transportLabel: "步行 15–20 分鐘",
          title: "光化門廣場",
          detail: "想聽樂團現場演唱與大螢幕倒數首選",
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJrUQcQuuifDUR-IWAEQylVek", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/광화문광장", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E5%85%89%E5%8C%96%E9%96%80+%E8%81%96%E8%AA%95%E5%B8%82%E9%9B%86", type: "yt" }
          ]
        },
        {
          id: "d1-b2",
          tag: "跨年備案",
          transportMode: "subway",
          transportLabel: "地鐵 4 號線 2 站",
          title: "東大門設計廣場 DDP",
          detail: "想看屋頂煙火與 DJ 派對可改去此處（東大門歷史文化公園站）",
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ8xRYr29FezUR3AtFqx2pIlw", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/동대문디자인플라자", type: "nmap" }
          ]
        }
      ]
    },
    {
      id: "day2",
      dayLabel: "Day 2",
      date: "01/01",
      fullDate: "2027/01/01",
      weekday: "五",
      title: "鹽麵包古宮晨遊與江南蠶室聖誕巡禮",
      summary: "安國鹽麵包 → 景福宮 → 三成洞 COEX → 蠶室樂天塔 → 味贊王鹽烤肉",
      weatherTip: "1/1 元旦各大百貨本館（現代、樂天、新世界）休店，但四大主線（Artist Bakery、景福宮、COEX Mall、蠶室聖誕市集＆樂天世界購物城）皆正常開放！獨立餐廳出發前先看 Naver Map 或致電確認。",
      hotelName: "Unit M Hostel Myeongdong",
      coverImage: "assets/day2-gyeongbokgung.jpg",
      stops: [
        {
          id: "d2-s1",
          time: "08:30",
          duration: "約 1 小時",
          transportMode: "subway",
          transportLabel: "地鐵 3 號線",
          transportDetail: "搭地鐵 3 號線至「安國站」1 號出口出站即達",
          title: "Artist Bakery 安國店",
          badge: "CatchTable 候位",
          category: "food",
          notes: [
            "必吃原味、檸檬凝乳與松露鹽麵包",
            "全年無休（07:30–20:00），1/1 正常營業；07:00 現場機台開放抽號，排外帶最省時"
          ],
          links: [
            { label: "CatchTable", url: "https://www.catchtable.net/shop/artistbakery", type: "book" },
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJp1npFq-jfDURtn6eZYt-FZY", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/아티스트베이커리%20안국", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=Artist+Bakery+%E5%AE%89%E5%9C%8B+%E9%B9%BD%E9%BA%B5%E5%8C%85", type: "yt" }
          ]
        },
        {
          id: "d2-s2",
          time: "09:45",
          duration: "約 1 小時 45 分",
          transportMode: "walk",
          transportLabel: "步行 5–10 分鐘",
          transportDetail: "由 Artist Bakery 步行約 5–10 分鐘",
          title: "景福宮",
          badge: "門票 KRW 3,000／人",
          category: "spot",
          notes: [
            "1/1（五）正常開放 09:00–17:00（16:00 截止入場），10:00 守門將換崗剛好接上（僅遇 -10°C 極端酷寒可能異動）",
            "成人官方門票 KRW 3,000（穿韓服免費入場）",
            "光化門市集晚間才開，已改排 Day 3 晚上"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJod7tSseifDUR9hXHLFNGMIs", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/경복궁", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E6%99%AF%E7%A6%8F%E5%AE%AE+%E5%AE%88%E9%96%80%E5%B0%87%E6%8F%9B%E5%B4%97+4K", type: "yt" }
          ]
        },
        {
          id: "d2-s3",
          time: "11:30",
          duration: "約 1.5 小時（含移動）",
          transportMode: "walk",
          transportLabel: "彈性移動",
          transportDetail: "於安國／三清洞周邊用餐，或提早搭車進 COEX 商場吃午餐",
          title: "彈性午餐時段",
          badge: "彈性安排",
          category: "food",
          notes: [
            "依當日元旦營業狀況與胃口彈性決定",
            "最穩保底：提早進 COEX Mall／Parnas Mall 用餐（元旦確定全開、餐廳多免吹風）",
            "順路備案可選江南「山草醬蟹（산초）」或狎鷗亭「麵首爾」（詳見下方備案）"
          ],
          links: []
        },
        {
          id: "d2-s4",
          time: "13:15",
          duration: "約 2 小時",
          transportMode: "subway",
          transportLabel: "地鐵 2 號線",
          transportDetail: "搭地鐵 2 號線至「三成站」直通商場（三成現代百貨元旦休店，專心逛 COEX 商場）",
          title: "COEX 星空圖書館 ＆ 洲際 Parnas 聖誕市集",
          badge: "展期至 1/31",
          category: "spot",
          notes: [
            "Starfield COEX Mall（10:30–22:00）與 Parnas Mall 元旦皆正常營業；隔壁現代百貨休館",
            "洲際飯店大廳聖誕樹多於 12 月底～1 月初撤展，1/1 當作順路看，主拍星空圖書館金色聖誕樹"
          ],
          links: [
            { label: "COEX Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJu5Gg2hWkfDURl7NN7FpFnis", type: "gmap" },
            { label: "COEX Naver Map", url: "https://map.naver.com/p/search/별마당도서관", type: "nmap" },
            { label: "Parnas Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJUaViwBqkfDURCliWomwg4-E", type: "gmap" },
            { label: "Parnas Naver Map", url: "https://map.naver.com/p/search/그랜드%20인터컨티넨탈%20서울%20파르나스", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=COEX+%E6%98%9F%E7%A9%BA%E5%9C%96%E6%9B%B8%E9%A4%A8+%E8%81%96%E8%AA%95", type: "yt" }
          ]
        },
        {
          id: "d2-s5",
          time: "15:30",
          duration: "約 3 小時",
          transportMode: "subway",
          transportLabel: "地鐵 2 號線 2 站",
          transportDetail: "三成站搭地鐵 2 號線僅 2 站至「蠶室站」",
          title: "蠶室樂天塔聖誕市集",
          badge: "現場排隊候位",
          category: "spot",
          notes: [
            "展期至 2027/01/03，1/1 正常營運 11:30–22:00（21:30 最後入場）；15:30 現場排隊登記、18:00 起每整點燈光秀",
            "旁邊「樂天世界購物城 Lotte World Mall」1/1 正常營業（休館的是隔壁樂天百貨本館＆Avenuel，別走錯棟）"
          ],
          links: [
            { label: "Klook 刷退票（12/29 前）", url: "https://www.klook.com/zh-TW/activity/240028-2026-lotte-town-christmas-market-general-admission-ticket/", type: "ticket" },
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJW2ZfkQqlfDUR4vz9Xs0Q66s", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/롯데월드타워", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E8%A0%B6%E5%AE%A4+%E6%A8%82%E5%A4%A9%E5%A1%94+%E8%81%96%E8%AA%95%E5%B8%82%E9%9B%86", type: "yt" }
          ]
        },
        {
          id: "d2-s6",
          time: "19:00",
          duration: "約 1.5–2 小時",
          transportMode: "subway",
          transportLabel: "地鐵 2 號線 1 站",
          transportDetail: "蠶室站搭地鐵 2 號線僅 1 站即達（蠶室新川站）",
          title: "味贊王鹽烤肉 蠶室新川店",
          badge: "現場候位",
          category: "food",
          notes: [
            "必吃專人代烤 3.5cm 厚切熟成五花，加點梅花肉與石鍋飯",
            "蠶室新川店 02-425-6692（11:00–23:00），1/1 出發前先查 Naver Map；若元旦休，改去樂天世界購物城內餐廳或回三成直營店（02-558-6692）"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJV8ZYKeKlfDURoxthzXl4rvY", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/맛찬들왕소금구이%20잠실새내점", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E9%A6%96%E7%88%BE+%E5%91%B3%E8%B4%8A%E7%8E%8B%E9%B9%BD%E7%83%A4%E8%82%89", type: "yt" }
          ]
        }
      ],
      backups: [
        {
          id: "d2-b-sancho",
          tag: "午餐備案（醬蟹）",
          transportMode: "subway",
          transportLabel: "江南區廳站步行 3–5 分",
          title: "山草醬蟹（산초 Sancho）",
          detail: "地址：首爾江南區島山大路46街11 1樓（新堂洞名店「산지」二號店）。招牌飽滿醬蟹、花蟹拌菜與烤年糕餅，吃完往 COEX 搭計程車約 10 分鐘超順路；⚠️ 預約平台標註國定假日（공휴일）可能休店，1/1 務必先查 Naver Map 或致電 0507-1371-7778 確認再前往。",
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EB%8F%84%EC%82%B0%EB%8C%80%EB%A1%9C46%EA%B8%B8%2011%20%EC%82%B0%EC%B4%88", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EB%8F%84%EC%82%B0%EB%8C%80%EB%A1%9C46%EA%B8%B8%2011%20%EC%82%B0%EC%B4%88", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%EB%8F%84%EC%82%B0%EB%8C%80%EB%A1%9C+%EC%82%B0%EC%B4%88+%EA%B0%84%EC%9E%A5%EA%B2%8C%EC%9E%A5", type: "yt" }
          ]
        },
        {
          id: "d2-b1",
          tag: "午餐備案（有開＋想吃再去）",
          transportMode: "bus",
          transportLabel: "公車／計程車 10–25 分",
          title: "麵首爾（면서울）【現場候位】",
          detail: "水仁・盆唐線「狎鷗亭羅德奧站」步行 5 分鐘。米其林必比登，必吃紫蘇油麵與餃子；平常休週日（11:00–22:00，午休 15:00–17:00），1/1 營業請當天看官方 IG 或 Naver Map。",
          links: [
            { label: "官方 IG", url: "https://www.instagram.com/myeonseoul", type: "ig" },
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJOY1bNEqjfDUR8pHYAdJ029M", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/면서울", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E9%A6%96%E7%88%BE+%E9%BA%B5%E9%A6%96%E7%88%BE+%EB%A9%B4%EC%84%9C%EC%9A%B8", type: "yt" }
          ]
        },
        {
          id: "d2-b2",
          tag: "晚餐分店備案",
          transportMode: "subway",
          transportLabel: "依當下位置",
          title: "味贊王鹽烤肉（三成直營店／鐘路店）",
          detail: "COEX 旁可選三成直營店（02-558-6692，全年無休機率最高且營業至凌晨 03:00）；回明洞周邊可選鐘路店（02-732-3236），依當下位置彈性替換免多繞路。",
          links: [
            { label: "三成 Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJDarDqv6lfDURu9cbYwBhG5w", type: "gmap" },
            { label: "三成 Naver Map", url: "https://map.naver.com/p/search/맛찬들왕소금구이%20삼성직영점", type: "nmap" },
            { label: "鐘路 Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJOeXu3JajfDURlWbm5cBI1so", type: "gmap" },
            { label: "鐘路 Naver Map", url: "https://map.naver.com/p/search/맛찬들왕소금구이%20종로점", type: "nmap" }
          ]
        },
        {
          id: "d2-b3",
          tag: "21:30 宵夜續攤",
          transportMode: "subway",
          transportLabel: "地鐵至鐘路三街站",
          title: "鐘路三街布帳馬車一條街",
          detail: "出站即見橘紅帳篷街。必吃熱魚板湯、辣炒年糕與無骨雞爪；部分攤位只收現金，請備妥韓元現鈔。",
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJhxkAv92ifDURoaOgcs0FziQ", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/종로3가%20포장마차거리", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E9%90%98%E8%B7%AF%E4%B8%89%E8%A1%97+%E5%B8%83%E5%B8%B3%E9%A6%AC%E8%BB%8A", type: "yt" }
          ]
        }
      ]
    },
    {
      id: "day3",
      dayLabel: "Day 3",
      date: "01/02",
      fullDate: "2027/01/02",
      weekday: "六",
      title: "聖水＆漢南洞慢逛、金豬食堂與光化門夜市集",
      summary: "聖水洞早午餐＆HAUS NOWHERE 慢逛 → 漢南洞 Depound＆AUFGLET → 藥水站金豬食堂 → 光化門聖誕市集",
      weatherTip: "白天逛街行程長且室內暖氣強，洋蔥式穿脫配好走鞋，晚上逛市集記得加圍巾手套。",
      hotelName: "Unit M Hostel Myeongdong",
      coverImage: "assets/day3-seongsu.jpg",
      stops: [
        {
          id: "d3-s1",
          time: "09:30",
          duration: "約 1.5 小時",
          transportMode: "subway",
          transportLabel: "地鐵 2 號線",
          transportDetail: "搭地鐵 2 號線至「聖水站」4 號出口步行 3–5 分鐘",
          title: "陵洞水芹菜 聖水店",
          badge: "現場候位",
          category: "food",
          notes: [
            "米其林必比登，必喝清爽水芹牛骨湯",
            "出發前查 Naver Map 週六開門時間（09:00 或 10:00）"
          ],
          links: [
            { label: "CatchTable", url: "https://www.catchtable.net/shop/ndminari_seongsu", type: "book" },
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJxft0BAClfDURKXff2Q8CBWU", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/능동미나리%20성수점", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E8%81%96%E6%B0%B4+%E9%99%B5%E6%B4%9E%E6%B0%B4%E8%8A%B9%E8%8F%9C", type: "yt" }
          ]
        },
        {
          id: "d3-s2",
          time: "11:00",
          duration: "約 1.5 小時",
          transportMode: "walk",
          transportLabel: "步行",
          transportDetail: "吃完早午餐走出店門即為核心街區",
          title: "聖水洞 演武場路潮流商圈慢逛",
          badge: "潮流慢逛",
          category: "shop",
          notes: [
            "11:00 起潮牌、香氛與快閃店陸續開門",
            "先逛演武場路選品與快閃，12:30 接 HAUS NOWHERE"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJgQD8o5OkfDUR6b0_C5FwjNk", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/성수동%20연무장길", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E8%81%96%E6%B0%B4%E6%B4%9E+%E9%80%9B%E8%A1%97+Stand+Oil+fwee+Tamburins", type: "yt" }
          ]
        },
        {
          id: "d3-s2b",
          time: "12:30",
          duration: "約 1.5 小時",
          transportMode: "walk",
          transportLabel: "步行",
          transportDetail: "由聖水演武場路步行前往（地址：서울 성동구 뚝섬로 433，聖水站 3 號出口方向）",
          title: "HAUS NOWHERE SEOUL（聖水）",
          badge: "11:00–21:00 免預約",
          category: "shop",
          notes: [
            "集結 Gentle Monster 藝術裝置、Tamburins 香氛與 Nudake／Nudake Teahouse 藝術甜點茶屋",
            "免費入場免預約，逛完約 14:30 出發搭車前往漢南洞"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=HAUS%20NOWHERE%20Seoul%20433%20Ttukseom-ro%20Seongdong-gu", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%84%B1%EB%8F%99%EA%B5%AC%20%EB%9A%9D%EC%84%AC%EB%A1%9C%20433%20%ED%95%98%EC%9A%B0%EC%8A%A4%20%EB%85%B8%EC%9B%A8%EC%96%B4", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=HAUS+NOWHERE+%E8%81%96%E6%B0%B4+Seoul", type: "yt" }
          ]
        },
        {
          id: "d3-s3",
          time: "15:00",
          duration: "約 1 小時",
          transportMode: "taxi",
          transportLabel: "計程車／地鐵",
          transportDetail: "14:30 由聖水洞搭計程車過橋約 15–20 分鐘直達，或搭地鐵至「漢江鎮站」步行",
          title: "漢南洞街區 ＆ Depound 漢南洞展間",
          badge: "12:00–20:00",
          category: "shop",
          notes: [
            "必逛泰迪熊雙面包、麂皮包與小羊吊飾",
            "營業 12:00–20:00，順逛漢南洞設計師品牌"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJdedAJwCjfDURzc9HcCK30GM", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/드파운드%20한남%20쇼룸", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E6%BC%A2%E5%8D%97%E6%B4%9E+%E9%80%9B%E8%A1%97+Depound+Mardi+Emis+Rockfish", type: "yt" }
          ]
        },
        {
          id: "d3-s3b",
          time: "16:00",
          duration: "約 45 分鐘",
          transportMode: "walk",
          transportLabel: "漢南洞步行",
          transportDetail: "逛完 Depound 於漢南洞街區步行抵達（地址：서울 용산구 이태원로54가길 20 1층）",
          title: "AUFGLET 漢南店（아우프글렛 한남）",
          badge: "11:30–20:30",
          category: "food",
          notes: [
            "韓國可朗芙（Croffle）始祖人氣咖啡廳，最後點餐 19:30",
            "必點招牌香草冰淇淋可朗芙配糖漿、極簡黑白工業風空間",
            "喝完咖啡約 16:45 搭地鐵往藥水站抽金豬食堂號碼牌"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=AUFGLET%20Hannam%2020%20Itaewon-ro%2054ga-gil%20Yongsan-gu%20Seoul", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/%EC%95%84%EC%9A%B0%ED%94%84%EA%B8%80%EB%A0%9B%20%ED%95%9C%EB%82%A8", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=AUFGLET+%E6%BC%A2%E5%8D%97+%E5%8F%AF%E6%9C%97%E8%8A%99", type: "yt" }
          ]
        },
        {
          id: "d3-s4",
          time: "17:00",
          duration: "約 2.5–3 小時（含抽號候位）",
          transportMode: "subway",
          transportLabel: "地鐵 6 號線 2 站",
          transportDetail: "16:45 自漢江鎮站搭 6 號線僅 2 站至「藥水站」，預計 17:00 抽號、18:00 用餐",
          title: "金豬食堂（금돼지식당）",
          badge: "12/28 搶訂位／現場抽號",
          category: "food",
          notes: [
            "12/28 台灣 16:00 先試刷 CatchTable 搶訂位",
            "未搶到則 17:00 現場抽號，必吃帶骨五花"
          ],
          links: [
            { label: "CatchTable", url: "https://www.catchtable.net/shop/Goldpig", type: "book" },
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJFRmIDRGjfDUR2nv7h8qMx2Y", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/금돼지식당", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E9%A6%96%E7%88%BE+%E9%87%91%E8%B1%AC%E9%A3%9F%E5%A0%82", type: "yt" }
          ]
        },
        {
          id: "d3-s5",
          time: "20:30",
          duration: "約 1–2 小時（營業至 22:30）",
          transportMode: "taxi",
          transportLabel: "地鐵 3→5 號線／計程車",
          transportDetail: "餐後由藥水站搭地鐵 3 號線轉 5 號線至「光化門站」，或搭計程車約 15–20 分鐘",
          title: "光化門聖誕市集（夜間限定）",
          badge: "展期至 1/10",
          category: "spot",
          notes: [
            "週六營業 17:30–22:30，展期至 1/10",
            "晚餐後散步拍夜間聖誕樹與市集燈飾"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJrUQcQuuifDUR-IWAEQylVek", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/광화문광장", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E5%85%89%E5%8C%96%E9%96%80+%E8%81%96%E8%AA%95%E5%B8%82%E9%9B%86", type: "yt" }
          ]
        }
      ],
      backups: [
        {
          id: "d3-b1",
          tag: "晚餐備案",
          transportMode: "walk",
          transportLabel: "明洞旅宿旁",
          title: "肉統領 明洞本店【CatchTable 候位】",
          detail: "營業至 23:00，金豬食堂久候備案，必吃濟州黑豬肉。",
          links: [
            { label: "CatchTable", url: "https://www.catchtable.net/shop/yuctongryoung_official", type: "book" },
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJxWxiPfGifDURBq3mcWArhHs", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/육통령%20명동점", type: "nmap" }
          ]
        },
        {
          id: "d3-b2",
          tag: "21:30 宵夜續攤",
          transportMode: "subway",
          transportLabel: "地鐵 5 號線 1 站",
          title: "鐘路三街布帳馬車一條街",
          detail: "由光化門逛完搭地鐵 5 號線 1 站至「鐘路三街站」即達。最後一夜宵夜微醺，記得備妥韓元現鈔。",
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJhxkAv92ifDURoaOgcs0FziQ", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/종로3가%20포장마차거리", type: "nmap" },
            { label: "YouTube", url: "https://www.youtube.com/results?search_query=%E9%90%98%E8%B7%AF%E4%B8%89%E8%A1%97+%E5%B8%83%E5%B8%B3%E9%A6%AC%E8%BB%8A", type: "yt" }
          ]
        }
      ]
    },
    {
      id: "day4",
      dayLabel: "Day 4",
      date: "01/03",
      fullDate: "2027/01/03",
      weekday: "日",
      title: "明洞暖胃早餐與輕鬆返台",
      summary: "明洞早餐＆退房 → 仁川機場 T2 → 退稅查驗＆免稅店 → 大韓 KE2027 返抵桃園 T1",
      weatherTip: "退稅品若要託運須先完成海關確認再交寄行李，最晚 11:30 抵達仁川機場。",
      hotelName: "溫暖的家（15:55 抵桃園 T1）",
      coverImage: "assets/day4-airport.jpg",
      stops: [
        {
          id: "d4-s1",
          time: "08:30",
          duration: "約 1.5 小時",
          transportMode: "walk",
          transportLabel: "步行",
          transportDetail: "旅宿周邊步行用餐後返回 Unit M Hostel Myeongdong",
          title: "明洞早餐 ＆ 旅宿退房",
          badge: "退房截止 11:00",
          category: "hotel",
          notes: [
            "必吃熱鮑魚粥或 Isaac Toast 暖胃",
            "整理戰利品、分類退稅品並辦理退房"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJl5nBywGjfDURso6FxTdIcfY", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/서울%20중구%20명동3길%2012", type: "nmap" }
          ]
        },
        {
          id: "d4-s2",
          time: "10:00",
          duration: "約 1.5 小時",
          transportMode: "bus",
          transportLabel: "6015 機場巴士／AREX",
          transportDetail: "搭 6015 機場巴士或 AREX 機場快線直達車",
          title: "前往仁川國際機場（ICN T2）",
          badge: "最晚 11:30 抵達",
          category: "transport",
          notes: [
            "預留 90 分鐘交通，最晚 11:30 抵機場",
            "6015 巴士成人官方票價 KRW 17,000／人；AREX 直達車官方價 KRW 13,000／人"
          ],
          links: [
            { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ7TZN-XaQezUR0UAqfjDR5eU", type: "gmap" },
            { label: "Naver Map", url: "https://map.naver.com/p/search/인천국제공항%20제2여객터미널", type: "nmap" },
            { label: "AREX 訂票", url: "https://www.airportrailroad.com/ticket/rsv", type: "ticket" }
          ]
        },
        {
          id: "d4-s3",
          time: "11:30",
          duration: "約 2 小時",
          transportMode: "walk",
          transportLabel: "航廈內步行",
          transportDetail: "仁川國際機場第二航廈出境大廳",
          title: "機場退稅查驗、報到與免稅店補貨",
          badge: "出境手續",
          category: "shop",
          notes: [
            "託運退稅品先過退稅機／海關確認再交行李",
            "退稅額逾 7.5 萬或單件逾 100 萬韓元必查驗",
            "完成大韓 KE2027 託運後進免稅店最後採買"
          ],
          links: []
        },
        {
          id: "d4-s4",
          time: "13:50",
          duration: "飛行 3h 05m",
          transportMode: "flight",
          transportLabel: "大韓 KE2027",
          transportDetail: "13:50 起飛，飛行 3 小時 5 分",
          title: "大韓航空 KE2027 返抵台灣",
          badge: "15:55 抵桃園 T1",
          category: "transport",
          notes: [
            "預計 15:55 返抵桃園國際機場 T1",
            "平安回家整理戰利品與滿滿回憶！"
          ],
          links: []
        }
      ],
      backups: []
    }
  ],

  EXPENSE_CATEGORIES: ["餐飲", "住宿", "交通", "門票", "伴手禮", "購物", "保險通訊", "其他"],

  DEFAULT_EXPENSES: [
    {
      id: "exp-flight",
      date: "2026-12-31",
      title: "大韓航空來回機票（KE2022／KE2027，2 人）",
      category: "交通",
      amount: 0,
      currency: "TWD",
      payer: "Haowen",
      splitType: "all",
      status: "paid",
      note: "已訂票・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-hotel",
      date: "2026-12-31",
      title: "Unit M Hostel Myeongdong（3 晚住宿）",
      category: "住宿",
      amount: 0,
      currency: "TWD",
      payer: "Haowen",
      splitType: "all",
      status: "paid",
      note: "3 晚已確認・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-arex-out",
      date: "2026-12-31",
      title: "去程 AREX 直達車 A1036（3C、3D 共 2 人）",
      category: "交通",
      amount: 26000,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "paid",
      note: "已訂位 A1036｜官方成人價 KRW 13,000 × 2，若為優惠價可修改",
      updatedAt: 1000
    },
    {
      id: "exp-esim",
      date: "2026-12-31",
      title: "韓國上網卡／eSIM（SKT 或 KT，2 人）",
      category: "保險通訊",
      amount: 0,
      currency: "TWD",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "行前預購・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-insurance",
      date: "2026-12-31",
      title: "旅平險與旅遊不便險（2 人）",
      category: "保險通訊",
      amount: 0,
      currency: "TWD",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "含冬季降雪延誤＆海外醫療・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-tmoney",
      date: "2026-12-31",
      title: "T-Money／WOWPASS 交通卡購卡＆儲值",
      category: "交通",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "現場支付預留・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-wangbijib",
      date: "2026-12-31",
      title: "韓食王妃家 乙支路店（Day 1 晚餐）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "已訂位 20:30・現場支付待填金額",
      updatedAt: 1000
    },
    {
      id: "exp-artist",
      date: "2027-01-01",
      title: "Artist Bakery 安國店（Day 2 早餐）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "現場支付預留・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-gyeongbokgung",
      date: "2027-01-01",
      title: "景福宮門票（成人 2 人）",
      category: "門票",
      amount: 6000,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "官方票價 KRW 3,000 × 2（穿韓服免費・現場支付）",
      updatedAt: 1000
    },
    {
      id: "exp-matchandeul",
      date: "2027-01-01",
      title: "味贊王鹽烤肉 蠶室新川店（Day 2 晚餐）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "現場支付預留・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-ndminari",
      date: "2027-01-02",
      title: "陵洞水芹菜 聖水店（Day 3 早午餐）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "現場支付預留・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-goldpig",
      date: "2027-01-02",
      title: "金豬食堂（Day 3 晚餐）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "現場支付預留・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-pojangmacha",
      date: "2027-01-02",
      title: "鐘路三街布帳馬車／聖誕市集小吃（現金）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "部分攤位僅收韓元現金・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-d4-breakfast",
      date: "2027-01-03",
      title: "明洞早餐（鮑魚粥／Isaac Toast）",
      category: "餐飲",
      amount: 0,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "現場支付預留・待填實付金額",
      updatedAt: 1000
    },
    {
      id: "exp-return-bus",
      date: "2027-01-03",
      title: "回程機場交通 6015 巴士（2 人預估）",
      category: "交通",
      amount: 34000,
      currency: "KRW",
      payer: "Haowen",
      splitType: "all",
      status: "unpaid",
      note: "官方成人價 KRW 17,000 × 2（若改搭 AREX 為 KRW 26,000）",
      updatedAt: 1000
    }
  ],

  DEFAULT_PACKING: [
    // 極寒洋蔥式穿搭
    { id: "pk-1", category: "極寒洋蔥式穿搭", text: "發熱衣褲（上衣＋褲裝多件換洗）", assignee: "共同", checked: false, note: "夜間 -5°C 至 -10°C", updatedAt: 1000 },
    { id: "pk-2", category: "極寒洋蔥式穿搭", text: "厚羽絨外套（防風防潑水）", assignee: "共同", checked: false, note: "室內暖氣強建議內搭好穿脫", updatedAt: 1000 },
    { id: "pk-3", category: "極寒洋蔥式穿搭", text: "圍巾＆遮耳毛帽", assignee: "共同", checked: false, note: "跨年夜戶外待機必備", updatedAt: 1000 },
    { id: "pk-4", category: "極寒洋蔥式穿搭", text: "觸控防風手套", assignee: "共同", checked: false, note: "邊滑 Naver Map 邊保暖", updatedAt: 1000 },
    { id: "pk-5", category: "極寒洋蔥式穿搭", text: "厚襪＆好走保暖鞋", assignee: "共同", checked: false, note: "聖水漢南步行時間長", updatedAt: 1000 },
    // 保暖與保濕小物
    { id: "pk-6", category: "保暖與保濕小物", text: "貼式暖暖包（貼後腰）＆腳底暖暖包", assignee: "共同", checked: false, note: "跨年倒數與市集排隊救星", updatedAt: 1000 },
    { id: "pk-7", category: "保暖與保濕小物", text: "手握式暖暖包", assignee: "共同", checked: false, note: "放口袋隨時暖手", updatedAt: 1000 },
    { id: "pk-8", category: "保暖與保濕小物", text: "護唇膏＆高保濕乳液／護手霜", assignee: "共同", checked: false, note: "韓國冬天與室內暖氣極乾", updatedAt: 1000 },
    // 3C 與電力裝備
    { id: "pk-9", category: "3C 與電力裝備", text: "大容量行動電源＋充電線", assignee: "共同", checked: false, note: "低溫掉電快，務必隨身登機不可託運！", updatedAt: 1000 },
    { id: "pk-10", category: "3C 與電力裝備", text: "韓國 220V 雙圓孔轉接頭", assignee: "共同", checked: false, note: "確認插座與變壓支援", updatedAt: 1000 },
    { id: "pk-11", category: "3C 與電力裝備", text: "eSIM／上網卡（含退卡針）", assignee: "共同", checked: false, note: "優先選 SKT 或 KT 原生線路", updatedAt: 1000 },
    // 證件與支付
    { id: "pk-12", category: "證件與支付", text: "護照（效期滿 6 個月以上）", assignee: "共同", checked: false, note: "台灣免申請 K-ETA", updatedAt: 1000 },
    { id: "pk-13", category: "證件與支付", text: "原子筆（填寫紙本入境卡用）", assignee: "共同", checked: false, note: "e-Arrival 維護至 1/6，必帶！", updatedAt: 1000 },
    { id: "pk-14", category: "證件與支付", text: "離線電子機票、訂房單＆AREX QR 車票", assignee: "共同", checked: false, note: "3C／3D 各掃一張存手機相簿", updatedAt: 1000 },
    { id: "pk-15", category: "證件與支付", text: "海外高回饋信用卡", assignee: "共同", checked: false, note: "必帶實體：永豐幣倍、永豐大戶、玉山 Unicard；手機綁好：SPORT、台新 Richart", updatedAt: 1000 },
    { id: "pk-16", category: "證件與支付", text: "適量韓元現金", assignee: "共同", checked: false, note: "鐘路三街布帳馬車＆聖誕市集攤位", updatedAt: 1000 },
    { id: "pk-17", category: "證件與支付", text: "T-Money／WOWPASS 交通卡", assignee: "共同", checked: false, note: "若無可抵首爾站／仁川機場購買儲值", updatedAt: 1000 },
    // 退稅與隨身小物
    { id: "pk-18", category: "退稅與隨身小物", text: "退稅戰利品分類袋＆收據夾", assignee: "共同", checked: false, note: "託運退稅品回程須先掃描／海關查驗", updatedAt: 1000 },
    { id: "pk-19", category: "退稅與隨身小物", text: "摺疊購物袋（聖水＆漢南逛街用）", assignee: "共同", checked: false, note: "韓國提袋多需付費", updatedAt: 1000 },
    // 機上與睡眠小物
    { id: "pk-20", category: "機上與睡眠小物", text: "眼罩", assignee: "共同", checked: false, note: "機上／旅宿補眠用", updatedAt: 1000 },
    { id: "pk-21", category: "機上與睡眠小物", text: "耳塞", assignee: "共同", checked: false, note: "機上抗噪／旅宿好眠", updatedAt: 1000 },
    { id: "pk-22", category: "機上與睡眠小物", text: "頸枕", assignee: "共同", checked: false, note: "桃園 ⇄ 仁川航班隨身攜帶", updatedAt: 1000 }
  ],

  DEFAULT_TODOS: [
    // 訂票與入境準備
    { id: "td-1", category: "訂票與入境準備", text: "確認護照效期滿 6 個月以上，電子機票與 Unit M Hostel 訂房確認單離線存手機", checked: false, links: [], updatedAt: 1000 },
    { id: "td-2", category: "訂票與入境準備", text: "準備紙本入境卡住宿英文地址（e-Arrival Card 維護至 1/6）：Unit M Hostel, 12 Myeongdong 3-gil, Jung-gu, Seoul", checked: false, links: [], updatedAt: 1000 },
    { id: "td-3", category: "訂票與入境準備", text: "投保旅平險與不便險（涵蓋冬季降雪班機延誤與海外醫療）", checked: false, links: [], updatedAt: 1000 },
    { id: "td-4", category: "訂票與入境準備", text: "預訂韓國上網卡／eSIM（優先 SKT 或 KT 原生線路）", checked: false, links: [], updatedAt: 1000 },
    { id: "td-5", category: "訂票與入境準備", text: "12/29 前刷蠶室樂天塔聖誕市集退票（未搶到則 1/1 15:30 現場排隊候位）", checked: false, links: [{ label: "Klook 連結", url: "https://www.klook.com/zh-TW/activity/240028-2026-lotte-town-christmas-market-general-admission-ticket/" }], updatedAt: 1000 },
    { id: "td-6", category: "訂票與入境準備", text: "在 Naver Map 標記 12/31 跨年夜避開主舞台管制區步行回 Unit M Hostel 的替代巷弄路線", checked: false, links: [], updatedAt: 1000 },
    { id: "td-7", category: "訂票與入境準備", text: "去程 AREX A1036 已訂位（3C／3D），將兩張 QR 離線存手機；回程 1/3 可再訂快線或搭 6015 巴士", checked: true, links: [{ label: "AREX 官網", url: "https://www.airportrailroad.com/ticket/rsv" }], updatedAt: 1000 },
    // 訂位與候位準備
    { id: "td-8", category: "訂位與候位準備", text: "12/28（一）台灣 16:00 試搶金豬食堂 1/2 17:30–18:00 訂位（未搶到則 17:00 現場抽號）", checked: false, links: [{ label: "CatchTable 金豬食堂", url: "https://www.catchtable.net/shop/Goldpig" }], updatedAt: 1000 },
    { id: "td-9", category: "訂位與候位準備", text: "確認已訂位：Day 1（12/31）20:30–21:00 韓食王妃家 乙支路店（明洞7街21 B101）", checked: true, links: [], updatedAt: 1000 },
    { id: "td-10", category: "訂位與候位準備", text: "下載並註冊必備 App：CatchTable 國際版、Naver Map（加星號）、Papago、Uber／Kakao T", checked: false, links: [{ label: "CatchTable 國際版", url: "https://www.catchtable.net/" }], updatedAt: 1000 },
    { id: "td-11", category: "訂位與候位準備", text: "出發前上 Naver Map 確認元旦 1/1 營業狀態（Artist Bakery、味贊王、麵首爾）＆陵洞水芹菜週六開門時間", checked: false, links: [], updatedAt: 1000 },
    // 換匯與支付
    { id: "td-12", category: "換匯與支付", text: "準備海外回饋信用卡、適量韓元現鈔（布帳馬車／市集攤位用）與交通卡（T-Money／WOWPASS）", checked: false, links: [], updatedAt: 1000 },
    { id: "td-13", category: "換匯與支付", text: "起飛前 24 小時線上報到，再次確認仁川機場航廈（T2）", checked: false, links: [], updatedAt: 1000 },
    { id: "td-14", category: "換匯與支付", text: "【永豐】確認幣倍卡已設「臺外幣自扣＋電子帳單」、大戶卡已設「DAWHO 自扣＋電子帳單」，結帳一律選韓元（KRW）", checked: false, links: [], updatedAt: 1000 },
    { id: "td-15", category: "換匯與支付", text: "【玉山】確認 Unicard 為 UP 選方案，已開啟帳單 e 化＋玉山台幣自扣（拿滿 1% 基本＋3.5% 加碼）", checked: false, links: [], updatedAt: 1000 },
    { id: "td-16", category: "換匯與支付", text: "【台新】若要去大創／GS25 用台新 Pay+，當天記得在 Richart Life App 切「Pay 著刷」（台灣 23:59 為界，一天限切一次）", checked: false, links: [], updatedAt: 1000 }
  ],

  CREDIT_CARD_GUIDE: {
    title: "韓國出國實戰刷卡懶人表",
    summary: "大戶等級解鎖幣倍卡 6% 資格，加上 Unicard UP 選（4.5%）坐鎮大額消費，整趟韓國消費最低都有 4.5% 起跳（扣 1.5% 手續費後實賺 3%～4.5%）。",
    cards: [
      {
        rank: "順位 1",
        name: "永豐幣倍卡",
        reward: "6%（實賺 4.5%）",
        cap: "NT$20,000（帳單週期）",
        scene: "無腦第一順位，所有韓國實體消費先刷這張",
        tone: "primary"
      },
      {
        rank: "特攻",
        name: "台新 Richart 卡（綁台新 Pay+）",
        reward: "3.8% 免手續費（實賺 3.8%，等效 5.3%）",
        cap: "近似無上限",
        scene: "逛 GS25、DAISO（大創）切「Pay 著刷」掃碼最划算",
        tone: "accent"
      },
      {
        rank: "順位 2",
        name: "永豐 SPORT 卡（綁手機感應）",
        reward: "5%（實賺 3.5%）",
        cap: "NT$5,000（日曆月）",
        scene: "限 Apple / Google / Samsung Pay，滿 5 千立刻收手",
        tone: "secondary"
      },
      {
        rank: "順位 3A",
        name: "永豐大戶卡",
        reward: "4.5% 現金（實賺 3.0%）",
        cap: "NT$16,000（帳單週期）",
        scene: "線上外幣消費（WOWPASS 儲值、叫車 App）與想拿純現金的消費",
        tone: "muted"
      },
      {
        rank: "順位 3B",
        name: "玉山 Unicard（UP 選）",
        reward: "4.5% 點數（實賺 3.0%）",
        cap: "NT$142,857（日曆月）",
        scene: "大額實體主力（百貨、免稅店、醫美、飯店尾款、Olive Young）",
        tone: "muted"
      }
    ],
    keyTips: [
      {
        title: "1. SPORT 卡刷到 NT$5,000 就直接停手",
        bullets: [
          "超過 NT$5,000 後會掉到 4%，手上有 4.5% 的大戶卡跟 Unicard UP 選，千萬別刷到 5,001～10,000 區間。",
          "跨月加分題：算日曆月，12/31 前與 1/1 後各有 NT$5,000（5%）額度；但記得 1 月底前把當月運動量（1 萬大卡或 10 次畫圈）補滿，才拿得到 1 月 1% 運動加碼。"
        ]
      },
      {
        title: "2. 同為 4.5%：「大戶卡」跟「Unicard」分開刷",
        bullets: [
          "線上外幣交給永豐大戶卡：Unicard UP 選 4.5% 僅限韓國實體商店，海外線上扣款（WOWPASS 儲值、Kakao T／Uber、韓國網站訂票）刷 Unicard 只剩 1%，大戶卡照給 4.5% 現金回饋。",
          "實體大額交給玉山 Unicard UP 選：上限高達 14.2 萬不怕爆額度；回饋為玉山 e point（效期 1 年、帳單折抵上限 30%）且逐筆四捨五入，極小筆消費（台幣幾十元）建議交給大戶或 SPORT 卡。",
          "提醒：大戶卡 NT$16,000 為國內外一般消費共用帳單週期，出國前先看一下這期台灣已刷多少。"
        ]
      },
      {
        title: "3. 2026/12/31 當天限定彩蛋（台北富邦 J 卡）",
        bullets: [
          "若有登錄 Q4 活動，12/31 單筆滿 NT$1,000 實體消費可先刷 J 卡拿 6%，幫幣倍卡省額度留給 1/1 之後用。",
          "2027/1/1 00:00 起在富邦公告新活動前，J 卡先收起來改照上面順序刷。"
        ]
      },
      {
        title: "4. 精簡帶卡建議（不用全帶出門）",
        bullets: [
          "必帶實體卡（3 張）：永豐幣倍卡、永豐大戶卡、玉山 Unicard（若 12/31 有消費且已登錄，多帶富邦 J 卡）。",
          "手機綁好即可：永豐 SPORT 卡（Apple/Google/Samsung Pay）、台新 Richart 卡（台新 Pay+ 逛大創／GS25 用）。",
          "放家裡：聯邦 LINE Bank 卡（2.5%）、國泰 CUBE 卡（3%～3.3%）。確認帶的 3 張實體卡涵蓋 Visa＋Mastercard（或 JCB）即可。"
        ]
      }
    ],
    preCheck: [
      { bank: "永豐", text: "確認幣倍卡已設「臺外幣自扣＋電子帳單」、大戶卡已設「DAWHO 自扣＋電子帳單」，且結帳一律選韓元（KRW）。" },
      { bank: "玉山", text: "確認是 UP 選方案，並有開啟帳單 e 化＋玉山台幣自扣（才拿滿 1% 基本＋3.5% 加碼）。" },
      { bank: "台新", text: "若要去大創／GS25 用台新 Pay+，當天記得在 Richart Life App 切「Pay 著刷」（台灣時間 23:59 為界，一天限切一次）。" }
    ]
  },

  DEFAULT_CHECKINS: [
    // Day 1 Spots & Food
    {
      id: "ck-lotte-christmas",
      type: "spot",
      day: "Day 1 · 12/31",
      title: "明洞樂天百貨聖誕村",
      subtitle: "外牆華麗燈飾＆冬季聖誕村造景",
      mustDo: "必拍外牆燈飾，順便勘查跨年場地",
      defaultImage: "assets/day1-myeongdong.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ91oV-fGifDURtBoizcsB2Hc", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/롯데백화점%20본점", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-shinsegae-lights",
      type: "spot",
      day: "Day 1 · 12/31",
      title: "新世界百貨聖誕燈光秀＆市集",
      subtitle: "巨型外牆聖誕投影秀",
      mustDo: "17:00 起輪播，站對街拍最清楚！",
      defaultImage: "assets/day1-myeongdong.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJGXh8WPGifDURZOTN-wc3Tdc", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/신세계백화점%20본점", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-wangbijib",
      type: "food",
      day: "Day 1 · 12/31",
      title: "韓食王妃家 乙支路店",
      subtitle: "明洞7街21 B101【20:30 已訂位】",
      mustDo: "必吃專人代烤調味牛排＆韓牛拼盤",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJuUKJVACjfDURnW1f6CkorhQ", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/서울%20중구%20명동7길%2021", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-nye-lotte",
      type: "spot",
      day: "Day 1 · 12/31",
      title: "2027 明洞廣場跨年節主場",
      subtitle: "樂天 Young Plaza 前廣場",
      mustDo: "00:00 巨型螢幕倒數＆3 分鐘煙火雷射秀",
      defaultImage: "assets/cover-seoul.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ91oV-fGifDURtBoizcsB2Hc", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/롯데백화점%20본점", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    // Day 2 Spots & Food
    {
      id: "ck-artist-bakery",
      type: "food",
      day: "Day 2 · 01/01",
      title: "Artist Bakery 安國店",
      subtitle: "超人氣手工鹽麵包名店",
      mustDo: "原味、檸檬凝乳、松露鹽麵包",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "CatchTable", url: "https://www.catchtable.net/shop/artistbakery", type: "book" },
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJp1npFq-jfDURtn6eZYt-FZY", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/아티스트베이커리%20안국", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-sancho",
      type: "food",
      day: "Day 2 · 01/01 備案",
      title: "山草醬蟹（산초 Sancho）",
      subtitle: "江南論峴／島山大路精緻醬蟹",
      mustDo: "必吃飽滿醬蟹、花蟹拌菜＆烤年糕餅",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EB%8F%84%EC%82%B0%EB%8C%80%EB%A1%9C46%EA%B8%B8%2011%20%EC%82%B0%EC%B4%88", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EB%8F%84%EC%82%B0%EB%8C%80%EB%A1%9C46%EA%B8%B8%2011%20%EC%82%B0%EC%B4%88", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-gyeongbokgung",
      type: "spot",
      day: "Day 2 · 01/01",
      title: "景福宮",
      subtitle: "朝鮮王室正宮・冬季雪景",
      mustDo: "看守門將換崗、勤政殿與慶會樓",
      defaultImage: "assets/day2-gyeongbokgung.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJod7tSseifDUR9hXHLFNGMIs", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/경복궁", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-coex-starfield",
      type: "spot",
      day: "Day 2 · 01/01",
      title: "COEX 星空圖書館",
      subtitle: "巨型金色聖誕樹＆高聳書牆",
      mustDo: "展期至 1/31，一二樓不同角度都超好拍",
      defaultImage: "assets/day2-gyeongbokgung.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJu5Gg2hWkfDURl7NN7FpFnis", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/별마당도서관", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-parnas",
      type: "spot",
      day: "Day 2 · 01/01",
      title: "洲際 Parnas 聖誕市集",
      subtitle: "COEX 連通室內冬季造景",
      mustDo: "順逛室內聖誕裝置拍夢幻暖光",
      defaultImage: "assets/day2-gyeongbokgung.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJUaViwBqkfDURCliWomwg4-E", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/그랜드%20인터컨티넨탈%20서울%20파르나스", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-lotte-tower-market",
      type: "spot",
      day: "Day 2 · 01/01",
      title: "蠶室樂天塔聖誕市集",
      subtitle: "歐風木屋市集＆每整點燈光秀",
      mustDo: "15:30 現場排隊登記、18:00 看整點燈光秀",
      defaultImage: "assets/cover-seoul.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJW2ZfkQqlfDUR4vz9Xs0Q66s", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/롯데월드타워", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-matchandeul",
      type: "food",
      day: "Day 2 · 01/01",
      title: "味贊王鹽烤肉 蠶室新川店",
      subtitle: "3.5cm 厚切熟成五花烤肉",
      mustDo: "專人代烤五花肉＋梅花肉＋石鍋飯",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJV8ZYKeKlfDURoxthzXl4rvY", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/맛찬들왕소금구이%20잠실새내점", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    // Day 3 Spots & Food
    {
      id: "ck-ndminari",
      type: "food",
      day: "Day 3 · 01/02",
      title: "陵洞水芹菜 聖水店",
      subtitle: "米其林必比登暖胃湯飯",
      mustDo: "清爽香氣十足的水芹牛骨湯",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "CatchTable", url: "https://www.catchtable.net/shop/ndminari_seongsu", type: "book" },
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJxft0BAClfDURKXff2Q8CBWU", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/능동미나리%20성수점", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-seongsu",
      type: "spot",
      day: "Day 3 · 01/02",
      title: "聖水洞 演武場路街區",
      subtitle: "紅磚倉庫咖啡廳＆潮流快閃店",
      mustDo: "慢逛潮流選品＆快閃店",
      defaultImage: "assets/day3-seongsu.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJgQD8o5OkfDUR6b0_C5FwjNk", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/성수동%20연무장길", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-haus-nowhere",
      type: "spot",
      day: "Day 3 · 01/02",
      title: "HAUS NOWHERE SEOUL（聖水）",
      subtitle: "Gentle Monster × Tamburins × Nudake 旗艦空間",
      mustDo: "免費逛未來感藝術裝置、試香與拍甜點茶屋",
      defaultImage: "assets/day3-seongsu.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=HAUS%20NOWHERE%20Seoul%20433%20Ttukseom-ro%20Seongdong-gu", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%84%B1%EB%8F%99%EA%B5%AC%20%EB%9A%9D%EC%84%AC%EB%A1%9C%20433%20%ED%95%98%EC%9A%B0%EC%8A%A4%20%EB%85%B8%EC%9B%A8%EC%96%B4", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-depound",
      type: "spot",
      day: "Day 3 · 01/02",
      title: "Depound 漢南洞展間",
      subtitle: "超人氣韓系設計師生活品牌",
      mustDo: "泰迪熊雙面包、麂皮包、小羊吊飾",
      defaultImage: "assets/day3-seongsu.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJdedAJwCjfDURzc9HcCK30GM", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/드파운드%20한남%20쇼룸", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-aufglet-hannam",
      type: "food",
      day: "Day 3 · 01/02",
      title: "AUFGLET 漢南店（아우프글렛）",
      subtitle: "韓國可朗芙始祖極簡黑白咖啡廳",
      mustDo: "必點香草冰淇淋可朗芙配糖漿",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/search/?api=1&query=AUFGLET%20Hannam%2020%20Itaewon-ro%2054ga-gil%20Yongsan-gu%20Seoul", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/%EC%95%84%EC%9A%B0%ED%94%84%EA%B8%80%EB%A0%9B%20%ED%95%9C%EB%82%A8", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-goldpig",
      type: "food",
      day: "Day 3 · 01/02",
      title: "金豬食堂（금돼지식당）",
      subtitle: "米其林必比登排隊傳奇烤肉",
      mustDo: "必吃帶骨五花肉＆泡菜鍋",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "CatchTable", url: "https://www.catchtable.net/shop/Goldpig", type: "book" },
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJFRmIDRGjfDUR2nv7h8qMx2Y", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/금돼지식당", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-gwanghwamun",
      type: "spot",
      day: "Day 3 · 01/02",
      title: "光化門聖誕市集",
      subtitle: "夜間限定聖誕樹＆市集燈海",
      mustDo: "營業 17:30–22:30，展期至 1/10",
      defaultImage: "assets/day3-seongsu.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJrUQcQuuifDUR-IWAEQylVek", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/광화문광장", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    },
    {
      id: "ck-pojangmacha",
      type: "food",
      day: "宵夜備案",
      title: "鐘路三街布帳馬車一條街",
      subtitle: "橘紅帳篷韓劇感宵夜街",
      mustDo: "熱魚板湯、辣炒年糕、無骨雞爪（備現金）",
      defaultImage: "assets/spot-food.jpg",
      links: [
        { label: "Google Map", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJhxkAv92ifDURoaOgcs0FziQ", type: "gmap" },
        { label: "Naver Map", url: "https://map.naver.com/p/search/종로3가%20포장마차거리", type: "nmap" }
      ],
      checkedIn: false, checkedInAt: null, rating: 0, memo: "", photos: [], updatedAt: 1000
    }
  ],

  SHOPPING_ROUTES: {
    seongsu: {
      id: "seongsu",
      tabLabel: "🛍️ 聖水洞路線 (11:00–14:30)",
      subtitle: "東 → 西 → 西南不走回頭路｜逛完 HAUS NOWHERE 門口直接叫計程車過橋往漢南洞",
      tip: "多數店家 11:00–12:00 才開門；若 Olive Young N 怕提重，可先記好清單或改回明洞買。",
      roads: [
        { d: "M 20 112 L 660 112", label: "演武場路 연무장길", lx: 340, ly: 32 },
        { d: "M 20 198 L 660 198", label: "纛島路 뚝섬로（往漢南大橋）", lx: 185, ly: 222 },
        { d: "M 580 18 L 580 220", label: "", lx: 0, ly: 0 }
      ],
      landmarks: [
        { x: 590, y: 26, text: "🚇 聖水站 3/4 號出口", anchor: "end" },
        { x: 645, y: 128, text: "東 →", anchor: "end" },
        { x: 26, y: 98, text: "← 西", anchor: "start" }
      ],
      stops: [
        {
          id: "s0", badge: "起", short: "陵洞水芹菜", x: 565, y: 88, scheduled: true,
          title: "陵洞水芹菜 聖水店", tag: "09:30 早午餐",
          addr: "서울 성동구 연무장길 42",
          desc: "米其林必比登水芹牛骨湯，吃完出門就是逛街起點。",
          next: "步行 2 分 → Olive Young N",
          labelPos: [565, 62], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=%EC%84%9C%EC%9A%B8%20%EC%84%B1%EB%8F%99%EA%B5%AC%20%EC%97%B0%EB%AC%B4%EC%9E%A5%EA%B8%B8%2042",
          nmap: "https://map.naver.com/p/search/%EB%8A%A5%EB%8F%99%EB%AF%B8%EB%82%98%EB%A6%AC%20%EC%84%B1%EC%88%98%EC%A0%90",
          yt: "https://www.youtube.com/results?search_query=%E8%81%96%E6%B0%B4+%E9%99%B5%E6%B4%9E%E6%B0%B4%E8%8A%B9%E8%8F%9C"
        },
        {
          id: "s1", badge: "1", short: "Olive Young N", x: 495, y: 152, scheduled: false,
          title: "Olive Young N 聖水", tag: "美妝旗艦",
          addr: "서울 성동구 연무장7길 13",
          desc: "全韓最大規模 Olive Young 旗艦店（怕提重可改回程再買）。",
          next: "步行 3 分 → Stand Oil",
          labelPos: [495, 180], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%81N%20%EC%84%B1%EC%88%98",
          nmap: "https://map.naver.com/p/search/%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%81N%20%EC%84%B1%EC%88%98",
          yt: "https://www.youtube.com/results?search_query=Olive+Young+N+%E8%81%96%E6%B0%B4+%E5%BF%85%E8%B2%B7"
        },
        {
          id: "s2", badge: "2", short: "Stand Oil", x: 432, y: 84, scheduled: false,
          title: "Stand Oil 聖水旗艦", tag: "人氣包款",
          addr: "서울 성동구 연무장11길 19",
          desc: "平價質感肩背包、保齡球包與吊飾，現場試背最準。",
          next: "步行 3 分 → fwee Agit",
          labelPos: [432, 58], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=Stand%20Oil%20Seongsu%20Seoul",
          nmap: "https://map.naver.com/p/search/%EC%8A%A4%ED%83%A0%EB%93%9C%EC%98%A4%EC%9D%BC%20%EC%84%B1%EC%88%98",
          yt: "https://www.youtube.com/results?search_query=Stand+Oil+%E8%81%96%E6%B0%B4"
        },
        {
          id: "s3", badge: "3", short: "fwee Agit", x: 352, y: 158, scheduled: false,
          title: "fwee Agit Seongsu", tag: "唇頰彩＋吊飾",
          addr: "서울 성동구 성수이로7가길 10",
          desc: "爆紅布丁膏，滿額可自選超可愛鑰匙圈吊飾。",
          next: "步行 3 分 → Point of View",
          labelPos: [352, 186], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=fwee%20Agit%20Seongsu",
          nmap: "https://map.naver.com/p/search/%ED%93%8C%20%EC%95%84%EC%A7%80%ED%8A%B8%20%EC%84%B1%EC%88%98",
          yt: "https://www.youtube.com/results?search_query=fwee+Agit+%E8%81%96%E6%B0%B4"
        },
        {
          id: "s4", badge: "4", short: "Point of View", x: 274, y: 88, scheduled: false,
          title: "Point of View", tag: "文具選品控",
          addr: "서울 성동구 연무장길 18",
          desc: "3 層樓歐風復古文具、手帳與質感擺件選品店。",
          next: "步行 4 分 → TAMBURINS",
          labelPos: [274, 62], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=Point%20of%20View%20Seongsu%20Seoul",
          nmap: "https://map.naver.com/p/search/%ED%8F%AC%EC%9D%B8%ED%8A%B8%EC%98%A4%EB%B8%8C%EB%B7%B0%20%EC%84%B1%EC%88%98",
          yt: "https://www.youtube.com/results?search_query=Point+of+View+%E8%81%96%E6%B0%B4"
        },
        {
          id: "s5", badge: "5", short: "TAMBURINS", x: 194, y: 146, scheduled: false,
          title: "TAMBURINS ＆ Dior", tag: "香氛＋建築",
          addr: "서울 성동구 연무장5길 8",
          desc: "廢墟風旗艦試香＆護手霜，順拍旁邊 Dior 聖水玻璃屋。",
          next: "步行 10 分 → HAUS NOWHERE",
          labelPos: [194, 174], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=TAMBURINS%20Seongsu%20Flagship",
          nmap: "https://map.naver.com/p/search/%ED%83%AC%EB%B2%84%EB%A6%B0%EC%A6%88%20%EC%84%B1%EC%88%98",
          yt: "https://www.youtube.com/results?search_query=TAMBURINS+%E8%81%96%E6%B0%B4"
        },
        {
          id: "s6", badge: "★", short: "HAUS NOWHERE", x: 88, y: 162, scheduled: true,
          title: "HAUS NOWHERE SEOUL", tag: "12:30 必逛",
          addr: "서울 성동구 뚝섬로 433",
          desc: "Gentle Monster × Tamburins × Nudake 未來感空間，免費免預約。",
          next: "14:30 🚕 計程車 15 分 → 漢南洞",
          labelPos: [98, 138], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=HAUS%20NOWHERE%20Seoul%20433%20Ttukseom-ro%20Seongdong-gu",
          nmap: "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%84%B1%EB%8F%99%EA%B5%AC%20%EB%9A%9D%EC%84%AC%EB%A1%9C%20433%20%ED%95%98%EC%9A%B0%EC%8A%A4%20%EB%85%B8%EC%9B%A8%EC%96%B4",
          yt: "https://www.youtube.com/results?search_query=HAUS+NOWHERE+%E8%81%96%E6%B0%B4+Seoul"
        }
      ]
    },
    hannam: {
      id: "hannam",
      tabLabel: "👗 漢南洞路線 (15:00–16:45)",
      subtitle: "高點 → 下坡順逛省腳力不爬坡｜喝完 AUFGLET 走去漢江鎮站搭往金豬食堂",
      tip: "計程車請司機直接停在高點「梨泰院路」開始往下坡逛；首爾巷弄導航請優先使用 Naver Map。",
      roads: [
        { d: "M 20 66 L 660 66", label: "梨泰院路 이태원로（高點主幹道）", lx: 220, ly: 30 },
        { d: "M 20 198 L 660 198", label: "大使館路 대사관로（低點平路）", lx: 340, ly: 222 },
        { d: "M 210 66 L 370 198", label: "", lx: 0, ly: 0 }
      ],
      landmarks: [
        { x: 652, y: 26, text: "↓ 梨泰院路54街（下坡順逛）", anchor: "end" },
        { x: 30, y: 222, text: "🚕 計程車下車點", anchor: "start" }
      ],
      stops: [
        {
          id: "h1", badge: "1", short: "Nonfiction/Marithé", x: 102, y: 88, scheduled: false,
          title: "Nonfiction ＆ Marithé", tag: "香氛＋潮牌",
          addr: "서울 용산구 이태원로 242 / 229",
          desc: "從高點輕鬆開逛：質感木質調香氛＋草寫 Logo 大學T／毛帽。",
          next: "下坡 3 分 → Rockfish",
          labelPos: [108, 120], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=Nonfiction%20Hannam%20Seoul",
          nmap: "https://map.naver.com/p/search/%EB%85%BC%ED%94%BD%EC%85%98%20%ED%95%9C%EB%82%A8",
          yt: "https://www.youtube.com/results?search_query=Nonfiction+Marithe+%E6%BC%A2%E5%8D%97"
        },
        {
          id: "h2", badge: "2", short: "Rockfish", x: 204, y: 126, scheduled: false,
          title: "Rockfish Weatherwear", tag: "瑪麗珍／雪靴",
          addr: "서울 용산구 이태원로54길 58-26",
          desc: "1–3 樓超好買，冬天推薦羊毛保暖靴與緞帶瑪麗珍鞋。",
          next: "隔壁 1 分 → Mardi",
          labelPos: [204, 156], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=Rockfish%20Weatherwear%20Hannam",
          nmap: "https://map.naver.com/p/search/%EB%9D%BD%ED%94%BC%EC%89%AC%EC%9B%A8%EB%8D%94%EC%9B%A8%EC%96%B4%20%ED%95%9C%EB%82%A8",
          yt: "https://www.youtube.com/results?search_query=Rockfish+Weatherwear+%E6%BC%A2%E5%8D%97"
        },
        {
          id: "h3", badge: "3", short: "Mardi", x: 288, y: 88, scheduled: false,
          title: "Mardi Mercredi 旗艦", tag: "小雛菊代表",
          addr: "서울 용산구 이태원로54길 58",
          desc: "經典小雛菊衛衣、針織與童裝，款式最齊全。",
          next: "步行 3 分 → Depound",
          labelPos: [288, 60], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=Mardi%20Mercredi%20Hannam%20Flagship",
          nmap: "https://map.naver.com/p/search/%EB%A7%88%EB%A5%B4%EB%94%94%EB%A9%94%ED%81%AC%EB%A5%B4%EB%94%94%20%ED%95%9C%EB%82%A8",
          yt: "https://www.youtube.com/results?search_query=Mardi+Mercredi+%E6%BC%A2%E5%8D%97"
        },
        {
          id: "h4", badge: "★", short: "Depound", x: 362, y: 152, scheduled: true,
          title: "Depound 漢南展間", tag: "15:00 必逛",
          addr: "서울 용산구 대사관로5길 14",
          desc: "法式簡約美學！必看泰迪熊雙面包、麂皮包與小羊吊飾。",
          next: "步行 3 分 → Emis",
          labelPos: [362, 180], anchor: "middle",
          gmap: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJdedAJwCjfDURzc9HcCK30GM",
          nmap: "https://map.naver.com/p/search/%EB%93%9C%ED%8C%8C%EC%9A%B4%EB%93%9C%20%ED%95%9C%EB%82%A8%20%EC%87%BC%EB%A3%B8",
          yt: "https://www.youtube.com/results?search_query=Depound+%E6%BC%A2%E5%8D%97"
        },
        {
          id: "h5", badge: "5", short: "Emis", x: 458, y: 174, scheduled: false,
          title: "Emis 漢南旗艦", tag: "老帽／印花包",
          addr: "서울 용산구 대사관로 36",
          desc: "韓星私服愛牌，棒球帽色系超多、尼龍包輕巧好裝。",
          next: "步行 3 分 → AUFGLET",
          labelPos: [458, 146], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=Emis%20Hannam%20Flagship%20Store",
          nmap: "https://map.naver.com/p/search/%EC%9D%B4%EB%AF%B8%EC%8A%A4%20%ED%95%9C%EB%82%A8",
          yt: "https://www.youtube.com/results?search_query=Emis+%E6%BC%A2%E5%8D%97"
        },
        {
          id: "h6", badge: "★", short: "AUFGLET", x: 528, y: 112, scheduled: true,
          title: "AUFGLET 漢南店", tag: "16:00 必吃",
          addr: "서울 용산구 이태원로54가길 20",
          desc: "可朗芙始祖！點香草冰淇淋可朗芙歇腳補充體力。",
          next: "16:45 步行 6 分 → 漢江鎮站",
          labelPos: [528, 142], anchor: "middle",
          gmap: "https://www.google.com/maps/search/?api=1&query=AUFGLET%20Hannam%2020%20Itaewon-ro%2054ga-gil%20Yongsan-gu%20Seoul",
          nmap: "https://map.naver.com/p/search/%EC%95%84%EC%9A%B0%ED%94%84%EA%B8%80%EB%A0%9B%20%ED%95%9C%EB%82%A8",
          yt: "https://www.youtube.com/results?search_query=AUFGLET+%E6%BC%A2%E5%8D%97+%E5%8F%AF%E6%9C%97%E8%8A%99"
        },
        {
          id: "h7", badge: "終", short: "漢江鎮站", x: 612, y: 66, scheduled: true,
          title: "漢江鎮站 → 金豬食堂", tag: "16:45 搭地鐵",
          addr: "6號線 한강진역 → 약수역 (2站)",
          desc: "搭 6 號線僅 2 站到藥水站，預計 17:00 抽金豬食堂號碼牌！",
          next: "抵達 Day 3 晚餐",
          labelPos: [612, 96], anchor: "middle",
          gmap: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJFRmIDRGjfDUR2nv7h8qMx2Y",
          nmap: "https://map.naver.com/p/search/%EA%B8%88%EB%8F%BC%EC%A7%80%EC%8B%9D%EB%8B%B9",
          yt: "https://www.youtube.com/results?search_query=%E9%A6%96%E7%88%BE+%E9%87%91%E8%B1%AC%E9%A3%9F%E5%A0%82"
        }
      ]
    }
  }
};

// 全球真如苑地點資料庫：以「海外皈依處地點.xls」為準（2026-12-10，共 31 筆，依表格 NO 排序）
// 表格以外的地點、舊的名稱與官網地址都已刪除。要增刪地點，照表格改這個檔案即可，不用動 script.js。
//   name      表格「地點」欄的中文：顯示在棋盤格子上和彈窗
//   en        表格「地點」欄的英文：顯示在彈窗中文名稱下方
//   short     棋盤格子上的名稱（跟 name 相同）
//   country / flag / continent：國家、國旗、洲別（遊戲用：每局各洲至少抽一格、同一國最多兩格）
//   kind      hq 日本本部 / temple 精舍 / mission 佈教所
//   required  true = 每局一定出現在棋盤上
//   mapll     表格 Google 地圖連結裡的座標（緯度,經度），地圖小視窗用這個釘點
//   maplink   表格的 Google 地圖連結，地圖小視窗「在 Google 地圖開啟」用
//   img       照片檔（temples/ 資料夾）
//   intro     介紹文字（段落用 \n 分隔，沒有就省略）
const TEMPLE_LIST = [
  // 1
  { name: "台灣台北", en: "Taipei, Taiwan", short: "台灣台北", country: "臺灣", flag: "🇹🇼", continent: "亞洲", kind: "temple",
    mapll: "25.0821035,121.5610620",
    maplink: "https://maps.app.goo.gl/uT2TyKMGmmAsCP5C6",
    img: "temples/tw-taipei.webp",
    intro: "1966年11月15日雙親第一次踏上臺灣土地，林錦東先生贈送「顯揚真如教義錦旗」\n1971年教主再度到臺灣尋教\n1985年9月8日外雙溪真如苑臺灣落慶，由繼主主持。\n2004年11月19日真如苑臺灣本部落慶，海外首度濟攝護摩有舞龍舞獅及原住民跳舞，海外首次安奉三輪身佛祖。\n2026年師父新尊像今年也來到臺灣唷！" },
  // 2
  { name: "台灣中壢", en: "Zhongli, Taiwan", short: "台灣中壢", country: "臺灣", flag: "🇹🇼", continent: "亞洲", kind: "mission",
    mapll: "24.9573118,121.2250255",
    maplink: "https://maps.app.goo.gl/gH4ijxtpgUfD3ryq9",
    img: "temples/tw-zhongli.webp",
    intro: "2007年6月17日開所" },
  // 3
  { name: "台灣台中", en: "Taichung, Taiwan", short: "台灣台中", country: "臺灣", flag: "🇹🇼", continent: "亞洲", kind: "mission",
    mapll: "24.1522112,120.6687526",
    maplink: "https://maps.app.goo.gl/u88YknuGo8JbPvkr9",
    img: "temples/tw-taichung.webp",
    intro: "1995年11月9日四川路舊佈教所開所，由真玲女士主持\n2001年7月7日臺灣大道新佈教所開所" },
  // 4
  { name: "台灣高雄", en: "Kaohsiung, Taiwan", short: "台灣高雄", country: "臺灣", flag: "🇹🇼", continent: "亞洲", kind: "mission",
    mapll: "22.6133062,120.3051101",
    maplink: "https://maps.app.goo.gl/vRyRYVLqN9C725aNA",
    img: "temples/tw-kaohsiung.webp",
    intro: "2001年4月15日設立高雄佈教所\n2007年1月14日遷至中正三路\n2019年4月中山二路新佈教所啟用" },
  // 5
  { name: "台灣花蓮", en: "Hualien, Taiwan", short: "台灣花蓮", country: "臺灣", flag: "🇹🇼", continent: "亞洲", kind: "mission",
    mapll: "23.9784128,121.6051537",
    maplink: "https://maps.app.goo.gl/AAMej9M5zWGWjS1t9" },
  // 6
  { name: "台灣雲林", en: "Yunlin, Taiwan", short: "台灣雲林", country: "臺灣", flag: "🇹🇼", continent: "亞洲", kind: "mission",
    mapll: "23.5683527,120.3021191",
    maplink: "https://maps.app.goo.gl/2cCtWtdD7tJm9DA28" },
  // 7
  { name: "應現院", en: "Ogen'in", short: "應現院", country: "日本", flag: "🇯🇵", continent: "亞洲", kind: "hq",
    mapll: "35.7173771,139.4154583",
    maplink: "https://maps.app.goo.gl/SJoLfs9UPpzFX8YE9?g_st=il",
    img: "temples/jp-ogen.webp",
    intro: "2006年4月2日恆明湧祥之舍應現院落慶\n瑞教：「佛舍莊嚴的真意是，將轉法輪之光，由自己的周遭傳送出去，遍及地球，所有宗教、語言的人都得以安頓身心，實際感受就度的常樂世界。」" },
  // 8
  { name: "總本部", en: "Shinnyo-en Oyasono", short: "總本部", country: "日本", flag: "🇯🇵", continent: "亞洲", kind: "hq",
    mapll: "35.6961885,139.4048811",
    maplink: "https://maps.app.goo.gl/udtBrBsZDauRD9bF7?g_st=ic",
    img: "temples/jp-oyasono.webp",
    intro: "1938年開基\n1938年2月15日決定在立川站南口建立精舍\n1968年11月3日發祥第一精舍落慶（供奉涅槃尊像）\n1979年3月26日發祥第二精舍落慶（供奉十一面觀世音菩薩）" },
  // 9
  { name: "重建真澄寺 接心道場", en: "Old Shinchoji & the Sesshin Training Hall", short: "重建真澄寺 接心道場", country: "日本", flag: "🇯🇵", continent: "亞洲", kind: "hq",
    mapll: "35.6965690,139.4035333",
    maplink: "https://maps.app.goo.gl/76ZmFEBvrjJ6xM1T8?g_st=ic" },
  // 10
  { name: "友心院", en: "The Yushin Center", short: "友心院", country: "日本", flag: "🇯🇵", continent: "亞洲", kind: "hq",
    mapll: "35.6858125,139.7425210",
    maplink: "https://maps.app.goo.gl/2nhtUAvfHT8Usr4p8",
    img: "temples/jp-yushin.webp",
    intro: "2012年10月13日落慶入佛開眼\n位於半藏門站4號出口，真如苑的大門" },
  // 11
  { name: "慧燈院", en: "Etoin", short: "慧燈院", country: "日本", flag: "🇯🇵", continent: "亞洲", kind: "hq",
    mapll: "35.6956370,139.4048608",
    maplink: "https://maps.app.goo.gl/DyWhYkKWwW3qqztW7?g_st=ic",
    img: "temples/jp-keitoin.webp" },
  // 12
  { name: "韓國首爾", en: "Seoul, South Korea", short: "韓國首爾", country: "韓國", flag: "🇰🇷", continent: "亞洲", kind: "temple",
    mapll: "37.5426875,126.9688281",
    maplink: "https://goo.gl/maps/iRBJLj9sCnk5U8d66?g_st=ac",
    img: "temples/kr-seoul.webp",
    intro: "2002年選定地點\n2024年10月20日落成開光明" },
  // 13
  { name: "韓國釜山", en: "Busan, South Korea", short: "韓國釜山", country: "韓國", flag: "🇰🇷", continent: "亞洲", kind: "temple",
    mapll: "35.1893625,129.0852031",
    maplink: "https://maps.app.goo.gl/6TCsFaXU62tidLid9",
    img: "temples/kr-busan.webp",
    intro: "2009年選定地點\n2024年10月20日落成開光明" },
  // 14
  { name: "香港", en: "Hongkong", short: "香港", country: "香港", flag: "🇭🇰", continent: "亞洲", kind: "temple",
    mapll: "22.2819266,114.1920769",
    maplink: "https://maps.app.goo.gl/6GVugmX7zufMihyeA",
    img: "temples/hk-hongkong.webp",
    intro: "1998年真如苑香港落慶\n2025年6月15日新精舍落慶開光明" },
  // 15
  { name: "新加坡", en: "Singapore", short: "新加坡", country: "新加坡", flag: "🇸🇬", continent: "亞洲", kind: "temple",
    mapll: "1.3219657,103.9054792",
    maplink: "https://maps.app.goo.gl/2g2RzqyDZgdSWx5k7",
    img: "temples/sg-singapore.webp",
    intro: "1994年由真如繼主擔任導師建立真如苑新加坡\n2006年11月12日新精舍落慶入佛開眼\n2025年6月28日新精舍翻修圓滿完成" },
  // 16
  { name: "斯里蘭卡", en: "Sri Lanka", short: "斯里蘭卡", country: "斯里蘭卡", flag: "🇱🇰", continent: "亞洲", kind: "temple",
    mapll: "6.8938051,79.8832417",
    maplink: "https://maps.app.goo.gl/BmEZx9hW6TuGKZC3A",
    img: "temples/lk-kotte.webp",
    intro: "2025年9月7日落慶開光明\n斯里蘭卡約七成國民皆為佛教徒，是典型的上座部佛教國度。回顧苑史，1984年，斯里蘭卡佛教界曾贈送佛舍利予教苑，自此展開長期的宗教交流。1987年，教苑於斯里蘭卡設立蘭卡幼兒園，這也是教苑最早的海外社會公益活動之一。多年來，教苑持續與上座部佛教交流、推動公益的努力中，迎來了1998年集會所的開設。隨著舊精舍日漸老舊，遂決定建立新精舍，並附設蘭卡幼兒園。當地信徒懷著報恩之心，為回應所領受之慈悲心，在上座部佛教的國度中努力弘揚教法，在度眾超過700人的真誠中，迎來了這場落成法會。" },
  // 17
  { name: "泰國", en: "Thailand", short: "泰國", country: "泰國", flag: "🇹🇭", continent: "亞洲", kind: "temple",
    mapll: "13.7253503,100.5762018",
    maplink: "https://maps.app.goo.gl/R4GGJzDeYD8sK6HKA",
    img: "temples/th-bangkok.webp",
    intro: "2000年11月18日落慶入佛開眼\n1966年真如雙親首次前往海外就是到泰國。" },
  // 18
  { name: "澳洲", en: "Australia", short: "澳洲", country: "澳洲", flag: "🇦🇺", continent: "大洋洲", kind: "temple",
    mapll: "-33.8223511,151.1716310",
    maplink: "https://maps.app.goo.gl/zzevmrjhaWEK4xXu9",
    img: "temples/au-sydney.webp",
    intro: "1999年南半球第一個皈依處落成\n2015年11月22日研修「立教80年開白南半球濟攝星供」" },
  // 19
  { name: "法國", en: "France", short: "法國", country: "法國", flag: "🇫🇷", continent: "歐洲", kind: "temple",
    mapll: "48.8854425,2.3021065",
    maplink: "https://maps.app.goo.gl/GLQ3K3xVAxVAnLYx5",
    img: "temples/fr-paris.webp",
    intro: "1985年10月歐洲第一個皈依處真如苑巴黎（帕西區16區）\n1997年搬至安培大道（17區）\n2003年6月27日、28日於沙堂研修齊燈大護摩供。\n2007年9月30日於新凱旋門舉行「濟攝會 世界和平祈念法會」\n2017年4月29日全面改裝，迎接第三次入佛開眼法會" },
  // 20
  { name: "義大利", en: "Italy", short: "義大利", country: "義大利", flag: "🇮🇹", continent: "歐洲", kind: "temple",
    mapll: "45.4524509,9.2062784",
    maplink: "https://maps.app.goo.gl/R4EGeU3E5YgHKvPb9",
    img: "temples/it-milan.webp",
    intro: "1999年10月落慶\n2006年9月23日海外首度秋季彼岸會" },
  // 21
  { name: "德國慕尼黑", en: "Munich, Germany", short: "德國慕尼黑", country: "德國", flag: "🇩🇪", continent: "歐洲", kind: "temple",
    mapll: "48.0829408,11.5387450",
    mapq: "Shinnyo-en München, Heilmannstraße 11c, 81479 München, Germany",
    maplink: "https://www.google.com/maps/search/?api=1&query=Heilmannstra%C3%9Fe+11c%2C+81479+M%C3%BCnchen",
    img: "temples/de-munich.webp",
    intro: "2000年10月15日由繼主擔任導師落慶入佛" },
  // 22
  { name: "德國漢堡", en: "Hamburg, Germany", short: "德國漢堡", country: "德國", flag: "🇩🇪", continent: "歐洲", kind: "temple",
    mapll: "53.5643079,9.9921190",
    maplink: "https://maps.app.goo.gl/YLkwxMQWk3rHyM1X6",
    img: "temples/de-hamburg.webp",
    intro: "2007年5月13日涅槃尊像奉安法會" },
  // 23
  { name: "比利時", en: "Belgium", short: "比利時", country: "比利時", flag: "🇧🇪", continent: "歐洲", kind: "temple",
    mapll: "50.8396472,4.3838379",
    maplink: "https://maps.app.goo.gl/SqJZdk1EsSoSNwJK6",
    img: "temples/be-brussels.webp",
    intro: "2011年落慶\n佛前位在三樓，一般每天都要供佛水跟佛飯，但真如繼主當時說可以依照地方調整，所以在比利時改成供黑咖啡跟可麗露（有時候是可頌）。" },
  // 24
  { name: "英國", en: "United Kingdom", short: "英國", country: "英國", flag: "🇬🇧", continent: "歐洲", kind: "temple",
    mapll: "51.3794224,-0.3167463",
    maplink: "https://maps.app.goo.gl/TGspiG2UUktzfXWf9",
    img: "temples/gb-london.webp",
    intro: "1998年海外首次齊燈護摩" },
  // 25
  { name: "美國舊金山", en: "San Francisco, USA", short: "美國舊金山", country: "美國", flag: "🇺🇸", continent: "北美洲", kind: "temple",
    mapll: "37.4547013,-122.2606230",
    maplink: "https://maps.app.goo.gl/sWoSpP6DaA4gkJFMA",
    img: "temples/us-hq.webp",
    intro: "2008年5月18日落慶" },
  // 26
  { name: "美國洛杉磯", en: "Los Angeles, USA", short: "美國洛杉磯", country: "美國", flag: "🇺🇸", continent: "北美洲", kind: "temple",
    mapll: "33.9002749,-117.8181853",
    maplink: "https://maps.app.goo.gl/WPQWwwt8qdo43dDQ6",
    img: "temples/us-la.webp",
    intro: "1990年10月25日舊精舍落慶\n2006年10月22日新精舍落慶\n洛杉磯為西海岸最大的城市，有好萊塢及道奇體育場。" },
  // 27
  { name: "美國西雅圖", en: "Seattle, USA", short: "美國西雅圖", country: "美國", flag: "🇺🇸", continent: "北美洲", kind: "temple",
    mapll: "47.4359113,-122.3284554",
    maplink: "https://maps.app.goo.gl/2j4tGWvpshYPDgKY9",
    img: "temples/us-seattle.webp",
    intro: "2002年9月7日落慶\n1980年代，西雅圖的青年須開車15小時前往瑪莉娜精舍。" },
  // 28
  { name: "美國紐約", en: "New York, USA", short: "美國紐約", country: "美國", flag: "🇺🇸", continent: "北美洲", kind: "temple",
    mapll: "41.0250666,-73.7413717",
    maplink: "https://maps.app.goo.gl/AQ1w37DGRCin9H7Z6",
    img: "temples/us-newyork.webp",
    intro: "1994年6月18日落慶入佛開眼\n海外第一座從購買土地、舉行地鎮祭，再經上樑儀式後建造的真如佛舍，佛前的緞帳印有自由女神像及曼哈頓的建築群。\n當時僅有5位經親，目前已有17位經親。" },
  // 29
  { name: "美國芝加哥", en: "Chicago, USA", short: "美國芝加哥", country: "美國", flag: "🇺🇸", continent: "北美洲", kind: "temple",
    mapll: "41.9936409,-87.9974699",
    maplink: "https://maps.app.goo.gl/jjZyMZqvuqvVnL6X6",
    img: "temples/us-chicago.webp",
    intro: "2001年9月8日落慶\n1970年北美開教之旅，為教主與繼主接機的即是芝加哥的信徒一家人，從少數教徒開始持續舉行家庭集會，1995年芝加哥佈教所開所，開始接心修行，也有英文母語人士加入事務局服務，最終連結至2001年的精舍落成慶典。外型設計得像鳳凰之翼。落慶後3天發生911恐怖攻擊事件。" },
  // 30
  { name: "美國夏威夷", en: "Hawaii, USA", short: "美國夏威夷", country: "美國夏威夷", flag: "🇺🇸", continent: "大洋洲", kind: "temple",
    mapll: "21.2952327,-157.8250740",
    maplink: "https://maps.app.goo.gl/tiDRd75kRJ8XjtGa6",
    img: "temples/us-hawaii-honolulu.webp",
    intro: "1973年5月13日落成入佛開眼\n布哇真如苑建立不久，法會日的參加者已經多到難以進入的狀態，背後的原因是當地教徒將一如之道及朝暮課誦親手翻譯成英文版，努力傳達教法，最終在檀香山迎來現在的歸依處「真如苑夏威夷」。" },
  // 31
  { name: "巴西", en: "Brazil", short: "巴西", country: "巴西", flag: "🇧🇷", continent: "南美洲", kind: "temple",
    mapll: "-23.5660733,-46.6457182",
    maplink: "https://maps.app.goo.gl/Dretk88fEvfTbaJg9",
    img: "temples/br-saopaulo.webp",
    intro: "2026年8月22日落慶開光明\n巴西當地有龐大的日裔移民社會與多元宗教文化，真如苑於2003年10月19日正式在聖保羅市（Paraíso 區）設立巴西精舍。\n南美樞紐：精舍內部的法會全面提供葡萄牙語翻譯，近年更成功吸引大批對禪修感興趣的巴西本土居民。它也是南美洲信眾的聯絡核心，並在苑主2014年9月14日前往祕魯庫斯特濟攝護摩法會時，扮演了關鍵的籌備與動員角色。\n從日本搭飛機需耗時24個小時，從日本經由紐約，越過赤道，通過亞馬遜雨林才抵達。" },
];

// @ts-check
/**
 * 藝人別名歸納表。
 *
 * 同一位藝人在不同音樂祭可能寫成不同名稱（中英並列、加團名後綴、標點差異…），
 * 這個檔案把它們歸納成同一位，讓「藝人統計」能正確累計次數。
 *
 * 每一組：
 *   - canonical：要顯示出來的正式名稱（通常挑資訊最完整的那個）。
 *   - aliases：其他會出現的寫法。
 *
 * 比對前系統會自動處理掉這些差異，所以「不用」列進來：
 *   - 頭尾／多餘空白
 *   - 結尾的地區標籤，例如 "milet [JP]"、"Se So Neon (KR)"（會被視為同一位）
 *
 * 注意：合作場次（含 "ft." / "feat."）刻意「不」歸併到主團，
 * 因為那通常是不同的演出組合；若要視為同一位再自行加入。
 *
 * @typedef {{ canonical: string, aliases: string[] }} ArtistAliasGroup
 * @type {ArtistAliasGroup[]}
 */
export const ARTIST_ALIASES = [
  { canonical: '康士坦的變化球 KST', aliases: ['康士坦的變化球'] },
  { canonical: '椅子樂團 The Chairs', aliases: ['椅子樂團'] },
  { canonical: '馬克 SAVAGE.M', aliases: ['馬克'] },
  { canonical: '忘憂水 WonderWater', aliases: ['忘憂水'] },
  { canonical: 'Crispy脆樂團', aliases: ['Crispy 脆樂團', '脆樂團'] },
  { canonical: '庸俗救星 Vulgar Savior', aliases: ['庸俗救星'] },
  { canonical: '芒果醬 Mango Jump', aliases: ['芒果醬'] },
  { canonical: '甜約翰 Sweet John', aliases: ['甜約翰'] },
  { canonical: '怕胖團 PAPUN BAND', aliases: ['怕胖團'] },
  { canonical: '滅火器 Fire EX.', aliases: ['滅火器'] },
  { canonical: '美秀集團 Amazing Show', aliases: ['美秀集團'] },
  { canonical: '公館青少年GGteens', aliases: ['公館青少年'] },
  { canonical: '普通隊長 Captain Ordinary', aliases: ['普通隊長'] },
  { canonical: '鄭宜農 Enno Cheng', aliases: ['鄭宜農'] },
  { canonical: '隨性 Random', aliases: ['隨性Random', '隨性'] },
  { canonical: '黃宇寒 Han', aliases: ['黃宇寒'] },
  { canonical: '傻子與白痴 Fool and Idiot', aliases: ['傻子與白痴'] },
  { canonical: '無妄合作社 No-nonsense Collective', aliases: ['無妄合作社'] },
  { canonical: '白安 Ann', aliases: ['白安'] },
  { canonical: '烈鷹 LieYing', aliases: ['烈鷹'] },
  { canonical: '粗大Band Thick Big Band', aliases: ['粗大 Band', '粗大Band'] },
  { canonical: '青虫aoi', aliases: ['青虫 aoi'] },
  { canonical: '共振效應 Resonance Effect', aliases: ['共振效應', '比賽10 - 共振效應'] },
  { canonical: '帕崎拉 PACHILA', aliases: ['帕崎拉'] },
  { canonical: '持修 Chih Siou', aliases: ['持修'] },
  { canonical: '葛西瓦Kasiwa', aliases: ['葛西瓦'] },
  { canonical: '黃子軒與山平快 ZiXuan & Slow Train', aliases: ['黃子軒與山平快'] },
  { canonical: '果汁 Juice Boy', aliases: ['Juice Boy'] },
  { canonical: 'C.Holly', aliases: ['C Holly'] },
  // 比對不分大小寫，但沒列進來的話會各自保留原本的大小寫而分成兩位
  { canonical: '陳嫺靜 Hsien Ching', aliases: ['陳嫺靜 HSIEN CHING'] },
  { canonical: 'DJ 賴皮 MR.SKIN', aliases: ['DJ 賴皮 MR. SKIN', 'DJ 賴皮 MR.SKIN | 國語作業簿'] },
  { canonical: '宅邦戰隊 OTAKUNI', aliases: ['宅邦戰隊 OTAKUNI 學園祭'] },
  { canonical: '宇宙人', aliases: ['宇宙人 006 分享場 Cosmos People 006'] },
  { canonical: '爵犬 Joe Trane', aliases: ['爵犬 Joe Trane Timberland Booth PARADE 踢不爛大遊行'] },
  // 比賽場次：名稱帶「比賽N - 」前綴，歸回樂團本名
  { canonical: '來者何人 Whoou!', aliases: ['比賽1 - 來者何人 Whoou!'] },
  { canonical: 'Soul Sorry', aliases: ['比賽3 - Soul Sorry'] },
  { canonical: '腦體馬戲團 circusbraintly', aliases: ['腦體馬戲團'] },
  { canonical: '頂加集會 M.L.C', aliases: ['頂加集會', '比賽2 - 頂加集會 M.L.C'] },
  { canonical: '應聲倒地', aliases: ['比賽6 - 應聲倒地'] },
  { canonical: 'The Broken Flowers 碎紙花', aliases: ['碎紙花'] },
  { canonical: '旅人 Traveller', aliases: ['旅人'] },
  { canonical: '畫室 The WLTZ', aliases: ['畫室'] },
  { canonical: 'イルカポリス海豚刑警', aliases: ['海豚刑警', 'イルカポリス 海豚刑警'] },
  { canonical: 'Jazzweed.芥子草', aliases: ['比賽7 - Jazzweed.芥子草'] },
];

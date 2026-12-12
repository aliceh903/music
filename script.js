/**
 * 古典鋼琴家典藏巡禮 - 資料庫與互動邏輯
 * 整合《古典音樂作曲家.pdf》與巴洛克至印象派鋼琴文獻典藏
 */
const MAESTROS = [
  {
    id: "bach",
    era: "Baroque",
    nameZh: "約翰·塞巴斯蒂安·巴赫",
    nameEn: "Johann Sebastian Bach",
    years: "1685 – 1750",
    epithet: "西方音樂之父 · 複音音樂巔峰",
    quote: "「鍵盤演奏並不困難，你只需在正確的時間按下正確的琴鍵，樂器自己就會演奏。」",
    bio: "巴赫是巴洛克時期最偉大的德國作曲家與管風琴、大鍵琴大師。他將對位法與賦格藝術推向極致，為鍵盤樂器確立了十二平均律的現代調律基礎。其鍵盤作品結構嚴謹深邃，不僅是後世鋼琴家的必修聖經，也深深滋養了蕭邦、舒曼與貝多芬的創作靈魂。",
    masterpieces: [
      {
        title: "《平均律鋼琴曲集》（第一、二冊）",
        opus: "BWV 846 – 893",
        note: "包含全部二十四個大小調的前奏曲與賦格，被譽為鋼琴文獻的《舊約聖經》。"
      },
      {
        title: "《郭德堡變奏曲》",
        opus: "BWV 988",
        note: "以一首詠嘆調為核心展開三十段變奏，兼具精密對位結構與深沉冥想詩意。"
      },
      {
        title: "《義大利協奏曲》",
        opus: "BWV 971",
        note: "僅以單台雙層鍵盤模擬管弦樂團與獨奏的協奏對比，明朗輝煌。"
      }
    ]
  },
  {
    id: "scarlatti",
    era: "Baroque",
    nameZh: "多梅尼科·斯卡拉蒂",
    nameEn: "Domenico Scarlatti",
    years: "1685 – 1757",
    epithet: "現代鍵盤技巧先驅",
    quote: "「大自然賦予我十根手指，我便要讓每一根手指在鍵盤上自由飛舞。」",
    bio: "生於義大利拿坡里、長年服務於西班牙與葡萄牙宮廷的鍵盤大師。他創作了五百五十五首單樂章鍵盤奏鳴曲，大膽運用雙手交叉、快速同音輪指、大跳與模仿西班牙吉他撥弦的和聲色彩，為現代鋼琴演奏技巧奠定重要基石。",
    masterpieces: [
      {
        title: "D 小調鍵盤奏鳴曲",
        opus: "K. 141 / L. 422",
        note: "以疾風驟雨般的同音反覆技巧聞名，宛如西班牙吉他的熱烈撥奏。"
      },
      {
        title: "E 大調鍵盤奏鳴曲",
        opus: "K. 380 / L. 23",
        note: "典雅明朗的宮廷進行曲風格，展現清晰剔透的巴洛克織體。"
      },
      {
        title: "B 小調鍵盤奏鳴曲",
        opus: "K. 27 / L. 449",
        note: "交織雙手交叉與深情歌唱旋律，富於戲劇張力。"
      }
    ]
  },
  {
    id: "haydn",
    era: "Classical",
    nameZh: "法蘭茲·約瑟夫·海頓",
    nameEn: "Franz Joseph Haydn",
    years: "1732 – 1809",
    epithet: "維也納古典樂派奠基人 · 海頓爸爸",
    quote: "「我與世隔絕，沒有人能干擾或折磨我，因此我不得不變得原創。」",
    bio: "出生於奧地利羅勞村，是維也納古典樂派第一位代表人物與器樂主調創始人。海頓將奏鳴曲式從鋼琴發展至弦樂重奏與交響曲，音樂風格幽默、明快且富含超脫的抒情色彩，晚年更融合莫札特的優雅與韓德爾的莊嚴，開啟古典時期的黃金時代。",
    masterpieces: [
      {
        title: "降 E 大調第 52 號鋼琴奏鳴曲",
        opus: "Hob. XVI:52",
        note: "海頓規模最宏偉的晚期鋼琴奏鳴曲，和聲大膽且具有交響曲般的氣魄。"
      },
      {
        title: "F 小調鋼琴變奏曲",
        opus: "Hob. XVII:6",
        note: "雙主題交替變奏傑作，深刻流露海頓晚年內斂而真摯的哀思。"
      },
      {
        title: "D 大調第 11 號鋼琴協奏曲",
        opus: "Hob. XVIII:11",
        note: "終樂章採用活潑的〈匈牙利風格輪旋曲〉，充滿機智與活力。"
      }
    ]
  },
  {
    id: "mozart",
    era: "Classical",
    nameZh: "沃夫岡·阿瑪迪斯·莫札特",
    nameEn: "Wolfgang Amadeus Mozart",
    years: "1756 – 1791",
    epithet: "維也納古典樂派典範 · 曠世奇才",
    quote: "「音樂不在音符之中，而在音符之間的靜默裡。」",
    bio: "生於薩爾茲堡，自幼展現驚人音樂天賦並隨父巡演歐洲，一七八一年定居維也納展開輝煌創作生涯。莫札特的鋼琴奏鳴曲與協奏曲確立了古典主義平衡純淨的美學典範，歌唱性極強的旋律之下，蘊藏著細膩入微的戲劇靈魂。",
    masterpieces: [
      {
        title: "A 大調第 11 號鋼琴奏鳴曲（附〈土耳其進行曲〉）",
        opus: "K. 331",
        note: "第一樂章為優雅的主題變奏曲，終樂章以鮮明節奏模仿土耳其軍樂。"
      },
      {
        title: "D 小調第 20 號鋼琴協奏曲",
        opus: "K. 466",
        note: "充滿狂飆突進般的戲劇陰影，深受貝多芬推崇並為其撰寫華彩樂段。"
      },
      {
        title: "C 小調鋼琴幻想曲",
        opus: "K. 475",
        note: "自由即興的結構與深沉和聲轉折，預示了十九世紀浪漫主義的來臨。"
      }
    ]
  },
  {
    id: "beethoven",
    era: "Classical",
    nameZh: "路德維希·范·貝多芬",
    nameEn: "Ludwig van Beethoven",
    years: "1770 – 1827",
    epithet: "樂聖 · 古典集大成與浪漫先驅",
    quote: "「我要扼住命運的咽喉，它絕不能使我完全屈服。」",
    bio: "維也納古典樂派的核心巨匠，集古典主義大成並開闢浪漫主義道路。三十二首鋼琴奏鳴曲被譽為鋼琴文獻的《新約聖經》，他大幅拓展鋼琴音域、踏板共鳴與奏鳴曲式結構，將人類對命運的抗爭與崇高理想熔鑄於琴鍵之中。",
    masterpieces: [
      {
        title: "升 C 小調第 14 號鋼琴奏鳴曲《月光》",
        opus: "Op. 27, No. 2",
        note: "首樂章以持續延音踏板與三連音營造靜謐月夜意境，終樂章則如暴風雨般激昂。"
      },
      {
        title: "C 小調第 8 號鋼琴奏鳴曲《悲愴》",
        opus: "Op. 13",
        note: "莊嚴沉重的序奏與如歌的慢板形成強烈對比，展現早期浪漫英雄氣質。"
      },
      {
        title: "降 E 大調第 5 號鋼琴協奏曲《皇帝》",
        opus: "Op. 73",
        note: "開篇即以鋼琴華麗琶音宣告王者氣度，是協奏曲史上的不朽里程碑。"
      }
    ]
  },
  {
    id: "czerny",
    era: "Classical",
    nameZh: "卡爾·車爾尼",
    nameEn: "Carl Czerny",
    years: "1791 – 1857",
    epithet: "貝多芬嫡傳弟子 · 現代鋼琴教育之父",
    quote: "「唯有透過清晰、均勻且富有歌唱性的指尖訓練，技巧才能化為詩意。」",
    bio: "生於維也納，一八〇一年至一八〇三年間獲貝多芬免費悉心指導，能背奏貝多芬全部鋼琴作品，並在《鋼琴理論及演奏大全》中詳述貝多芬作品的詮釋之道。他培養出李斯特等一代宗師，創作無數練習曲，在貝多芬時代與現代鋼琴演奏之間架起關鍵橋樑。",
    masterpieces: [
      {
        title: "《鋼琴流暢練習曲》",
        opus: "Op. 299",
        note: "系統性鍛鍊音階、琶音與雙手協調度，兼具古典樂句美感。"
      },
      {
        title: "《手指靈巧練習曲》",
        opus: "Op. 740",
        note: "針對高階演奏技術設計的五十首音樂會級練習曲，為浪漫派炫技鋪路。"
      },
      {
        title: "《鋼琴理論及演奏大全》",
        opus: "Op. 500",
        note: "珍貴的十九世紀鋼琴教學文獻，詳實記錄貝多芬本人對演奏速度與表情的指導。"
      }
    ]
  },
  {
    id: "schubert",
    era: "Romantic",
    nameZh: "法蘭茲·舒伯特",
    nameEn: "Franz Schubert",
    years: "1797 – 1828",
    epithet: "歌曲之王 · 維也納早期浪漫詩人",
    quote: "「世上沒有人能真正理解另一個人的悲傷，也沒有人能真正理解另一個人的喜悅。」",
    bio: "生於維也納貧苦教員家庭，極度崇拜貝多芬。在短短三十一年的生命中創作逾一千兩百首作品，除了六百五十餘首藝術歌曲外，其鋼琴即興曲、音樂瞬間與《流浪者幻想曲》更以如歌的旋律線條與朦朧的和聲色彩，寫盡浪漫主義的孤獨與深情。",
    masterpieces: [
      {
        title: "C 大調《流浪者幻想曲》",
        opus: "D. 760 / Op. 15",
        note: "四個樂章無間斷相連並貫穿同一核心動機，啟發李斯特交響詩與單樂章奏鳴曲形式。"
      },
      {
        title: "四首即興曲",
        opus: "D. 899 / Op. 90",
        note: "融合敘事詩般的歌唱性與細膩的轉調色彩，是浪漫派性格小品的典範。"
      },
      {
        title: "降 B 大調第 21 號鋼琴奏鳴曲",
        opus: "D. 960",
        note: "生命最後歲月的天鵝之歌，低音區神祕顫音開啟通往永恆的寧靜對話。"
      }
    ]
  },
  {
    id: "chopin",
    era: "Romantic",
    nameZh: "弗里德里克·蕭邦",
    nameEn: "Frédéric Chopin",
    years: "1810 – 1849",
    epithet: "浪漫主義鋼琴詩人",
    quote: "「簡樸是藝術的最高境界；當你歷經一切繁複之後，最終呈現出來的便是簡樸。」",
    bio: "生於波蘭華沙，後定居巴黎，一生幾乎專注於鋼琴創作。他將波蘭民間馬祖卡與波蘭舞曲的節奏靈魂融入細膩的踏板音色與弹性速度（Tempo Rubato）之中，使鋼琴成為最能傾訴人類內心幽微情感的詩意樂器。",
    masterpieces: [
      {
        title: "降 E 大調夜曲",
        opus: "Op. 9, No. 2",
        note: "如歌劇美聲詠嘆調般婉轉的右手旋律，搭配柔和伴奏，盡顯沙龍浪漫情懷。"
      },
      {
        title: "G 小調第一號敘事曲",
        opus: "Op. 23",
        note: "受密茨凱維奇詩作啟發，將史詩般的戲劇敘事凝練於單樂章鋼琴曲中。"
      },
      {
        title: "C 小調練習曲《革命》",
        opus: "Op. 10, No. 12",
        note: "左手排山倒海的十六分音符奔流，傾訴對波蘭華沙起義失敗的悲憤。"
      }
    ]
  },
  {
    id: "robertschumann",
    era: "Romantic",
    nameZh: "羅伯特·舒曼",
    nameEn: "Robert Schumann",
    years: "1810 – 1856",
    epithet: "德國浪漫主義詩意靈魂 · 音樂評論家",
    quote: "「向人心靈深處送去光明，這便是藝術家的使命。」",
    bio: "生於德國茨維考，原習法律，受帕格尼尼演奏震撼後專攻音樂，並創辦《新音樂雜誌》提攜蕭邦與布拉姆斯。因手指受傷轉向作曲，他將文學想像與雙重人格（熱情奔放的弗洛雷斯坦與內省夢幻的尤瑟比烏斯）化為極具詩意的鋼琴套曲。",
    masterpieces: [
      {
        title: "《兒時情景》（含〈夢幻曲〉）",
        opus: "Op. 15",
        note: "十三首精緻短曲組成的成人追憶詩篇，〈夢幻曲〉純淨溫柔、深入人心。"
      },
      {
        title: "《狂歡節》",
        opus: "Op. 9",
        note: "以四個音符密碼串聯二十一首化裝舞會性格小品，生動描繪友人與心境。"
      },
      {
        title: "C 大調幻想曲",
        opus: "Op. 17",
        note: "獻給貝多芬紀念碑募款之作，亦是對克拉拉深情思念的浪漫宣言。"
      }
    ]
  },
  {
    id: "claraschumann",
    era: "Romantic",
    nameZh: "克拉拉·舒曼",
    nameEn: "Clara Schumann",
    years: "1819 – 1896",
    epithet: "十九世紀鋼琴女皇 · 浪漫樂派守護者",
    quote: "「有那麼一刻，我覺得自己擁有創造力，那時我便忘卻了世間一切煩憂。」",
    bio: "生於德國萊比錫，自幼隨父學習鋼琴，十一歲即登台成為聞名歐洲的音樂神童。她不僅是十九世紀最具影響力的鋼琴演奏家與教育家，首創背譜演奏貝多芬、蕭邦與舒曼作品的現代音樂會傳統，其自身創作的鋼琴協奏曲與浪漫曲亦充滿高貴典雅的詩意。",
    masterpieces: [
      {
        title: "A 小調鋼琴協奏曲",
        opus: "Op. 7",
        note: "十四歲起創作的驚人之作，巧妙以大提琴與鋼琴的深情二重奏貫穿樂章。"
      },
      {
        title: "三首浪漫曲",
        opus: "Op. 11",
        note: "旋律流暢細膩、和聲色彩豐富，展現德國浪漫派沙龍音樂的典雅氣質。"
      },
      {
        title: "羅伯特·舒曼主題變奏曲",
        opus: "Op. 20",
        note: "以丈夫作品主題譜寫的深情致敬，技巧精湛且情感真摯動人。"
      }
    ]
  },
  {
    id: "liszt",
    era: "Romantic",
    nameZh: "法蘭茲·李斯特",
    nameEn: "Franz Liszt",
    years: "1811 – 1886",
    epithet: "鋼琴之王 · 交響詩與獨奏會開創者",
    quote: "「琴鍵是我的世界，在八十八個黑白鍵之間，蘊藏著整個宇宙的管弦樂團。」",
    bio: "生於匈牙利雷汀，師承車爾尼並定居巴黎。李斯特將鋼琴演奏技巧推向無與倫比的巔峰，首創現代「鋼琴獨奏會（Recital）」與背譜演出形式，在鋼琴上創造出媲美管弦樂團的輝煌音色與戲劇張力。",
    masterpieces: [
      {
        title: "B 小調鋼琴奏鳴曲",
        opus: "S. 178",
        note: "單樂章宏偉結構融合主題變形手法，探討人性掙扎與救贖的哲學史詩。"
      },
      {
        title: "《超技練習曲》",
        opus: "S. 139",
        note: "十二首挑戰鋼琴表現力極限的標題作品，如〈鬼火〉與〈馬捷帕〉皆為傳世經典。"
      },
      {
        title: "《愛之夢》第三首（降 A 大調夜曲）",
        opus: "S. 541, No. 3",
        note: "由藝術歌曲改編而成，如歌的旋律在華麗琶音烘托下綻放熾熱深情。"
      }
    ]
  },
  {
    id: "debussy",
    era: "Impressionism",
    nameZh: "克勞德·阿希爾·德布西",
    nameEn: "Claude Achille Debussy",
    years: "1862 – 1918",
    epithet: "法國印象樂派奠基者",
    quote: "「音樂是色彩與律動的時間藝術，它應該讓人聽見風吹過樹葉與海浪的微光。」",
    bio: "生於法國聖日耳曼昂萊，深受印象派畫家莫內與象徵派詩人啟發。德布西打破傳統大小調功能與嚴格對位束縛，善用全音階、五聲音階、平行和弦與精微的延音踏板共振，在鋼琴上渲染出如水墨光影般迷離變幻的聲響色彩。",
    masterpieces: [
      {
        title: "《貝加馬斯克組曲》（含〈月光〉）",
        opus: "L. 75",
        note: "第三樂章〈月光〉以柔美朦朧的和聲泛音描繪銀白月色灑落水面的靜謐詩境。"
      },
      {
        title: "《前奏曲》（第一、二冊）",
        opus: "L. 117 / L. 123",
        note: "二十四首標題置於樂曲末尾的音響畫作，如〈沉沒的教堂〉與〈亞麻色頭髮的少女〉。"
      },
      {
        title: "《版畫》",
        opus: "L. 100",
        note: "包含〈塔〉、〈格拉納達之夜〉與〈雨中花園〉，完美展現東方五聲音階與光影筆觸。"
      }
    ]
  }
];

// =========================================
// 狀態管理 (State)
// =========================================
let currentEra = "All";
let selectedMaestroId = MAESTROS[0].id;

// =========================================
// DOM 元素參照
// =========================================
const showcaseContent = document.getElementById("showcase-content");
const maestroEraEl = document.getElementById("maestro-era");
const maestroYearsEl = document.getElementById("maestro-years");
const maestroEpithetEl = document.getElementById("maestro-epithet");
const maestroNameZhEl = document.getElementById("maestro-name-zh");
const maestroNameEnEl = document.getElementById("maestro-name-en");
const maestroQuoteEl = document.getElementById("maestro-quote");
const maestroBioEl = document.getElementById("maestro-bio");
const masterpiecesListEl = document.getElementById("masterpieces-list");

const maestroGridEl = document.getElementById("maestro-grid");
const eraTabs = document.querySelectorAll(".era-tab");

// =========================================
// 安全 DOM 渲染：主展區 (Showcase)
// =========================================
function renderShowcase(maestro, animate = true) {
  if (!maestro) return;

  const updateDOM = () => {
    maestroEraEl.textContent = maestro.era;
    maestroYearsEl.textContent = maestro.years;
    maestroEpithetEl.textContent = maestro.epithet;
    maestroNameZhEl.textContent = maestro.nameZh;
    maestroNameEnEl.textContent = maestro.nameEn;
    maestroQuoteEl.textContent = maestro.quote;
    maestroBioEl.textContent = maestro.bio;

    // 安全清空並重建作品列表 (createElement + textContent)
    while (masterpiecesListEl.firstChild) {
      masterpiecesListEl.removeChild(masterpiecesListEl.firstChild);
    }

    maestro.masterpieces.forEach((work) => {
      const li = document.createElement("li");
      li.className = "masterpiece-item";

      const headerLine = document.createElement("div");
      headerLine.className = "work-header-line";

      const titleSpan = document.createElement("span");
      titleSpan.className = "work-title";
      titleSpan.textContent = work.title;

      const opusSpan = document.createElement("span");
      opusSpan.className = "work-opus";
      opusSpan.textContent = work.opus;

      headerLine.appendChild(titleSpan);
      headerLine.appendChild(opusSpan);

      const noteP = document.createElement("p");
      noteP.className = "work-note";
      noteP.textContent = work.note;

      li.appendChild(headerLine);
      li.appendChild(noteP);
      masterpiecesListEl.appendChild(li);
    });
  };

  if (!animate) {
    updateDOM();
    return;
  }

  showcaseContent.classList.add("is-transitioning");
  window.setTimeout(() => {
    updateDOM();
    showcaseContent.classList.remove("is-transitioning");
  }, 220);
}

// =========================================
// 安全 DOM 渲染：右側畫廊與鍵盤無障礙支援
// =========================================
function renderGallery() {
  const filtered =
    currentEra === "All"
      ? MAESTROS
      : MAESTROS.filter((m) => m.era === currentEra);

  // 狀態一致性機制：若當前大師不屬於所選樂派，自動切換至該樂派第一位大師
  const stillVisible = filtered.some((m) => m.id === selectedMaestroId);
  if (!stillVisible && filtered.length > 0) {
    selectedMaestroId = filtered[0].id;
    renderShowcase(filtered[0], true);
  }

  while (maestroGridEl.firstChild) {
    maestroGridEl.removeChild(maestroGridEl.firstChild);
  }

  filtered.forEach((maestro) => {
    const isSelected = maestro.id === selectedMaestroId;

    const card = document.createElement("article");
    card.className = isSelected ? "maestro-card selected" : "maestro-card";
    card.setAttribute("role", "listitem");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-pressed", String(isSelected));
    card.setAttribute(
      "aria-label",
      `${maestro.nameZh} (${maestro.nameEn}) - ${maestro.era}`
    );

    const topGroup = document.createElement("div");

    const eraTag = document.createElement("div");
    eraTag.className = "card-era-tag";
    eraTag.textContent = maestro.era;

    const nameZh = document.createElement("h3");
    nameZh.className = "card-name-zh";
    nameZh.textContent = maestro.nameZh;

    const nameEn = document.createElement("div");
    nameEn.className = "card-name-en";
    nameEn.textContent = maestro.nameEn;

    topGroup.appendChild(eraTag);
    topGroup.appendChild(nameZh);
    topGroup.appendChild(nameEn);

    const yearsDiv = document.createElement("div");
    yearsDiv.className = "card-years";
    yearsDiv.textContent = maestro.years;

    card.appendChild(topGroup);
    card.appendChild(yearsDiv);

    const selectAction = () => {
      if (selectedMaestroId === maestro.id) return;
      selectedMaestroId = maestro.id;
      renderShowcase(maestro, true);
      updateGallerySelectionUI();
    };

    card.addEventListener("click", selectAction);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectAction();
      }
    });

    maestroGridEl.appendChild(card);
  });
}

function updateGallerySelectionUI() {
  const cards = maestroGridEl.querySelectorAll(".maestro-card");
  const filtered =
    currentEra === "All"
      ? MAESTROS
      : MAESTROS.filter((m) => m.era === currentEra);

  cards.forEach((card, index) => {
    const maestro = filtered[index];
    if (!maestro) return;
    const isSelected = maestro.id === selectedMaestroId;
    card.classList.toggle("selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));
  });
}

// 綁定樂派篩選頁籤 (WAI-ARIA tablist)
eraTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetEra = tab.getAttribute("data-era");
    if (!targetEra || targetEra === currentEra) return;

    currentEra = targetEra;
    eraTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    renderGallery();
  });
});

// =========================================
// 純原生 JavaScript Canvas 泛音音符背景
// 單一 requestAnimationFrame 迴圈 + Resize 自適應
// =========================================
(function initFloatingNotesCanvas() {
  const canvas = document.getElementById("notes-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const SYMBOLS = ["♩", "♪", "♫", "♬", "𝄞", "𝄢", "♯", "♭"];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let animationFrameId = null;

  function createParticle(randomY = true) {
    return {
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 30 + Math.random() * 60,
      size: 16 + Math.random() * 18,
      speedY: 0.25 + Math.random() * 0.45,
      driftAmplitude: 12 + Math.random() * 22,
      driftSpeed: 0.004 + Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.08 + Math.random() * 0.14
    };
  }

  function setupCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 依據視窗面積動態調整粒子密度，避免過密或過疏
    const targetCount = Math.max(18, Math.min(42, Math.floor((width * height) / 36000)));
    particles = Array.from({ length: targetCount }, () => createParticle(true));
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.speedY;
      p.phase += p.driftSpeed;

      const currentX = p.x + Math.sin(p.phase) * p.driftAmplitude;

      // 頂部與底部平滑淡入淡出
      let edgeFactor = 1;
      if (p.y < 100) {
        edgeFactor = Math.max(0, p.y / 100);
      } else if (p.y > height - 80) {
        edgeFactor = Math.max(0, (height - p.y) / 80);
      }

      ctx.font = `${p.size}px "Cormorant Garamond", serif`;
      ctx.fillStyle = `rgba(212, 175, 55, ${(p.baseAlpha * edgeFactor).toFixed(3)})`;
      ctx.fillText(p.symbol, currentX, p.y);

      if (p.y < -40) {
        particles[i] = createParticle(false);
      }
    }

    animationFrameId = window.requestAnimationFrame(renderFrame);
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      setupCanvas();
    }, 150);
  });

  setupCanvas();
  if (!animationFrameId) {
    animationFrameId = window.requestAnimationFrame(renderFrame);
  }
})();

// =========================================
// 初始化首次渲染
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  const initialMaestro = MAESTROS.find((m) => m.id === selectedMaestroId) || MAESTROS[0];
  renderShowcase(initialMaestro, false);
  renderGallery();
});

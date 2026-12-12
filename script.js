// 古典時期作曲家資料庫
const composersData = {
  haydn: {
    name: "法蘭茲·約瑟夫·海頓",
    enName: "Franz Joseph Haydn",
    years: "1732 – 1809",
    tag: "交響曲之父 · 弦樂四重奏之父",
    quote: "「我與世隔絕，沒有人能干擾或折磨我，因此我不得不變得原創。」",
    description:
      "海頓是奧地利古典樂派的奠基者，一生創作超過百首交響曲與六十餘首弦樂四重奏，確立了奏鳴曲式與四樂章交響曲的標準架構。他在埃施特哈齊（Esterházy）宮廷擔任樂長長達近三十年，作品兼具幽默機智、結構嚴謹與溫暖明亮的田園氣息，深深啟發了莫札特與貝多芬。",
    works: [
      {
        title: "第 94 號交響曲《驚愕》",
        catalog: "Hob. I:94 · 1791",
        desc: "第二樂章在寧靜柔美的旋律中突然加入全樂團強奏和弦，展現海頓招牌的音樂幽默感。"
      },
      {
        title: "C 大調弦樂四重奏《皇帝》",
        catalog: "Op. 76, No. 3 · 1797",
        desc: "第二樂章以莊嚴優美的變奏曲寫成，其主旋律後來成為德國國歌的曲調。"
      },
      {
        title: "神劇《創世記》",
        catalog: "Hob. XXI:2 · 1798",
        desc: "受韓德爾神劇啟發的晚年巔峰巨作，以管弦樂生動描繪混沌初開與萬物誕生。"
      }
    ]
  },
  mozart: {
    name: "沃夫岡·阿瑪迪斯·莫札特",
    enName: "Wolfgang Amadeus Mozart",
    years: "1756 – 1791",
    tag: "維也納古典樂派核心 · 音樂神童",
    quote: "「音樂不在音符之中，而在音符之間的靜默裡。」",
    description:
      "莫札特被譽為西方音樂史上最具天賦的作曲家之一，在短短三十五年的生命裡創作了逾六百部作品，橫跨歌劇、交響曲、協奏曲、室內樂與宗教音樂。他的音樂以純淨自然、歌唱性極強的旋律聞名，在看似明朗優雅的外表下，往往蘊含細膩的戲劇張力與深邃的情感。",
    works: [
      {
        title: "第 40 號 G 小調交響曲",
        catalog: "K. 550 · 1788",
        desc: "莫札特少數採用小調寫作的交響曲，開頭急促不安的弦樂旋律充滿悲劇與戲劇張力。"
      },
      {
        title: "歌劇《魔笛》",
        catalog: "K. 620 · 1791",
        desc: "結合德語歌唱劇與童話寓言的經典歌劇，其中〈夜后詠嘆調〉以極高花腔技巧聞名。"
      },
      {
        title: "D 小調安魂曲",
        catalog: "K. 626 · 1791",
        desc: "莫札特生命最後歲月未竟的遺作，莊嚴肅穆、直擊靈魂，〈落淚之日〉尤為動人。"
      }
    ]
  },
  beethoven: {
    name: "路德維希·范·貝多芬",
    enName: "Ludwig van Beethoven",
    years: "1770 – 1827",
    tag: "樂聖 · 古典邁向浪漫的橋樑",
    quote: "「我要扼住命運的咽喉，它絕不能使我完全屈服。」",
    description:
      "貝多芬集古典主義之大成，同時開創了浪漫主義的先河。儘管二十多歲起便受耳疾所苦並最終全聾，他仍以驚人的意志突破傳統曲式限制，大幅擴展交響曲與鋼琴奏鳴曲的情感深度與結構規模，將個人的苦難、抗爭與對全人類博愛的理想融入音符之中。",
    works: [
      {
        title: "第 5 號 C 小調交響曲《命運》",
        catalog: "Op. 67 · 1808",
        desc: "以著名的「短-短-短-長」四音動機貫穿全曲，象徵從黑暗掙扎走向光明勝利的歷程。"
      },
      {
        title: "升 C 小調第 14 號鋼琴奏鳴曲《月光》",
        catalog: "Op. 27, No. 2 · 1801",
        desc: "第一樂章如夢似幻的緩慢三連音打破傳統奏鳴曲快板開場慣例，極具詩意與冥想感。"
      },
      {
        title: "第 9 號 D 小調交響曲《合唱》",
        catalog: "Op. 125 · 1824",
        desc: "首創在交響曲終樂章加入人聲獨唱與合唱團，以席勒〈歡樂頌〉唱出四海一家的理想。"
      }
    ]
  },
  gluck: {
    name: "克里斯托夫·維利巴爾德·葛路克",
    enName: "Christoph Willibald Gluck",
    years: "1714 – 1787",
    tag: "歌劇改革先驅",
    quote: "「音樂的真正使命，在於為詩歌服務，強化情感表達而不打斷劇情。」",
    description:
      "葛路克是十八世紀重要的德國作曲家，也是古典時期歌劇改革的靈魂人物。他反對當時巴洛克正歌劇中過度炫技、脫離劇情的風氣，主張音樂應回歸自然高貴、簡潔純粹的戲劇本質，使管弦樂伴奏與人聲緊密結合，深深影響了後來的莫札特與白遼士。",
    works: [
      {
        title: "歌劇《奧菲歐與尤麗狄絲》",
        catalog: "Wq. 30 · 1762",
        desc: "歌劇改革的代表作，其中〈精靈之舞〉與〈我失去了尤麗狄絲〉旋律純淨哀婉。"
      },
      {
        title: "歌劇《阿爾切斯特》",
        catalog: "Wq. 37 · 1767",
        desc: "葛路克在該劇序言中正式發表歌劇改革宣言，強調戲劇真實性與高貴的簡樸之美。"
      },
      {
        title: "歌劇《伊菲革涅亞在陶里斯》",
        catalog: "Wq. 46 · 1779",
        desc: "取材自希臘悲劇的晚期傑作，心理描寫細膩深刻，被公認為其藝術成就的高峰。"
      }
    ]
  }
};

// DOM 元素參考
const buttons = document.querySelectorAll(".composer-btn");
const displayCard = document.getElementById("composer-display");
const yearsEl = document.getElementById("composer-years");
const tagEl = document.getElementById("composer-title-tag");
const nameEl = document.getElementById("composer-name");
const enNameEl = document.getElementById("composer-en-name");
const quoteEl = document.getElementById("composer-quote");
const descEl = document.getElementById("composer-description");
const worksListEl = document.getElementById("works-list");

// 渲染指定作曲家資料
function renderComposer(composerKey) {
  const data = composersData[composerKey];
  if (!data) return;

  // 重新觸發淡入動畫
  displayCard.classList.remove("fade-in");
  void displayCard.offsetWidth; // 強制瀏覽器重繪
  displayCard.classList.add("fade-in");

  // 填入文字內容
  yearsEl.textContent = data.years;
  tagEl.textContent = data.tag;
  nameEl.textContent = data.name;
  enNameEl.textContent = data.enName;
  quoteEl.textContent = data.quote;
  descEl.textContent = data.description;

  // 清空並重建代表作品卡片
  worksListEl.innerHTML = "";
  data.works.forEach((work) => {
    const li = document.createElement("li");
    li.className = "work-item";
    li.innerHTML = `
      <div class="work-title">${work.title}</div>
      <div class="work-catalog">${work.catalog}</div>
      <p class="work-desc">${work.desc}</p>
    `;
    worksListEl.appendChild(li);
  });
}

// 綁定按鈕點擊事件
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selectedComposer = btn.getAttribute("data-composer");
    renderComposer(selectedComposer);
  });
});

// 生成背景漂浮音符元素
function createFloatingNotes() {
  const container = document.getElementById("floating-notes");
  const symbols = ["𝄞", "♩", "♪", "♫", "♬", "♭", "♮"];
  const noteCount = 16;

  for (let i = 0; i < noteCount; i++) {
    const span = document.createElement("span");
    span.className = "note-particle";
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    // 隨機水平位置、大小與動畫時間
    span.style.left = `${Math.random() * 100}%`;
    span.style.fontSize = `${1.1 + Math.random() * 1.4}rem`;
    span.style.animationDuration = `${16 + Math.random() * 18}s`;
    span.style.animationDelay = `${-Math.random() * 20}s`;

    container.appendChild(span);
  }
}

// 頁面初始化
document.addEventListener("DOMContentLoaded", () => {
  createFloatingNotes();
  renderComposer("haydn"); // 預設顯示海頓
});

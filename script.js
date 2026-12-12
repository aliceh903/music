/**
 * 古典鋼琴家典藏巡禮 - 結構化資料庫 (Gemini 文案與意象提示詞架構)
 * 說明：每首代表作皆內建 `artworkUrl`（可填入預先用 Gemini 生成的圖片路徑），
 * 若 `artworkUrl` 為空字串，系統會依據 `artStyle` 與 `palette` 即時繪製專屬意境畫作。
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
    bio: "巴赫是巴洛克時期最偉大的德國作曲家與鍵盤大師。他將對位法與賦格藝術推向極致，為鍵盤樂器確立了十二平均律的現代調律基礎，作品兼具建築般的嚴謹比例與深沉的靈性光輝。",
    masterpieces: [
      {
        title: "《平均律鋼琴曲集》（C 大調前奏曲）",
        opus: "BWV 846",
        moods: ["深夜放鬆", "詩意冥想"],
        note: "如晨光穿透教堂彩繪玻璃的分解和弦，純淨透明、撫慰人心。",
        story: "巴赫為教育子女與學生所寫的鍵盤聖經，第一首 C 大調前奏曲以極簡的五音分解和弦貫穿全曲，展現出宇宙秩序般的和諧與寧靜，後來更成為古諾《聖母頌》的伴奏靈感。",
        listeningFocus: "聆聽時請專注於每一小節和聲的緩慢推移，感受雙手如同水波漣漪般均勻流淌的共鳴，沒有任何多餘裝飾，卻能讓人完全靜下心來。",
        artStyle: "巴洛克金色建築光影油畫",
        artPrompt: "Baroque cathedral stained glass light rays illuminating an antique harpsichord, golden chiaroscuro oil painting style, serene architectural symmetry, warm amber and deep obsidian tones",
        palette: ["#15131c", "#7c5828", "#e5c17b"],
        artworkUrl: ""
      },
      {
        title: "《郭德堡變奏曲》",
        opus: "BWV 988",
        moods: ["深夜放鬆", "詩意冥想"],
        note: "以一首詠嘆調為核心展開三十段變奏，兼具精密對位結構與深沉冥想詩意。",
        story: "相傳巴赫為患有失眠症的凱撒林伯爵而作，由年輕演奏家郭德堡在夜深人靜時為伯爵演奏。全曲從安詳的薩拉班德舞曲風詠嘆調出發，歷經三十段變奏後再次回歸最初的詠嘆調，象徵生命的圓滿循環。",
        listeningFocus: "建議重點聆聽開頭與結尾的〈詠嘆調〉，留意低音聲部穩健的下行旋律線，以及高音部如珍珠般細膩的裝飾音。",
        artStyle: "巴洛克燭光幾何手稿畫",
        artPrompt: "Candlelit Baroque study with golden musical manuscripts and celestial geometry, Rembrandt lighting, intricate gold leaf details on dark wood, meditative atmosphere",
        palette: ["#111319", "#5c4928", "#d4af37"],
        artworkUrl: ""
      },
      {
        title: "《義大利協奏曲》",
        opus: "BWV 971",
        moods: ["明朗輕快", "優雅浪漫"],
        note: "僅以單台雙層鍵盤模擬管弦樂團與獨奏的協奏對比，明朗輝煌。",
        story: "巴赫在萊比錫時期深入研究韋瓦第等義大利作曲家的協奏曲風格後，巧妙運用大鍵琴雙層鍵盤強弱音色的對比，獨力營造出樂團齊奏與獨奏樂器相互競奏的熱鬧場面。",
        listeningFocus: "第一樂章充滿陽光般的朝氣，可留意樂句中強音合奏與輕巧獨奏段落之間的鮮明對話。",
        artStyle: "巴洛克陽光宮廷壁畫",
        artPrompt: "Sunlit Baroque Italian courtyard with golden marble columns and warm Mediterranean light, classical oil painting, joyful and vibrant atmosphere",
        palette: ["#1b1815", "#9c6d2e", "#f5d78e"],
        artworkUrl: ""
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
    bio: "生於義大利拿坡里、長年服務於西班牙與葡萄牙宮廷的鍵盤大師。他創作了五百五十五首單樂章鍵盤奏鳴曲，大膽運用雙手交叉與快速同音輪指，為現代鋼琴演奏技巧奠定重要基石。",
    masterpieces: [
      {
        title: "D 小調鍵盤奏鳴曲",
        opus: "K. 141 / L. 422",
        moods: ["激昂澎湃", "明朗輕快"],
        note: "以疾風驟雨般的同音反覆技巧聞名，宛如西班牙吉他的熱烈撥奏。",
        story: "斯卡拉蒂在馬德里宮廷期間深受西班牙安達盧西亞民間音樂與佛朗明哥吉他節奏啟發，在這首奏鳴曲中寫出令人屏息的快速同音輪指，展現驚人的鍵盤爆發力。",
        listeningFocus: "聆聽開頭如機關槍般精準而熱烈的同音反覆音型，感受鋼琴模擬西班牙吉他掃弦的獨特打擊感與節奏張力。",
        artStyle: "西班牙巴洛克熾金狂想畫",
        artPrompt: "Dramatic Spanish Baroque palace terrace at dusk, golden sparks and swirling crimson silk, dynamic brushstrokes, passionate musical energy",
        palette: ["#1a1014", "#8a3228", "#e8b85c"],
        artworkUrl: ""
      },
      {
        title: "E 大調鍵盤奏鳴曲",
        opus: "K. 380 / L. 23",
        moods: ["優雅浪漫", "明朗輕快"],
        note: "典雅明朗的宮廷進行曲風格，展現清晰剔透的巴洛克織體。",
        story: "這首作品是鋼琴大師霍洛維茲最鍾愛的安可曲目之一，曲風宛如一場從遠方緩緩走近又漸行漸遠的皇室狩獵號角隊伍，充滿貴族般的從容與幽默。",
        listeningFocus: "留意高音聲部模仿法國號與鐘聲的清脆五度音程，以及樂句中輕盈跳躍的斷奏節奏。",
        artStyle: "宮廷金色晨曦風景畫",
        artPrompt: "Elegant 18th century European royal garden at sunrise, golden mist over manicured hedges, refined classical oil painting",
        palette: ["#13191d", "#4f6d6a", "#e6c785"],
        artworkUrl: ""
      },
      {
        title: "B 小調鍵盤奏鳴曲",
        opus: "K. 27 / L. 449",
        moods: ["詩意冥想", "優雅浪漫"],
        note: "交織雙手交叉與深情歌唱旋律，富於戲劇張力。",
        story: "斯卡拉蒂為葡萄牙公主瑪麗亞·芭芭拉量身打造的技巧與詩意並重之作，在流暢的伴奏音型之上，左手跨越右手彈奏出如歌劇詠嘆調般深情的旋律。",
        listeningFocus: "感受高低音區交錯呼應的立體聲響，體驗巴洛克時期少見的內省與婉約氣質。",
        artStyle: "深藍金箔肖像意境畫",
        artPrompt: "Deep indigo twilight sky over calm harbor with golden reflections, Baroque oil painting aesthetic, poetic and introspective",
        palette: ["#0f1522", "#2e486b", "#d9b466"],
        artworkUrl: ""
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
    bio: "維也納古典樂派的第一位代表人物與器樂主調創始人。海頓將奏鳴曲式從鋼琴發展至弦樂重奏與交響曲，音樂風格幽默、明快且富含超脫的抒情色彩。",
    masterpieces: [
      {
        title: "降 E 大調第 52 號鋼琴奏鳴曲",
        opus: "Hob. XVI:52",
        moods: ["激昂澎湃", "明朗輕快"],
        note: "海頓規模最宏偉的晚期鋼琴奏鳴曲，和聲大膽且具有交響曲般的氣魄。",
        story: "海頓在訪問倫敦期間深受英國製琴廠新型大鋼琴寬廣音域與渾厚音色啟發，為當時著名女鋼琴家特蕾莎·揚森寫下這部巔峰之作，被譽為『交響曲規模的鋼琴奏鳴曲』。",
        listeningFocus: "第一樂章開頭莊嚴輝煌的十音符厚實和弦極具震撼力；第二樂章則突然轉入遙遠而神祕的 E 大調，展現海頓大膽的和聲想像。",
        artStyle: "古典主義金色交響殿堂畫",
        artPrompt: "Grand 18th century Viennese concert hall bathed in golden chandelier light, classical architectural symmetry, rich oil painting",
        palette: ["#1a1612", "#7a582b", "#f0cf85"],
        artworkUrl: ""
      },
      {
        title: "F 小調鋼琴變奏曲",
        opus: "Hob. XVII:6",
        moods: ["詩意冥想", "深夜放鬆"],
        note: "雙主題交替變奏傑作，深刻流露海頓晚年內斂而真摯的哀思。",
        story: "創作於一七九三年，融合了小調的沉思憂鬱與大調的溫柔慰藉，是海頓鋼琴獨奏作品中最具深度與情感感染力的經典。",
        listeningFocus: "聆聽 F 小調與 F 大調兩個主題交替出現時的明暗對比，以及尾聲處逐漸消散在靜謐中的嘆息和弦。",
        artStyle: "古典暮色田園油畫",
        artPrompt: "Misty Austrian countryside at twilight with soft golden clouds, classical landscape oil painting, serene and reflective mood",
        palette: ["#15171e", "#464d5e", "#cbb07a"],
        artworkUrl: ""
      },
      {
        title: "D 大調第 11 號鋼琴協奏曲",
        opus: "Hob. XVIII:11",
        moods: ["明朗輕快"],
        note: "終樂章採用活潑的〈匈牙利風格輪旋曲〉，充滿機智與活力。",
        story: "海頓長期任職於匈牙利邊境的埃施特哈齊宮廷，他將當地吉普賽民間舞曲的熱鬧節奏融入古典輪旋曲式，創造出這首洋溢歡樂氣息的名作。",
        listeningFocus: "第三樂章旋律輕快俏皮，留意鋼琴與弦樂團之間你追我趕的幽默對答。",
        artStyle: "維也納春日花園油畫",
        artPrompt: "Sunlit Viennese palace garden in spring with golden light filtering through trees, lively classical painting style",
        palette: ["#161b16", "#4d6b47", "#e8c97a"],
        artworkUrl: ""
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
    bio: "生於薩爾茲堡，被公認為音樂界的曠世奇才。莫札特的鋼琴奏鳴曲與協奏曲確立了古典主義平衡純淨的美學典範，歌唱性極強的旋律之下，蘊藏著細膩入微的戲劇靈魂。",
    masterpieces: [
      {
        title: "A 大調第 11 號鋼琴奏鳴曲（附〈土耳其進行曲〉）",
        opus: "K. 331",
        moods: ["明朗輕快", "優雅浪漫"],
        note: "第一樂章為優雅的主題變奏曲，終樂章以鮮明節奏模仿土耳其軍樂。",
        story: "莫札特打破傳統奏鳴曲首樂章採用快板奏鳴曲式的慣例，改以溫柔如搖籃曲的西西里舞曲主題展開六段變奏，並以風靡全世界的〈土耳其進行曲〉華麗收尾。",
        listeningFocus: "終樂章左手模擬土耳其軍樂隊的大鼓與鈸聲，右手則是晶瑩剔透的短倚音裝飾，充滿節慶歡騰感。",
        artStyle: "洛可可金箔宮廷沙龍畫",
        artPrompt: "Rococo golden salon with candlelight and ornate musical motifs, bright ivory and warm gold palette, joyful classical elegance",
        palette: ["#1c1714", "#8f6934", "#f7dfa1"],
        artworkUrl: ""
      },
      {
        title: "D 小調第 20 號鋼琴協奏曲",
        opus: "K. 466",
        moods: ["激昂澎湃", "詩意冥想"],
        note: "充滿狂飆突進般的戲劇陰影，深受貝多芬推崇並為其撰寫華彩樂段。",
        story: "莫札特少數以小調創作的鋼琴協奏曲，開頭低音弦樂不安的切分音彷彿歌劇《唐·喬凡尼》的宿命陰影，展現了他內心深處的悲劇張力。",
        listeningFocus: "第一樂章管弦樂在陰暗氣氛中鋪陳許久後，鋼琴才以一聲深沉的嘆息主題緩緩切入，戲劇張力十足。",
        artStyle: "暴風夜維也納劇院油畫",
        artPrompt: "Dramatic moonlight breaking through dark storm clouds over classical Vienna rooftops, chiaroscuro oil painting, intense emotion",
        palette: ["#101218", "#353f54", "#d4af37"],
        artworkUrl: ""
      },
      {
        title: "C 小調鋼琴幻想曲",
        opus: "K. 475",
        moods: ["深夜放鬆", "詩意冥想"],
        note: "自由即興的結構與深沉和聲轉折，預示了十九世紀浪漫主義的來臨。",
        story: "莫札特在維也納即興演奏的藝術結晶，擺脫嚴格曲式束縛，如同在深夜獨自一人對著星空的內心獨白。",
        listeningFocus: "感受樂曲在靜謐沉思與突然爆發的激情之間自由切換，彷彿在聆聽一場沒有台詞的靈魂獨白。",
        artStyle: "星夜燭影古典油畫",
        artPrompt: "Solitary candle flame beside an open grand piano under a starry midnight window, classical romantic oil painting",
        palette: ["#0d1017", "#2c3852", "#e0be72"],
        artworkUrl: ""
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
    bio: "維也納古典樂派的核心巨匠，集古典主義大成並開闢浪漫主義道路。三十二首鋼琴奏鳴曲被譽為鋼琴文獻的《新約聖經》，將人類對命運的抗爭與崇高理想熔鑄於琴鍵之中。",
    masterpieces: [
      {
        title: "升 C 小調第 14 號鋼琴奏鳴曲《月光》",
        opus: "Op. 27, No. 2",
        moods: ["深夜放鬆", "詩意冥想", "激昂澎湃"],
        note: "首樂章以持續延音踏板與三連音營造靜謐月夜意境，終樂章則如暴風雨般激昂。",
        story: "貝多芬題名為『幻想曲風奏鳴曲』，獻給他深愛的學生朱麗葉塔·圭恰爾迪。德國詩人雷爾施塔布形容第一樂章『宛如瑞士琉森湖月光下搖曳的小船』，《月光》之名由此傳世。",
        listeningFocus: "第一樂章請感受右手持續不斷的溫柔三連音與左手深沉低音，彷彿月光灑落湖面；第三樂章則瞬間化為電閃雷鳴般的激情風暴。",
        artStyle: "琉森湖銀月夜色油畫",
        artPrompt: "Silver moonlight shimmering across a tranquil Alpine lake surrounded by dark pine mountains, Romantic oil painting, dramatic reflections",
        palette: ["#0b111c", "#263b59", "#dce6f2"],
        artworkUrl: ""
      },
      {
        title: "C 小調第 8 號鋼琴奏鳴曲《悲愴》",
        opus: "Op. 13",
        moods: ["激昂澎湃", "優雅浪漫"],
        note: "莊嚴沉重的序奏與如歌的慢板形成強烈對比，展現早期浪漫英雄氣質。",
        story: "創作於貝多芬剛察覺聽力開始衰退的二十八歲，他以極具戲劇性的重擊和弦開啟全曲，卻在第二樂章寫下無比溫暖崇高的歌唱旋律，展現不屈的靈魂力量。",
        listeningFocus: "第二樂章〈如歌的慢板〉旋律深情寬廣，猶如大提琴般的溫暖音色，是撫慰人心靈的經典樂段。",
        artStyle: "浪漫英雄暮光油畫",
        artPrompt: "Golden sunset piercing through dramatic dark clouds over rugged cliffs, Caspar David Friedrich inspired Romantic oil painting",
        palette: ["#171214", "#6e432c", "#e8bd6b"],
        artworkUrl: ""
      },
      {
        title: "降 E 大調第 5 號鋼琴協奏曲《皇帝》",
        opus: "Op. 73",
        moods: ["激昂澎湃"],
        note: "開篇即以鋼琴華麗琶音宣告王者氣度，是協奏曲史上的不朽里程碑。",
        story: "一八〇九年維也納遭拿破崙軍隊圍困砲轟期間完成，貝多芬在戰火聲中寫下這部光芒萬丈的巨作，第二樂章如聖詠般寧靜，終樂章則如凱旋慶典般輝煌。",
        listeningFocus: "全曲一開場，管弦樂只奏出三個和弦，鋼琴便立刻以三段氣勢磅礴的華彩琶音登場，展現前所未有的英雄氣概。",
        artStyle: "金輝凱旋交響油畫",
        artPrompt: "Majestic golden sunbeams breaking over a grand neoclassical colonnade, heroic Romantic oil painting, radiant gold and deep navy",
        palette: ["#12151f", "#5e4b26", "#f5d47a"],
        artworkUrl: ""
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
    bio: "生於維也納，獲貝多芬免費悉心指導並能背奏貝多芬全部鋼琴作品，後培養出李斯特等一代宗師，在貝多芬時代與現代鋼琴演奏之間架起關鍵橋樑。",
    masterpieces: [
      {
        title: "《鋼琴流暢練習曲》",
        opus: "Op. 299",
        moods: ["明朗輕快"],
        note: "系統性鍛鍊音階、琶音與雙手協調度，兼具古典樂句美感。",
        story: "車爾尼將維也納古典樂派的清晰觸鍵哲學濃縮於四十首練習曲中，讓每一顆快速跑動的音符都像珍珠滾落玉盤般均勻晶瑩。",
        listeningFocus: "留意快速音階跑動中隱藏的旋律骨架與輕盈呼吸感，感受古典技巧的純粹秩序。",
        artStyle: "古典琴鍵光影素描畫",
        artPrompt: "Close-up artistic painting of grand piano keys bathed in warm golden afternoon light, floating dust motes, refined classical realism",
        palette: ["#171512", "#6b5636", "#ebd197"],
        artworkUrl: ""
      },
      {
        title: "《手指靈巧練習曲》",
        opus: "Op. 740",
        moods: ["激昂澎湃", "明朗輕快"],
        note: "針對高階演奏技術設計的五十首音樂會級練習曲，為浪漫派炫技鋪路。",
        story: "這套作品展現了車爾尼對現代鋼琴機械結構的深刻理解，他教導學生李斯特的許多高難度八度與雙音技巧皆源自於此。",
        listeningFocus: "感受左右手高速交錯與華麗琶音所織就的璀璨音響流。",
        artStyle: "金箔音流抽象古典畫",
        artPrompt: "Swirling golden ribbons of light dancing over dark mahogany wood, dynamic classical artistry, luminous and energetic",
        palette: ["#141216", "#7a5329", "#f2c96d"],
        artworkUrl: ""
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
    bio: "生於維也納貧苦教員家庭，極度崇拜貝多芬。其鋼琴即興曲、音樂瞬間與《流浪者幻想曲》以如歌的旋律線條與朦朧的和聲色彩，寫盡浪漫主義的孤獨與深情。",
    masterpieces: [
      {
        title: "降 G 大調即興曲",
        opus: "D. 899, No. 3",
        moods: ["深夜放鬆", "優雅浪漫", "詩意冥想"],
        note: "如歌劇女高音般溫柔綿長的旋律，伴隨如流水般的內聲部伴奏。",
        story: "創作於舒伯特生命倒數第二年，這首降 G 大調即興曲沒有任何戲劇性的衝突，只有無盡的溫柔、寬恕與對生命的深情凝望。",
        listeningFocus: "右手小指彈奏出如歌的長線條主旋律，同時拇指與中指撥動如微風拂過水面的伴奏音型，是深夜靜心聆聽的絕佳選擇。",
        artStyle: "維也納薄霧湖畔水彩油畫",
        artPrompt: "Soft golden mist drifting over a quiet river at dusk, lyrical Romantic watercolor and oil blend, warm nostalgic glow",
        palette: ["#141720", "#4e5d73", "#e6c98a"],
        artworkUrl: ""
      },
      {
        title: "C 大調《流浪者幻想曲》",
        opus: "D. 760 / Op. 15",
        moods: ["激昂澎湃"],
        note: "四個樂章無間斷相連並貫穿同一核心動機，啟發李斯特單樂章奏鳴曲形式。",
        story: "取材自舒伯特自己的藝術歌曲〈流浪者〉中『那裡，在你不曾到過的地方，才是幸福所在』的樂句，全曲充滿漂泊天涯的壯闊與熱情。",
        listeningFocus: "聆聽四個樂章如何從同一個節奏動機變化出進行曲、深情變奏、諧謔曲與輝煌賦格。",
        artStyle: "浪漫主義雲海行者油畫",
        artPrompt: "Lone wanderer gazing at golden clouds above misty mountain peaks, Caspar David Friedrich style Romantic oil painting",
        palette: ["#13161f", "#45536b", "#e3be74"],
        artworkUrl: ""
      },
      {
        title: "降 B 大調第 21 號鋼琴奏鳴曲",
        opus: "D. 960",
        moods: ["深夜放鬆", "詩意冥想"],
        note: "生命最後歲月的天鵝之歌，低音區神祕顫音開啟通往永恆的寧靜對話。",
        story: "完成於舒伯特逝世前不到兩個月，整首作品彷彿站在塵世與永恆的邊界上回望人生，寬廣、平靜且充滿超越痛苦的溫柔。",
        listeningFocus: "留意第一樂章主旋律結束時，極低音區突然響起的微弱顫音，宛如遠方傳來的深邃回聲。",
        artStyle: "暮光星河靜謐風景畫",
        artPrompt: "Vast serene twilight landscape with faint golden stars and distant horizon, poetic Romantic oil painting",
        palette: ["#0e111a", "#2f3d57", "#d9bc7e"],
        artworkUrl: ""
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
    bio: "生於波蘭華沙，後定居巴黎，一生幾乎專注於鋼琴創作。他將波蘭民間舞曲靈魂融入細膩的踏板音色與彈性速度之中，使鋼琴成為最能傾訴人類內心情感的詩意樂器。",
    masterpieces: [
      {
        title: "降 E 大調夜曲",
        opus: "Op. 9, No. 2",
        moods: ["優雅浪漫", "深夜放鬆"],
        note: "如歌劇美聲詠嘆調般婉轉的右手旋律，搭配柔和伴奏，盡顯沙龍浪漫情懷。",
        story: "蕭邦二十歲離開祖國波蘭、初抵巴黎沙龍時期的代表作，他將義大利美聲歌劇的歌唱線條移植到鋼琴鍵盤上，成為浪漫主義最經典的夜曲象徵。",
        listeningFocus: "聆聽主旋律每次再現時增添的精緻花腔裝飾音，以及左手穩定而溫柔的搖籃曲律動。",
        artStyle: "巴黎燭光沙龍浪漫油畫",
        artPrompt: "Intimate 19th century Parisian candlelit salon with velvet curtains and moonlight through tall French windows, Romantic oil painting",
        palette: ["#171219", "#5c3b52", "#ebd094"],
        artworkUrl: ""
      },
      {
        title: "G 小調第一號敘事曲",
        opus: "Op. 23",
        moods: ["激昂澎湃", "詩意冥想"],
        note: "受密茨凱維奇詩作啟發，將史詩般的戲劇敘事凝練於單樂章鋼琴曲中。",
        story: "蕭邦在異鄉聽聞波蘭起義失敗後，將對祖國的深切思念與悲壯史詩化為音符，開創了器樂『敘事曲』這一全新體裁。",
        listeningFocus: "從開頭如說書人緩緩揭開序幕的宣敘調，到中段璀璨輝煌的華爾滋舞動，最終迎來排山倒海般的悲壯尾聲。",
        artStyle: "波蘭秋夜星火浪漫油畫",
        artPrompt: "Sweeping autumn wind over golden birch trees beneath a dramatic moonlit sky, expressive Romantic oil painting",
        palette: ["#151214", "#6e472b", "#e8be6b"],
        artworkUrl: ""
      },
      {
        title: "C 小調練習曲《革命》",
        opus: "Op. 10, No. 12",
        moods: ["激昂澎湃"],
        note: "左手排山倒海的十六分音符奔流，傾訴對波蘭華沙起義失敗的悲憤。",
        story: "一八三一年蕭邦在旅途中得知華沙淪陷的消息，悲憤交加之下在鋼琴上寫出這首左手狂風暴雨般奔騰的練習曲。",
        listeningFocus: "左手如洶湧海浪般上下翻騰的音群，與右手如號角般悲壯吶喊的和弦交織出震撼人心的力量。",
        artStyle: "狂風巨浪黑金油畫",
        artPrompt: "Turbulent midnight ocean waves catching golden lightning flashes, dramatic Romantic seascape oil painting",
        palette: ["#0c1017", "#2b3b52", "#d4af37"],
        artworkUrl: ""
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
    bio: "生於德國茨維考，原習法律，受帕格尼尼震撼後專攻音樂並創辦《新音樂雜誌》。他將文學想像與雙重人格化為極具詩意的鋼琴套曲。",
    masterpieces: [
      {
        title: "《兒時情景》第七首〈夢幻曲〉",
        opus: "Op. 15, No. 7",
        moods: ["深夜放鬆", "優雅浪漫", "詩意冥想"],
        note: "十三首精緻短曲中最動人的核心篇章，純淨溫柔、深入人心。",
        story: "舒曼在熱戀克拉拉期間寫給她的鋼琴套曲，他說這並非寫給兒童的音樂，而是『成人在安靜時刻對童年純真時光的溫柔回望』。",
        listeningFocus: "旋律線條如同一道緩緩升起又溫柔落下的金色弧線，和聲細膩溫暖，每次轉調都帶著淡淡的甜蜜與懷舊。",
        artStyle: "德國浪漫主義金色暮光油畫",
        artPrompt: "Warm golden afternoon light streaming through an old German library window onto vintage sheet music, poetic Romantic oil painting",
        palette: ["#191512", "#6e5332", "#f2d694"],
        artworkUrl: ""
      },
      {
        title: "C 大調幻想曲",
        opus: "Op. 17",
        moods: ["激昂澎湃", "優雅浪漫"],
        note: "獻給貝多芬紀念碑募款之作，亦是對克拉拉深情思念的浪漫宣言。",
        story: "在被克拉拉父親強行拆散、無法相見的日子裡，舒曼寫下這首充滿熾熱渴望與深情祈禱的巨作，首樂章隱藏著貝多芬《致遠方的愛人》旋律密碼。",
        listeningFocus: "第一樂章熱烈奔放的浪潮之後，尾聲卻轉入無比溫柔的慢板，彷彿在遠方輕聲呼喚愛人的名字。",
        artStyle: "星空玫瑰浪漫主義油畫",
        artPrompt: "Deep twilight sky over a quiet Rhineland castle with golden starlight, passionate German Romanticism oil painting",
        palette: ["#12131c", "#3e4663", "#e3be74"],
        artworkUrl: ""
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
    bio: "生於德國萊比錫，十一歲即登台成為聞名歐洲的音樂神童。她首創背譜演奏貝多芬、蕭邦與舒曼作品的現代音樂會傳統，自身創作亦充滿高貴典雅的詩意。",
    masterpieces: [
      {
        title: "三首浪漫曲",
        opus: "Op. 11",
        moods: ["優雅浪漫", "深夜放鬆"],
        note: "旋律流暢細膩、和聲色彩豐富，展現德國浪漫派沙龍音樂的典雅氣質。",
        story: "創作於一八三九年克拉拉獨自前往巴黎巡演期間，她將對未婚夫羅伯特的思念與身為女性音樂家的堅韌獨立融入這三首詩意小品中。",
        listeningFocus: "聆聽第二首 G 小調浪漫曲中如夜曲般深情的歌唱旋律，以及中段充滿戲劇性的和聲轉折。",
        artStyle: "維也納金色沙龍肖像風景畫",
        artPrompt: "Refined 19th century European music room with a grand piano and golden evening light, graceful Romantic oil painting",
        palette: ["#181317", "#63434d", "#ebd094"],
        artworkUrl: ""
      },
      {
        title: "A 小調鋼琴協奏曲",
        opus: "Op. 7",
        moods: ["激昂澎湃", "優雅浪漫"],
        note: "十四歲起創作的驚人之作，巧妙以大提琴與鋼琴的深情二重奏貫穿樂章。",
        story: "由年僅十六歲的克拉拉親自擔任獨奏、孟德爾頌指揮首演，第二樂章僅由獨奏大提琴與鋼琴深情對話，展現極具原創性的浪漫構思。",
        listeningFocus: "第二樂章〈浪漫曲〉中鋼琴溫柔的琶音伴奏襯托著大提琴如歌的傾訴，令人動容。",
        artStyle: "金色聚光燈音樂廳油畫",
        artPrompt: "Warm golden spotlight illuminating a grand piano on a classical stage, velvet and gold aesthetic, Romantic oil painting",
        palette: ["#141217", "#6e4e2a", "#f2cf80"],
        artworkUrl: ""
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
    bio: "生於匈牙利雷汀，師承車爾尼。李斯特將鋼琴演奏技巧推向無與倫比的巔峰，首創現代『鋼琴獨奏會』與背譜演出形式，在鋼琴上創造出媲美管弦樂團的輝煌音色。",
    masterpieces: [
      {
        title: "《愛之夢》第三首（降 A 大調夜曲）",
        opus: "S. 541, No. 3",
        moods: ["優雅浪漫", "深夜放鬆"],
        note: "由藝術歌曲改編而成，如歌的旋律在華麗琶音烘托下綻放熾熱深情。",
        story: "李斯特將自己為德國詩人弗萊利格拉特詩作譜寫的歌曲〈盡你所能去愛吧！〉改編為鋼琴獨奏曲，在雙手交織的璀璨琶音中唱出永恆愛戀。",
        listeningFocus: "中音區醇厚如大提琴般的主旋律緩緩浮現，隨後攀升至燦爛的華彩樂段，最終歸於如夢似幻的寧靜尾聲。",
        artStyle: "星夜金輝浪漫主義油畫",
        artPrompt: "Golden starlight cascading over a tranquil nocturnal garden with roses and marble fountain, lush Romantic oil painting",
        palette: ["#15121c", "#5e4361", "#f0cf85"],
        artworkUrl: ""
      },
      {
        title: "《超技練習曲》第四首〈馬捷帕〉",
        opus: "S. 139, No. 4",
        moods: ["激昂澎湃"],
        note: "十二首挑戰鋼琴表現力極限的標題作品，描繪英雄馳騁荒原的壯麗史詩。",
        story: "靈感源自雨果詩作，描繪烏克蘭英雄馬捷帕被綁在野馬上狂奔穿越荒原、最終在黎明時分成為領袖的傳奇故事。",
        listeningFocus: "開頭華麗的琶音引子之後，快速雙音交錯宛如萬馬奔騰的蹄聲，在鋼琴上營造出震撼全場的交響音效。",
        artStyle: "荒原烈日史詩浪漫油畫",
        artPrompt: "Dramatic golden sunrise breaking over vast windswept steppes, dynamic sweeping brushstrokes, epic Romantic oil painting",
        palette: ["#191210", "#824624", "#f5c869"],
        artworkUrl: ""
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
    bio: "生於法國聖日耳曼昂萊，深受印象派畫家莫內與象徵派詩人啟發。德布西打破傳統大小調功能束縛，善用全音階、五聲音階與精微的延音踏板共振，在鋼琴上渲染出如水墨光影般的聲響色彩。",
    masterpieces: [
      {
        title: "《貝加馬斯克組曲》第三樂章〈月光〉",
        opus: "L. 75",
        moods: ["深夜放鬆", "詩意冥想", "優雅浪漫"],
        note: "以柔美朦朧的和聲泛音描繪銀白月色灑落水面的靜謐詩境。",
        story: "靈感取自法國象徵派詩人魏爾倫的同名詩作《月光》，德布西透過精妙的延音踏板控制，讓和弦在空氣中自然融合，宛如莫內筆下氤氳的月夜光影。",
        listeningFocus: "聆聽開頭溫柔下降的三度音程與極弱（pp）的觸鍵，感受音符失去節拍邊界、化為銀藍色月光薄霧的神奇魔力。",
        artStyle: "印象派夜色水彩光影畫",
        artPrompt: "Impressionist watercolor and pastel painting of silver-blue moonlight reflecting on a misty lily pond at night, Claude Monet inspired, soft dreamy brushwork",
        palette: ["#0c1524", "#274a6e", "#b8d8eb"],
        artworkUrl: ""
      },
      {
        title: "《前奏曲》第一冊〈亞麻色頭髮的少女〉",
        opus: "L. 117, No. 8",
        moods: ["優雅浪漫", "詩意冥想", "深夜放鬆"],
        note: "五聲音階勾勒出清純溫婉的少女剪影，純淨無瑕、宛如晨露。",
        story: "取材自詩人勒孔特·德·利爾的蘇格蘭歌謠，德布西以簡潔的五聲音階與透明和聲，描繪坐在清晨苜蓿花叢中的純真少女。",
        listeningFocus: "單純如民謠般的開頭獨奏旋律，逐漸融入溫暖豐潤的平行和弦之中，彷彿清晨的第一道陽光灑落草地。",
        artStyle: "印象派晨光粉彩風景畫",
        artPrompt: "Impressionist pastel painting of a sunlit meadow with golden wildflowers and soft morning haze, Pierre-Auguste Renoir inspired light",
        palette: ["#161a1e", "#526b66", "#ebd698"],
        artworkUrl: ""
      },
      {
        title: "《版畫》第三首〈雨中花園〉",
        opus: "L. 100, No. 3",
        moods: ["明朗輕快", "詩意冥想"],
        note: "晶瑩剔透的快速音群模擬陣雨灑落巴黎庭園樹葉的靈動聲響。",
        story: "德布西在巴黎近郊聆聽夏日陣雨敲打樹葉與水窪的聲音，巧妙將兩首法國古老童謠旋律隱藏在細密的雨滴音型之中。",
        listeningFocus: "感受高音區輕巧靈動的雨滴聲響，以及雨過天晴後陽光穿透雲層時的明亮大調和弦。",
        artStyle: "印象派雨後庭園水彩畫",
        artPrompt: "Impressionist watercolor of a lush Parisian garden after summer rain, glistening raindrops on leaves and golden sunbeams breaking through clouds",
        palette: ["#101c1c", "#2d5c58", "#d4e3a3"],
        artworkUrl: ""
      }
    ]
  }
];

// =========================================
// 狀態管理 (State)
// =========================================
let currentEra = "All";
let selectedMaestroId = MAESTROS[0].id;
let activeMood = null;
let lastFocusedElement = null;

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

// 情境推薦 DOM
const moodTags = document.querySelectorAll(".mood-tag");
const clearMoodBtn = document.getElementById("clear-mood-btn");
const moodResultsDrawer = document.getElementById("mood-results-drawer");
const moodResultsHeading = document.getElementById("mood-results-heading");
const moodResultsGrid = document.getElementById("mood-results-grid");

// AI 樂曲意象畫廊 Modal DOM
const artworkModal = document.getElementById("artwork-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalArtworkImg = document.getElementById("modal-artwork-img");
const modalArtworkCanvas = document.getElementById("modal-artwork-canvas");
const modalArtStyleBadge = document.getElementById("modal-art-style-badge");
const modalArtPrompt = document.getElementById("modal-art-prompt");
const copyPromptBtn = document.getElementById("copy-prompt-btn");
const modalEraBadge = document.getElementById("modal-era-badge");
const modalOpus = document.getElementById("modal-opus");
const modalWorkTitle = document.getElementById("modal-work-title");
const modalComposerName = document.getElementById("modal-composer-name");
const modalMoodTags = document.getElementById("modal-mood-tags");
const modalStoryText = document.getElementById("modal-story-text");
const modalListeningText = document.getElementById("modal-listening-text");

// =========================================
// 功能 1：AI 樂曲意象畫廊 Modal 與雙軌視覺渲染
// =========================================
function paintProceduralArt(canvas, work, era) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const [cDark, cMid, cAccent] = work.palette || ["#0d111a", "#3a4a63", "#d4af37"];

  ctx.clearRect(0, 0, w, h);

  // 1. 基底漸層畫布
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, cDark);
  bgGrad.addColorStop(0.55, cMid);
  bgGrad.addColorStop(1, cDark);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 依據曲名生成穩定隨機種子，使每首曲目擁有獨一無二的意境構圖
  let seed = 0;
  for (let i = 0; i < work.title.length; i++) {
    seed = (seed * 31 + work.title.charCodeAt(i)) % 100000;
  }
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // 2. 依樂派繪製專屬藝術筆觸（印象派水彩光暈 / 浪漫派星輝與流雲 / 古典與巴洛克金色建築線）
  if (era === "Impressionism") {
    // 印象派水彩光斑與水面月影漣漪
    for (let i = 0; i < 36; i++) {
      const rx = rand() * w;
      const ry = rand() * h;
      const radius = 35 + rand() * 85;
      const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, radius);
      g.addColorStop(0, `${cAccent}33`);
      g.addColorStop(0.6, `${cMid}22`);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(rx, ry, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    // 水面微光波紋
    ctx.strokeStyle = `${cAccent}44`;
    ctx.lineWidth = 1.2;
    for (let y = h * 0.55; y < h * 0.92; y += 9) {
      ctx.beginPath();
      const span = 40 + rand() * 140;
      const startX = w * 0.5 - span * 0.5 + (rand() - 0.5) * 60;
      ctx.moveTo(startX, y);
      ctx.lineTo(startX + span, y);
      ctx.stroke();
    }
  } else if (era === "Romantic") {
    // 浪漫主義戲劇性星雲與遠山光暈
    const sunX = w * (0.3 + rand() * 0.4);
    const sunY = h * (0.28 + rand() * 0.2);
    const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 220);
    halo.addColorStop(0, `${cAccent}88`);
    halo.addColorStop(0.45, `${cMid}44`);
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 220, 0, Math.PI * 2);
    ctx.fill();

    // 層疊山巒剪影
    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = layer === 2 ? `${cDark}ee` : `${cDark}99`;
      ctx.beginPath();
      ctx.moveTo(0, h);
      const baseH = h * (0.62 + layer * 0.1);
      for (let x = 0; x <= w; x += 28) {
        const peak = Math.sin(x * 0.012 + layer * 2 + rand()) * (28 - layer * 5);
        ctx.lineTo(x, baseH + peak);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }

    // 星空微塵
    ctx.fillStyle = `${cAccent}bb`;
    for (let s = 0; s < 45; s++) {
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h * 0.6, 0.8 + rand() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Baroque & Classical：金色建築拱門光束與樂譜黃金比例線
    const beam = ctx.createLinearGradient(w * 0.2, 0, w * 0.8, h);
    beam.addColorStop(0, `${cAccent}55`);
    beam.addColorStop(0.5, `${cAccent}18`);
    beam.addColorStop(1, "transparent");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(w * 0.15, 0);
    ctx.lineTo(w * 0.55, 0);
    ctx.lineTo(w * 0.95, h);
    ctx.lineTo(w * 0.35, h);
    ctx.closePath();
    ctx.fill();

    // 典雅金色同心幾何拱圈
    ctx.strokeStyle = `${cAccent}38`;
    ctx.lineWidth = 1.2;
    for (let r = 65; r <= 210; r += 35) {
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.52, r, Math.PI, 0);
      ctx.stroke();
    }
  }

  // 3. 融入浮水印樂譜五線與高音譜號意象
  ctx.strokeStyle = "rgba(247, 231, 190, 0.14)";
  ctx.lineWidth = 1;
  const staffTop = h * 0.72;
  for (let line = 0; line < 5; line++) {
    ctx.beginPath();
    ctx.moveTo(28, staffTop + line * 6);
    ctx.lineTo(w - 28, staffTop + line * 6);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(247, 231, 190, 0.22)";
  ctx.font = 'italic 44px "Cormorant Garamond", serif';
  ctx.fillText("𝄞", 38, staffTop + 26);

  // 4. 畫框暗角質感 (Vignette)
  const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.65);
  vignette.addColorStop(0, "transparent");
  vignette.addColorStop(1, "rgba(8, 10, 14, 0.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
}

function openArtworkModal(maestro, work) {
  lastFocusedElement = document.activeElement;

  modalEraBadge.textContent = maestro.era;
  modalOpus.textContent = work.opus;
  modalWorkTitle.textContent = work.title;
  modalComposerName.textContent = `${maestro.nameZh} (${maestro.nameEn})`;
  modalArtStyleBadge.textContent = `✦ ${work.artStyle}`;
  modalArtPrompt.textContent = work.artPrompt;
  modalStoryText.textContent = work.story;
  modalListeningText.textContent = work.listeningFocus;

  // 渲染心情標籤
  while (modalMoodTags.firstChild) {
    modalMoodTags.removeChild(modalMoodTags.firstChild);
  }
  (work.moods || []).forEach((mood) => {
    const span = document.createElement("span");
    span.className = "modal-mood-pill";
    span.textContent = `#${mood}`;
    modalMoodTags.appendChild(span);
  });

  // 雙軌視覺引擎：若有預先生成的 artworkUrl 則顯示圖片，否則啟動 Canvas 意境繪畫
  if (work.artworkUrl && work.artworkUrl.trim() !== "") {
    modalArtworkImg.src = work.artworkUrl;
    modalArtworkImg.alt = `${maestro.nameZh}《${work.title}》AI 意境插畫`;
    modalArtworkImg.classList.remove("hidden");
    modalArtworkCanvas.classList.add("hidden");
  } else {
    modalArtworkImg.classList.add("hidden");
    modalArtworkCanvas.classList.remove("hidden");
    paintProceduralArt(modalArtworkCanvas, work, maestro.era);
  }

  copyPromptBtn.textContent = "複製提示詞";
  artworkModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeArtworkModal() {
  artworkModal.classList.add("hidden");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

modalCloseBtn.addEventListener("click", closeArtworkModal);
artworkModal.addEventListener("click", (e) => {
  if (e.target === artworkModal) closeArtworkModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !artworkModal.classList.contains("hidden")) {
    closeArtworkModal();
  }
});

copyPromptBtn.addEventListener("click", () => {
  const text = modalArtPrompt.textContent;
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    copyPromptBtn.textContent = "已複製 ✓";
    window.setTimeout(() => {
      copyPromptBtn.textContent = "複製提示詞";
    }, 1800);
  });
});

// =========================================
// 功能 2：今日心情 / 聆聽情境曲目推薦
// =========================================
function renderMoodRecommendations(mood) {
  while (moodResultsGrid.firstChild) {
    moodResultsGrid.removeChild(moodResultsGrid.firstChild);
  }

  const matchedItems = [];
  MAESTROS.forEach((maestro) => {
    maestro.masterpieces.forEach((work) => {
      if (work.moods && work.moods.includes(mood)) {
        matchedItems.push({ maestro, work });
      }
    });
  });

  moodResultsHeading.textContent = `為你的「#${mood}」時刻精選 ${matchedItems.length} 首典藏曲目：`;

  matchedItems.forEach(({ maestro, work }) => {
    const card = document.createElement("article");
    card.className = "mood-rec-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `開啟 ${maestro.nameZh} ${work.title} 意象賞析`);

    const topLine = document.createElement("div");
    topLine.className = "rec-composer-line";

    const compSpan = document.createElement("span");
    compSpan.textContent = `${maestro.nameZh} · ${maestro.era}`;

    const opusSpan = document.createElement("span");
    opusSpan.textContent = work.opus;

    topLine.appendChild(compSpan);
    topLine.appendChild(opusSpan);

    const titleEl = document.createElement("h4");
    titleEl.className = "rec-work-title";
    titleEl.textContent = work.title;

    const noteEl = document.createElement("p");
    noteEl.className = "rec-work-note";
    noteEl.textContent = work.note;

    const hintEl = document.createElement("div");
    hintEl.className = "rec-action-hint";
    hintEl.textContent = "展開 AI 意象賞析 ↗";

    card.appendChild(topLine);
    card.appendChild(titleEl);
    card.appendChild(noteEl);
    card.appendChild(hintEl);

    const handleSelect = () => {
      // 同步切換主展區至該作曲家，並開啟該曲目的 AI 意象畫廊視窗
      if (selectedMaestroId !== maestro.id) {
        selectedMaestroId = maestro.id;
        if (currentEra !== "All" && currentEra !== maestro.era) {
          currentEra = "All";
          eraTabs.forEach((t) => {
            const isAll = t.getAttribute("data-era") === "All";
            t.classList.toggle("active", isAll);
            t.setAttribute("aria-selected", String(isAll));
          });
        }
        renderShowcase(maestro, false);
        renderGallery();
      }
      openArtworkModal(maestro, work);
    };

    card.addEventListener("click", handleSelect);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSelect();
      }
    });

    moodResultsGrid.appendChild(card);
  });

  moodResultsDrawer.classList.remove("hidden");
  clearMoodBtn.classList.remove("hidden");
}

function clearMoodFilter() {
  activeMood = null;
  moodTags.forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-pressed", "false");
  });
  moodResultsDrawer.classList.add("hidden");
  clearMoodBtn.classList.add("hidden");
}

moodTags.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mood = btn.getAttribute("data-mood");
    if (!mood) return;

    if (activeMood === mood) {
      clearMoodFilter();
      return;
    }

    activeMood = mood;
    moodTags.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-pressed", String(isSelected));
    });

    renderMoodRecommendations(mood);
  });
});

clearMoodBtn.addEventListener("click", clearMoodFilter);

// =========================================
// 安全 DOM 渲染：左側主展區 (Showcase)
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

    while (masterpiecesListEl.firstChild) {
      masterpiecesListEl.removeChild(masterpiecesListEl.firstChild);
    }

    maestro.masterpieces.forEach((work) => {
      const li = document.createElement("li");
      li.className = "masterpiece-item";
      li.setAttribute("tabindex", "0");
      li.setAttribute("role", "button");
      li.setAttribute("aria-label", `檢視 ${work.title} 的 AI 意象插畫與賞析`);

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

      const footerLine = document.createElement("div");
      footerLine.className = "work-footer-line";

      const moodsWrap = document.createElement("div");
      moodsWrap.className = "work-mini-moods";
      (work.moods || []).forEach((m) => {
        const pill = document.createElement("span");
        pill.className = "mini-mood-pill";
        pill.textContent = `#${m}`;
        moodsWrap.appendChild(pill);
      });

      const ctaSpan = document.createElement("span");
      ctaSpan.className = "inspect-cta";
      ctaSpan.textContent = "🎨 開啟意象畫廊 ↗";

      footerLine.appendChild(moodsWrap);
      footerLine.appendChild(ctaSpan);

      li.appendChild(headerLine);
      li.appendChild(noteP);
      li.appendChild(footerLine);

      li.addEventListener("click", () => openArtworkModal(maestro, work));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openArtworkModal(maestro, work);
        }
      });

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

(function () {
  const TR = JSON.parse(document.getElementById('i18n').textContent);
  const DIALECT_COUNT = (() => {
    try {
      return JSON.parse(document.getElementById('data').textContent).length;
    } catch (e) {
      return 0;
    }
  })();

  const $ = (id) => document.getElementById(id);
  const ALLOWED = ['en', 'zh', 'vi', 'id'];
  let L = 'en';
  let cur = null;

  try {
    const v = localStorage.getItem('lang');
    if (v && ALLOWED.includes(v)) L = v;
  } catch (e) {}

  const U = (k) =>
    (TR.ui[L] && TR.ui[L][k]) ||
    (TR.ui.en && TR.ui.en[k]) ||
    (TR.ui.ja && TR.ui.ja[k]) ||
    '';

  const REGION_TEXT = {
    en: {
      HOKKAIDO: { tagJp: '北海道', name: 'Hokkaido', vibe: 'The Frontier', note: 'An island dialect shaped by distance, weather, and migration.' },
      TOHOKU: { tagJp: '東北', name: 'Tohoku', vibe: 'Snow Country', note: 'Softened consonants and a rhythm all its own.' },
      KANTO: { tagJp: '関東', name: 'Kanto', vibe: 'City Lights', note: 'The standard you know, with local accents hiding in plain sight.' },
      CHUBU: { tagJp: '中部', name: 'Chubu', vibe: 'Alps & Nagoya Meshi', note: 'Mountain valleys and snow country, each with its own turn of phrase.' },
      KANSAI: { tagJp: '関西', name: 'Kansai', vibe: 'The Comedian', note: 'Warm, fast, and expressive — every sentence has a little spark.' },
      CHUGOKU: { tagJp: '中国', name: 'Chugoku', vibe: 'Peaches & Okonomiyaki', note: 'Blunt, rhythmic, and unexpectedly tender underneath.' },
      SHIKOKU: { tagJp: '四国', name: 'Shikoku', vibe: 'Pilgrimage Trails', note: 'A gentle cadence carried across four mountainous prefectures.' },
      KYUSHU: { tagJp: '九州', name: 'Kyushu', vibe: 'Volcanoes & Tonkotsu', note: 'A melodic mix of ancient roots and open-sea influences.' },
      OKINAWA: { tagJp: '沖縄', name: 'Okinawa', vibe: 'Ryukyu Culture', note: 'Its own island language, older than the standard tongue.' },
    },
    zh: {
      HOKKAIDO: { tagJp: '北海道', name: '北海道', vibe: '开拓边疆', note: '由距离、气候与移民共同塑造的岛屿方言。' },
      TOHOKU: { tagJp: '東北', name: '东北', vibe: '雪国之声', note: '辅音柔和，拥有独一无二的节奏感。' },
      KANTO: { tagJp: '関東', name: '关东', vibe: '都会之光', note: '以标准语为基底，日常中仍藏着各地的口音。' },
      CHUBU: { tagJp: '中部', name: '中部', vibe: '阿尔卑斯与名古屋美食', note: '山谷与雪国之间，每个地区的说法各具特色。' },
      KANSAI: { tagJp: '関西', name: '关西', vibe: '笑声之乡', note: '温暖、明快而富有表现力，每句话都带着火花。' },
      CHUGOKU: { tagJp: '中国', name: '中国地方', vibe: '白桃与御好烧', note: '直爽有节奏，细听之下却意外温柔。' },
      SHIKOKU: { tagJp: '四国', name: '四国', vibe: '朝圣之路', note: '贯穿四个多山县份的舒缓语调。' },
      KYUSHU: { tagJp: '九州', name: '九州', vibe: '火山与豚骨拉面', note: '融合古老根源与海洋气息的悦耳语感。' },
      OKINAWA: { tagJp: '沖縄', name: '冲绳', vibe: '琉球文化', note: '比标准日语更古老的独特岛屿语言。' },
    },
    vi: {
      HOKKAIDO: { tagJp: '北海道', name: 'Hokkaido', vibe: 'Vùng biên viễn', note: 'Phương ngữ đảo được hun đúc bởi khoảng cách, khí hậu và lịch sử di cư.' },
      TOHOKU: { tagJp: '東北', name: 'Tohoku', vibe: 'Miền tuyết', note: 'Phụ âm mềm mại cùng nhịp điệu rất riêng.' },
      KANTO: { tagJp: '関東', name: 'Kanto', vibe: 'Ánh đèn đô thị', note: 'Tiếng chuẩn quen thuộc nhưng vẫn ẩn chứa giọng địa phương.' },
      CHUBU: { tagJp: '中部', name: 'Chubu', vibe: 'Dãy Alps & Ẩm thực Nagoya', note: 'Từ thung lũng núi đến miền tuyết, mỗi nơi có cách nói riêng.' },
      KANSAI: { tagJp: '関西', name: 'Kansai', vibe: 'Xứ sở tiếng cười', note: 'Ấm áp, nhanh nhạy và giàu biểu cảm — câu nào cũng đầy sức sống.' },
      CHUGOKU: { tagJp: '中国', name: 'Chugoku', vibe: 'Đào & Okonomiyaki', note: 'Bộc trực, nhịp nhàng nhưng ẩn sau lại rất dịu dàng.' },
      SHIKOKU: { tagJp: '四国', name: 'Shikoku', vibe: 'Cung đường hành hương', note: 'Ngữ điệu nhẹ nhàng trải dài qua bốn tỉnh miền núi.' },
      KYUSHU: { tagJp: '九州', name: 'Kyushu', vibe: 'Núi lửa & Tonkotsu', note: 'Sự hòa quyện du dương giữa cội nguồn xưa và giao thoa biển cả.' },
      OKINAWA: { tagJp: '沖縄', name: 'Okinawa', vibe: 'Văn hóa Ryukyu', note: 'Ngôn ngữ đảo riêng biệt, có lịch sử lâu đời hơn tiếng chuẩn.' },
    },
    id: {
      HOKKAIDO: { tagJp: '北海道', name: 'Hokkaido', vibe: 'Perbatasan Utara', note: 'Dialek pulau yang dibentuk oleh jarak, cuaca, dan sejarah migrasi.' },
      TOHOKU: { tagJp: '東北', name: 'Tohoku', vibe: 'Negeri Salju', note: 'Konsonan lembut dengan irama yang sangat khas.' },
      KANTO: { tagJp: '関東', name: 'Kanto', vibe: 'Lampu Kota', note: 'Bahasa standar yang akrab, namun menyimpan aksen lokal di dalamnya.' },
      CHUBU: { tagJp: '中部', name: 'Chubu', vibe: 'Pegunungan Alpen & Nagoya Meshi', note: 'Dari lembah gunung hingga daerah bersalju, tiap wilayah punya ungkapan sendiri.' },
      KANSAI: { tagJp: '関西', name: 'Kansai', vibe: 'Pusat Komedi', note: 'Hangat, cepat, dan ekspresif — setiap kalimat terasa hidup.' },
      CHUGOKU: { tagJp: '中国', name: 'Chugoku', vibe: 'Persik & Okonomiyaki', note: 'Blak-blakan, berirama, tetapi hangat di baliknya.' },
      SHIKOKU: { tagJp: '四国', name: 'Shikoku', vibe: 'Jalur Ziarah', note: 'Intonasi lembut yang mengalir di empat prefektur pegunungan.' },
      KYUSHU: { tagJp: '九州', name: 'Kyushu', vibe: 'Gunung Berapi & Tonkotsu', note: 'Perpaduan merdu antara akar kuno dan pengaruh lautan.' },
      OKINAWA: { tagJp: '沖縄', name: 'Okinawa', vibe: 'Budaya Ryukyu', note: 'Bahasa pulau tersendiri yang lebih tua daripada bahasa standar.' },
    },
  };

  const COPY = {
    en: {
      htmlLang: 'en',
      heroH1: 'Japanese Dialects: Discover the Real <em>Language</em> of Japan',
      heroLead:
        'Explore Japanese dialects, local slang, and unique expressions from nine regions of Japan. Discover the words locals actually use in everyday life.',
      mapH2: 'Pick a dialect from the map',
      mapP: 'Tap a region to explore its local slang and expressions.',
      regionsH2: 'Wander the nine regions <em class="accent-em">of Japan</em>',
      moreFallback: 'More words',
      closeFallback: 'Close',
      comingSoon: ' (Dialect data for this region is coming soon.)',
      missingNote:
        'English phrase translations for this dialect are being prepared. Japanese standard equivalents are shown for now.',
      ovEyebrow: 'REGIONAL GUIDE',
      ovTitle: 'Nine Regions of Japanese Dialects',
      ovSub: '9地域の方言インデックス',
      ovSubLang: 'ja',
      ovIntro:
        'Every region has its own rhythm, slang, and everyday expressions. Browse the overview below or jump up to the interactive map.',
      ovJump: 'Explore interactive map ↑',
      regions: {
        '01': { title: 'Hokkaido Dialect', desc: 'Known for punchy everyday words like <em>namara</em> (very), <em>menkoi</em> (cute), and <em>shitakke</em> (see you / well then).' },
        '02': { title: 'Tohoku Dialect', desc: 'Warm, soft-sounding northern speech featuring expressions like <em>nda</em> (yes / right) and <em>kepparu</em> (do your best).' },
        '03': { title: 'Kanto Dialect', desc: "Includes Tokyo casual speech and neighboring varieties with endings like <em>jan</em> (isn't it?) and <em>dabe</em> (probably)." },
        '04': { title: 'Chubu Dialect', desc: 'Covers Nagoya, Shizuoka, and mountain areas, marked by lively intensifiers like <em>dera</em> (super) and endings like <em>zura</em>.' },
        '05': { title: 'Kansai Dialect', desc: 'Spoken across Osaka, Kyoto, and Kobe—famous for <em>nandeyanen</em>, <em>ōkini</em> (thank you), and <em>meccha</em> (very).' },
        '06': { title: 'Chugoku Dialect', desc: 'Western Honshu speech including Hiroshima and Okayama, known for <em>buchi</em> (very), <em>jakee</em> (because), and <em>bokkee</em>.' },
        '07': { title: 'Shikoku Dialect', desc: "Island varieties rich in local flair, from Kochi's <em>kojanto</em> (very) and <em>zeyo</em> to Awa and Sanuki's <em>honaken</em> (so)." },
        '08': { title: 'Kyushu Dialect', desc: 'Expressive southern dialects such as Hakata-ben, recognized by endings like <em>bai</em> and <em>tai</em>, and <em>yoka</em> (good).' },
        '09': { title: 'Okinawa Dialect (Ryukyuan)', desc: 'Distinct heritage expressions from the Ryukyu islands, including <em>mensōre</em> (welcome) and <em>haisai</em> (hello).' },
      },
      faqEyebrow: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      faqSub: 'よくある質問',
      faqSubLang: 'ja',
      faqs: [
        { q: 'What are Japanese dialects?', a: 'Japanese dialects (方言, hōgen) are regional varieties of Japanese spoken across the country. They differ from standard Tokyo Japanese in vocabulary, pronunciation, pitch accent, and grammar endings—often reflecting centuries of local history and culture.' },
        { q: 'How many dialects are there in Japan?', a: 'Japan does not have one fixed official count because dialects blend gradually from town to town. Linguists commonly group them into major regional families—such as Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu, and the Ryukyuan languages of Okinawa—covering dozens of distinct local speech areas.' },
        { q: 'What is the difference between Tokyo Japanese and regional dialects?', a: 'Standard Japanese taught in textbooks is based on Tokyo speech. Regional dialects change everyday words (for example, "very" becomes namara in Hokkaido, meccha in Kansai, or buchi in Hiroshima), sentence-ending particles, and intonation—making local conversation sound warmer and distinct.' },
        { q: 'Can tourists use Japanese dialects?', a: 'Yes, locals usually appreciate travelers trying a friendly regional word or greeting like ōkini (thank you in Kansai) or mensōre (welcome in Okinawa). Stick to polite forms in formal settings, and save playful slang for casual chats, izakaya, and shops.' },
        { q: 'What does "Namara" mean in Hokkaido dialect?', a: 'Namara (なまら) means "very," "extremely," or "super" in Hokkaido dialect. Locals say phrases like "Namara umai!" (Extremely delicious!) or "Namara samui!" (It\'s freezing cold!).' },
        { q: 'Is Kansai dialect different from standard Japanese?', a: 'Yes. Kansai dialect (Kansai-ben)—spoken in Osaka, Kyoto, and Kobe—is the most widely recognized regional variety in Japan. It uses distinct words like meccha (very) and ōkini (thank you), softer or livelier intonation, and different verb endings than standard Tokyo Japanese.' },
      ],
      metaBrand: 'SHIRANGAKE — Untranslatable Dialects',
      metaCount: (n) => `${n} dialects · 9 regions`,
    },
    zh: {
      htmlLang: 'zh-Hans',
      heroH1: '日本方言：探索教科书外的真正<em>日语</em>',
      heroLead: '探索日本九大地区的方言、当地俚语和独特表达，发现当地人在日常生活中真正使用的语言。',
      mapH2: '从地图选择方言',
      mapP: '点击地区，查看当地的俚语与日常表达。',
      regionsH2: '漫游日本<em class="accent-em">九大地区</em>',
      moreFallback: '查看更多词汇',
      closeFallback: '收起',
      comingSoon: '（该地区的方言数据正在准备中）',
      missingNote: '※ 该方言的中文翻译正在完善中，目前暂以英语或标准日语显示。',
      ovEyebrow: '地区指南',
      ovTitle: '日本九大地区方言',
      ovSub: '按地区浏览日本方言',
      ovSubLang: 'zh-Hans',
      ovIntro: '每个地区都有独特的语调、俚语与日常表达。可先浏览下方总览，或返回上方交互地图查看详情。',
      ovJump: '返回交互地图 ↑',
      regions: {
        '01': { title: '北海道方言', desc: '以干脆利落的日常词汇闻名，如 <em>namara</em>（非常）、<em>menkoi</em>（可爱）和 <em>shitakke</em>（再见／那么）。' },
        '02': { title: '东北方言', desc: '语感柔和温暖的北方方言，代表表达有 <em>nda</em>（是啊／没错）和 <em>kepparu</em>（加油）。' },
        '03': { title: '关东方言', desc: '包含东京日常口语及周边地区方言，常见句尾如 <em>jan</em>（不是吗）和 <em>dabe</em>（大概吧）。' },
        '04': { title: '中部方言', desc: '涵盖名古屋、静冈及山区地带，以 <em>dera</em>（超级）和句尾 <em>zura</em> 等生动表达为特色。' },
        '05': { title: '关西方言', desc: '通行于大阪、京都与神户，以 <em>nandeyanen</em>、<em>ōkini</em>（谢谢）和 <em>meccha</em>（非常）闻名。' },
        '06': { title: '中国地方方言', desc: '本州西部包括广岛与冈山的方言，代表词有 <em>buchi</em>（非常）、<em>jakee</em>（因为）和 <em>bokkee</em>。' },
        '07': { title: '四国防言', desc: '富有地方色彩的岛屿方言，如高知的 <em>kojanto</em>（非常）、<em>zeyo</em> 及阿波・赞岐的 <em>honaken</em>（所以）。' },
        '08': { title: '九州方言', desc: '充满活力的南方方言（如博多弁），常见句尾 <em>bai</em>、<em>tai</em> 以及 <em>yoka</em>（好）。' },
        '09': { title: '冲绳方言（琉球语）', desc: '源自琉球群岛的独特传统表达，如 <em>mensōre</em>（欢迎）和 <em>haisai</em>（你好）。' },
      },
      faqEyebrow: 'FAQ',
      faqTitle: '常见问题',
      faqSub: '旅行者最常问的日本方言问题',
      faqSubLang: 'zh-Hans',
      faqs: [
        { q: '什么是日本方言？', a: '日本方言（方言，hōgen）是日本各地使用的地域变体。它们在词汇、发音、声调和句尾语法上与东京标准语不同，往往反映了当地数百年的历史与文化。' },
        { q: '日本有多少种方言？', a: '由于方言在相邻城镇间逐渐过渡，日本并没有单一的官方数量。语言学界通常将其分为北海道、东北、关东、中部、关西、中国、四国、九州以及冲绳琉球语等主要片区，下面包含数十种各具特色的地域话。' },
        { q: '东京标准语和地方方言有什么区别？', a: '教科书里的标准日语以东京话为基础。地方方言会替换常用词（例如“非常”在北海道叫 namara、关西叫 meccha、广岛叫 buchi），也会改变句尾助词和语调，使日常对话听起来更亲切生动。' },
        { q: '游客可以使用日本方言吗？', a: '可以，当地人通常很欢迎游客尝试一句友善的方言问候，比如关西的 ōkini（谢谢）或冲绳的 mensōre（欢迎）。正式场合仍建议用礼貌语，在居酒屋、小店或轻松聊天时再用俚语。' },
        { q: '北海道方言里的“Namara”是什么意思？', a: 'Namara（なまら）在北海道方言中意思是“非常”“超级”“极其”。当地人常说“Namara umai!”（超级好吃！）或“Namara samui!”（冷极了！）。' },
        { q: '关西方言和标准日语区别大吗？', a: '是的。通行于大阪、京都、神户的关西方言（关西弁）是日本最具知名度的地域方言，使用 meccha（非常）、ōkini（谢谢）等独特词汇，语调更轻快柔和，动词结尾也与东京标准语不同。' },
      ],
      metaBrand: 'SHIRANGAKE — 无法翻译的日本方言',
      metaCount: (n) => `${n} 种方言 · 9 个地区`,
    },
    vi: {
      htmlLang: 'vi',
      heroH1: 'Phương ngữ Nhật Bản: Khám phá <em>ngôn ngữ thật</em> của Nhật',
      heroLead: 'Khám phá phương ngữ Nhật Bản, tiếng lóng địa phương và những cách diễn đạt độc đáo từ chín vùng miền. Tìm hiểu những từ người bản xứ thực sự dùng hằng ngày.',
      mapH2: 'Chọn phương ngữ từ bản đồ',
      mapP: 'Chạm vào một vùng để khám phá tiếng lóng và cách nói địa phương.',
      regionsH2: 'Khám phá <em class="accent-em">chín vùng miền</em> Nhật Bản',
      moreFallback: 'Xem thêm từ',
      closeFallback: 'Đóng',
      comingSoon: ' (Dữ liệu phương ngữ vùng này đang được chuẩn bị.)',
      missingNote: '※ Bản dịch tiếng Việt cho phương ngữ này đang được bổ sung. Tạm hiển thị tiếng Anh hoặc tiếng Nhật chuẩn.',
      ovEyebrow: 'CẨM NANG VÙNG MIỀN',
      ovTitle: 'Chín vùng phương ngữ Nhật Bản',
      ovSub: 'Chỉ mục phương ngữ 9 vùng',
      ovSubLang: 'vi',
      ovIntro: 'Mỗi vùng đều có nhịp điệu, tiếng lóng và cách nói hằng ngày riêng. Xem tổng quan bên dưới hoặc quay lại bản đồ tương tác.',
      ovJump: 'Xem bản đồ tương tác ↑',
      regions: {
        '01': { title: 'Phương ngữ Hokkaido', desc: 'Nổi tiếng với các từ đời thường đầy sức sống như <em>namara</em> (rất), <em>menkoi</em> (dễ thương) và <em>shitakke</em> (tạm biệt / vậy nhé).' },
        '02': { title: 'Phương ngữ Tohoku', desc: 'Cách nói miền Bắc ấm áp, nhẹ nhàng với các biểu đạt như <em>nda</em> (đúng rồi) và <em>kepparu</em> (cố lên).' },
        '03': { title: 'Phương ngữ Kanto', desc: 'Bao gồm khẩu ngữ Tokyo và các vùng lân cận với đuôi câu đặc trưng như <em>jan</em> (đúng không?) và <em>dabe</em> (chắc vậy).' },
        '04': { title: 'Phương ngữ Chubu', desc: 'Trải dài từ Nagoya, Shizuoka đến vùng núi, nổi bật với từ nhấn mạnh <em>dera</em> (siêu) và đuôi câu <em>zura</em>.' },
        '05': { title: 'Phương ngữ Kansai', desc: 'Phổ biến tại Osaka, Kyoto và Kobe—nổi tiếng với <em>nandeyanen</em>, <em>ōkini</em> (cảm ơn) và <em>meccha</em> (rất).' },
        '06': { title: 'Phương ngữ Chugoku', desc: 'Tiếng nói miền Tây Honshu gồm Hiroshima và Okayama, nổi bật với <em>buchi</em> (rất), <em>jakee</em> (bởi vì) và <em>bokkee</em>.' },
        '07': { title: 'Phương ngữ Shikoku', desc: 'Phương ngữ đảo giàu bản sắc, từ <em>kojanto</em> (rất) và <em>zeyo</em> ở Kochi đến <em>honaken</em> (vậy nên) ở Awa và Sanuki.' },
        '08': { title: 'Phương ngữ Kyushu', desc: 'Các phương ngữ miền Nam biểu cảm như Hakata-ben, dễ nhận ra nhờ đuôi câu <em>bai</em>, <em>tai</em> và từ <em>yoka</em> (tốt).' },
        '09': { title: 'Phương ngữ Okinawa (Ryukyu)', desc: 'Những cách nói di sản độc đáo của quần đảo Ryukyu, gồm <em>mensōre</em> (chào mừng) và <em>haisai</em> (xin chào).' },
      },
      faqEyebrow: 'FAQ',
      faqTitle: 'Câu hỏi thường gặp',
      faqSub: 'Giải đáp cho du khách',
      faqSubLang: 'vi',
      faqs: [
        { q: 'Phương ngữ Nhật Bản là gì?', a: 'Phương ngữ Nhật Bản (方言, hōgen) là các biến thể vùng miền của tiếng Nhật trên khắp cả nước. Chúng khác tiếng Tokyo chuẩn về từ vựng, phát âm, trọng âm cao độ và đuôi câu ngữ pháp, phản ánh lịch sử và văn hóa địa phương qua nhiều thế kỷ.' },
        { q: 'Nhật Bản có bao nhiêu phương ngữ?', a: 'Nhật Bản không có một con số chính thức cố định vì phương ngữ chuyển đổi dần giữa các địa phương. Các nhà ngôn ngữ thường chia thành 9 nhóm vùng lớn gồm Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu và nhóm ngôn ngữ Ryukyu ở Okinawa.' },
        { q: 'Tiếng Nhật Tokyo khác gì so với phương ngữ vùng miền?', a: 'Tiếng Nhật chuẩn trong sách giáo khoa dựa trên giọng Tokyo. Phương ngữ thay đổi từ ngữ hằng ngày (ví dụ "rất" là namara ở Hokkaido, meccha ở Kansai hay buchi ở Hiroshima), trợ từ cuối câu và ngữ điệu, tạo cảm giác gần gũi hơn.' },
        { q: 'Du khách có thể dùng phương ngữ Nhật Bản không?', a: 'Có, người địa phương thường rất thích khi du khách thử một câu chào thân thiện như ōkini (cảm ơn ở Kansai) hay mensōre (chào mừng ở Okinawa). Nên dùng kính ngữ ở nơi trang trọng và chỉ dùng tiếng lóng khi trò chuyện thoải mái.' },
        { q: '"Namara" trong phương ngữ Hokkaido nghĩa là gì?', a: 'Namara (なまら) có nghĩa là "rất", "cực kỳ" hoặc "siêu" trong phương ngữ Hokkaido. Người dân thường nói "Namara umai!" (Ngon cực kỳ!) hoặc "Namara samui!" (Lạnh buốt luôn!).' },
        { q: 'Phương ngữ Kansai có khác tiếng Nhật chuẩn không?', a: 'Có. Phương ngữ Kansai (Kansai-ben)—dùng ở Osaka, Kyoto và Kobe—là phương ngữ nổi tiếng nhất Nhật Bản với các từ riêng như meccha (rất), ōkini (cảm ơn), ngữ điệu sinh động và cách chia đuôi động từ khác tiếng Tokyo chuẩn.' },
      ],
      metaBrand: 'SHIRANGAKE — Phương ngữ không thể dịch',
      metaCount: (n) => `${n} phương ngữ · 9 vùng`,
    },
    id: {
      htmlLang: 'id',
      heroH1: 'Dialek Jepang: Temukan <em>Bahasa Asli</em> Jepang',
      heroLead: 'Jelajahi dialek Jepang, bahasa gaul lokal, dan ungkapan unik dari sembilan wilayah di Jepang. Temukan kata-kata yang benar-benar dipakai penduduk lokal sehari-hari.',
      mapH2: 'Pilih dialek dari peta',
      mapP: 'Ketuk suatu wilayah untuk menjelajahi slang dan ungkapan lokalnya.',
      regionsH2: 'Jelajahi sembilan wilayah <em class="accent-em">Jepang</em>',
      moreFallback: 'Lihat kata lainnya',
      closeFallback: 'Tutup',
      comingSoon: ' (Data dialek untuk wilayah ini sedang disiapkan.)',
      missingNote: '※ Terjemahan bahasa Indonesia untuk dialek ini sedang dilengkapi. Sementara ditampilkan bahasa Inggris atau Jepang standar.',
      ovEyebrow: 'PANDUAN WILAYAH',
      ovTitle: 'Sembilan Wilayah Dialek Jepang',
      ovSub: 'Indeks dialek 9 wilayah',
      ovSubLang: 'id',
      ovIntro: 'Setiap wilayah memiliki irama, slang, dan ungkapan harian tersendiri. Lihat ringkasan di bawah atau kembali ke peta interaktif.',
      ovJump: 'Lihat peta interaktif ↑',
      regions: {
        '01': { title: 'Dialek Hokkaido', desc: 'Dikenal dengan kata sehari-hari yang lugas seperti <em>namara</em> (sangat), <em>menkoi</em> (imut), dan <em>shitakke</em> (sampai jumpa / kalau begitu).' },
        '02': { title: 'Dialek Tohoku', desc: 'Tutur utara yang hangat dan lembut dengan ungkapan seperti <em>nda</em> (ya / benar) dan <em>kepparu</em> (semangat).' },
        '03': { title: 'Dialek Kanto', desc: 'Mencakup percakapan santai Tokyo dan wilayah sekitar dengan akhiran seperti <em>jan</em> (kan?) dan <em>dabe</em> (mungkin).' },
        '04': { title: 'Dialek Chubu', desc: 'Meliputi Nagoya, Shizuoka, dan daerah pegunungan, ditandai kata penekanan <em>dera</em> (super) dan akhiran <em>zura</em>.' },
        '05': { title: 'Dialek Kansai', desc: 'Dipakai di Osaka, Kyoto, dan Kobe—terkenal dengan <em>nandeyanen</em>, <em>ōkini</em> (terima kasih), dan <em>meccha</em> (sangat).' },
        '06': { title: 'Dialek Chugoku', desc: 'Tutur Honshu barat termasuk Hiroshima dan Okayama, dikenal lewat <em>buchi</em> (sangat), <em>jakee</em> (karena), dan <em>bokkee</em>.' },
        '07': { title: 'Dialek Shikoku', desc: 'Ragam pulau yang kaya ciri khas, dari <em>kojanto</em> (sangat) dan <em>zeyo</em> di Kochi hingga <em>honaken</em> (jadi) di Awa dan Sanuki.' },
        '08': { title: 'Dialek Kyushu', desc: 'Dialek selatan yang ekspresif seperti Hakata-ben, dikenali dari akhiran <em>bai</em>, <em>tai</em>, dan kata <em>yoka</em> (bagus).' },
        '09': { title: 'Dialek Okinawa (Ryukyu)', desc: 'Ungkapan warisan khas dari kepulauan Ryukyu, termasuk <em>mensōre</em> (selamat datang) dan <em>haisai</em> (halo).' },
      },
      faqEyebrow: 'FAQ',
      faqTitle: 'Pertanyaan yang Sering Diajukan',
      faqSub: 'Tanya jawab untuk wisatawan',
      faqSubLang: 'id',
      faqs: [
        { q: 'Apa itu dialek Jepang?', a: 'Dialek Jepang (方言, hōgen) adalah ragam bahasa Jepang daerah yang digunakan di seluruh negeri. Dialek berbeda dari bahasa Tokyo standar dalam kosakata, pelafalan, aksen nada, dan akhiran tata bahasa yang mencerminkan sejarah serta budaya lokal.' },
        { q: 'Ada berapa dialek di Jepang?', a: 'Jepang tidak memiliki satu angka resmi tetap karena dialek berubah secara bertahap antar kota. Para ahli bahasa umumnya mengelompokkannya ke sembilan wilayah besar—Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu, dan bahasa Ryukyu di Okinawa.' },
        { q: 'Apa perbedaan bahasa Jepang Tokyo dan dialek daerah?', a: 'Bahasa Jepang standar di buku pelajaran didasarkan pada tutur Tokyo. Dialek daerah mengganti kata sehari-hari (misalnya "sangat" menjadi namara di Hokkaido, meccha di Kansai, atau buchi di Hiroshima), partikel akhir kalimat, dan intonasinya.' },
        { q: 'Bolehkah wisatawan memakai dialek Jepang?', a: 'Boleh, penduduk lokal biasanya senang melihat wisatawan mencoba sapaan daerah yang ramah seperti ōkini (terima kasih di Kansai) atau mensōre (selamat datang di Okinawa). Tetap gunakan bahasa sopan di situasi formal, dan simpan slang untuk obrolan santai.' },
        { q: 'Apa arti "Namara" dalam dialek Hokkaido?', a: 'Namara (なまら) berarti "sangat", "luar biasa", atau "super" dalam dialek Hokkaido. Warga lokal biasa berkata "Namara umai!" (Enak banget!) atau "Namara samui!" (Dingin sekali!).' },
        { q: 'Apakah dialek Kansai berbeda dari bahasa Jepang standar?', a: 'Ya. Dialek Kansai (Kansai-ben)—yang dipakai di Osaka, Kyoto, dan Kobe—merupakan dialek daerah paling terkenal di Jepang dengan kosakata khas seperti meccha (sangat) dan ōkini (terima kasih), intonasi lebih hidup, serta akhiran kata kerja berbeda.' },
      ],
      metaBrand: 'SHIRANGAKE — Dialek yang Tak Terterjemahkan',
      metaCount: (n) => `${n} dialek · 9 wilayah`,
    },
  };

  const q = (s, h) => {
    const e = document.querySelector(s);
    if (e) e.innerHTML = h;
  };
  const setText = (el, text) => {
    if (el) el.textContent = text;
  };

  window.getRegionText = function (region) {
    const set = REGION_TEXT[L] || REGION_TEXT.en;
    return set[region] || REGION_TEXT.en[region] || null;
  };

  window.applyRegionPanelText = function (region) {
    const rt = window.getRegionText(region);
    if (!rt) return;
    setText($('regionTag'), region + ' · ' + rt.tagJp);
    setText($('regionName'), rt.vibe);
    setText($('regionNote'), rt.note);
  };

  window.updateCarouselLang = function () {
    document.querySelectorAll('#carTrack .region-card').forEach((card) => {
      const r = card.dataset.region;
      const rt = window.getRegionText(r);
      if (!rt) return;
      setText(card.querySelector('h3'), rt.name);
      setText(card.querySelector('p'), rt.vibe);
    });
  };

  window.updateDrawerLang = function () {
    const drawer = $('regionDrawer');
    if (!drawer || !drawer.classList.contains('show')) return;
    const region = drawer.dataset.region;
    if (!region) return;
    const rt = window.getRegionText(region);
    if (!rt) return;
    const c = COPY[L];
    const hasDialects =
      typeof dialectsOf === 'function' ? dialectsOf(region).length > 0 : true;
    setText(drawer.querySelector('.tag'), region + ' · ' + rt.tagJp);
    setText(drawer.querySelector('h4'), rt.vibe);
    setText(
      drawer.querySelector('.note'),
      rt.note + (hasDialects ? '' : c.comingSoon)
    );
  };

  const lab = () => {
    const toggleLabel = $('lexToggleLabel');
    const lexFull = $('lexFull');
    const c = COPY[L];
    if (toggleLabel && lexFull) {
      toggleLabel.textContent = lexFull.classList.contains('show')
        ? U('cl') || c.closeFallback
        : U('mo') || c.moreFallback;
    }
  };
  window.updateLexToggleLabel = lab;

  function stat() {
    const c = COPY[L];
    document.documentElement.lang = c.htmlLang;

    const h1 = document.querySelector('.hero h1');
    if (h1) {
      h1.setAttribute('lang', c.htmlLang);
      h1.innerHTML = c.heroH1;
    }
    const lead = document.querySelector('.hero .lead');
    if (lead) {
      lead.setAttribute('lang', c.htmlLang);
      lead.textContent = c.heroLead;
    }

    q('header nav a[href="#map"]', U('nm') || 'Map');
    q('header nav a[href="#dialect"]', U('nd') || 'Dialects');
    q('header nav a[href="#regions"]', U('nr') || 'Regions');

    const mapH2 = document.querySelector('#map .section-head h2');
    if (mapH2) {
      mapH2.setAttribute('lang', c.htmlLang);
      mapH2.textContent = c.mapH2;
    }
    const mapP = document.querySelector('#map .section-head p');
    if (mapP) {
      mapP.setAttribute('lang', c.htmlLang);
      mapP.textContent = c.mapP;
    }

    const ct = document.querySelectorAll('#dialect .cols .col-title');
    if (ct && ct.length >= 2) {
      ct[0].innerHTML =
        '<span>' + (U('tb') || 'TEXT BOOK') + '</span><span>' + (U('re') || 'REAL') + '</span>';
      ct[1].innerHTML = '<span>' + (U('wd') || 'VOCABULARY') + '</span><span></span>';
    }

    q('.lex-expand-head p', U('ln') || '');
    const ph = document.querySelectorAll('.phrase-set-head');
    if (ph && ph.length >= 2) {
      ph[0].innerHTML = '<span class="emoji" aria-hidden="true">🧑‍🤝‍🧑</span>' + (U('fr') || 'With friends');
      ph[1].innerHTML = '<span class="emoji" aria-hidden="true">💼</span>' + (U('wk') || 'At work');
    }

    const regionsH2 = document.querySelector('#regions .section-head h2');
    if (regionsH2) {
      regionsH2.setAttribute('lang', c.htmlLang);
      regionsH2.innerHTML = c.regionsH2;
    }

    // #regions-overview
    const ov = $('regions-overview');
    if (ov) {
      ov.setAttribute('lang', c.htmlLang);
      setText(ov.querySelector('[data-sg="ovEyebrow"]'), c.ovEyebrow);
      setText(ov.querySelector('[data-sg="ovTitle"]'), c.ovTitle);
      const ovSub = ov.querySelector('[data-sg="ovSub"]');
      if (ovSub) {
        ovSub.setAttribute('lang', c.ovSubLang);
        ovSub.textContent = c.ovSub;
      }
      setText(ov.querySelector('[data-sg="ovIntro"]'), c.ovIntro);
      setText(ov.querySelector('[data-sg="ovJump"]'), c.ovJump);
      ov.querySelectorAll('[data-sg-region]').forEach((card) => {
        const rc = c.regions[card.getAttribute('data-sg-region')];
        if (!rc) return;
        setText(card.querySelector('[data-sg-title]'), rc.title);
        const desc = card.querySelector('[data-sg-desc]');
        if (desc) desc.innerHTML = rc.desc;
      });
    }

    // #faq
    const faq = $('faq');
    if (faq) {
      faq.setAttribute('lang', c.htmlLang);
      setText(faq.querySelector('[data-sg="faqEyebrow"]'), c.faqEyebrow);
      setText(faq.querySelector('[data-sg="faqTitle"]'), c.faqTitle);
      const faqSub = faq.querySelector('[data-sg="faqSub"]');
      if (faqSub) {
        faqSub.setAttribute('lang', c.faqSubLang);
        faqSub.textContent = c.faqSub;
      }
      faq.querySelectorAll('[data-sg-faq]').forEach((item) => {
        const fc = c.faqs[Number(item.getAttribute('data-sg-faq'))];
        if (!fc) return;
        setText(item.querySelector('[data-sg-q]'), fc.q);
        setText(item.querySelector('[data-sg-a]'), fc.a);
      });
    }

    setText(document.querySelector('[data-sg="metaBrand"]'), c.metaBrand);
    setText(document.querySelector('[data-sg="metaCount"]'), c.metaCount(DIALECT_COUNT));

    document.querySelectorAll('.lang button').forEach((b) => {
      b.classList.toggle('on', b.dataset.l === L);
    });

    const activeRegion =
      typeof window.getCurrentRegion === 'function' ? window.getCurrentRegion() : 'HOKKAIDO';
    window.applyRegionPanelText(activeRegion);
    window.updateCarouselLang();
    window.updateDrawerLang();
    lab();
  }

  window.renderDialect = function (d) {
    cur = d;
    if (!d) return;

    const c = COPY[L];
    const T = TR.d[d.id] || {};
    const t = T[L] || {};
    const en = T.en || {};
    const rm = T.rm || {};
    const h = d.heroWord;

    const dCtx = $('dCtx');
    if (dCtx) dCtx.textContent = d.region + ' · ' + d.id;
    const dWord = $('dWord');
    if (dWord) dWord.textContent = h.word;
    const dJp = $('dJp');
    if (dJp) dJp.textContent = h.japanese;
    const dEn = $('dEn');
    if (dEn) dEn.textContent = t.hero || en.hero || h.english || '';

    const dPhrases = $('dPhrases');
    if (dPhrases) {
      dPhrases.innerHTML = (d.phrases || [])
        .map((p, i) => {
          const m = p.textbook.match(/^(.*?)\s*\((.*)\)\s*$/);
          const tb = m ? m[1] + ' (' + ((t.ph && t.ph[i]) || m[2]) + ')' : p.textbook;
          return `<div class="phrase-row"><span class="tb">${tb}</span><span class="rl">${p.reality}</span></div>`;
        })
        .join('');
    }

    const dLexicon = $('dLexicon');
    if (dLexicon) {
      dLexicon.innerHTML = (d.lexicon || [])
        .map(
          (l, i) =>
            `<div class="lex-row"><span class="w">${l.word}</span><span class="m">${
              (t.lx && t.lx[i]) || l.meaning
            }</span></div>`
        )
        .join('');
    }

    const ex = d.additionalLexicon || [];
    const lexCount = $('lexCount');
    if (lexCount) lexCount.textContent = ' (+' + ex.length + ')';
    const lexFull = $('lexFull');
    if (lexFull) {
      lexFull.innerHTML = ex
        .map(
          (l, i) =>
            `<div class="item"><div class="row"><span class="w">${l.word}${
              rm.ex && rm.ex[i] ? ' <i class="rmx">' + rm.ex[i] + '</i>' : ''
            }</span><span class="m">${
              (t.ex && t.ex[i]) || l.meaning
            }</span></div></div>`
        )
        .join('');
    }

    const hasPhraseTr = Boolean((t.fr && t.fr[0]) || (t.wk && t.wk[0]));
    const phraseSets = document.querySelector('#dialect .phrase-sets');
    let noteEl = $('sgTrNote');
    if (!noteEl && phraseSets && phraseSets.parentNode) {
      noteEl = document.createElement('p');
      noteEl.id = 'sgTrNote';
      noteEl.className = 'soon';
      noteEl.style.marginTop = '20px';
      phraseSets.parentNode.insertBefore(noteEl, phraseSets);
    }
    if (noteEl) {
      const hasAnyPhrase =
        (d.friendPhrases && d.friendPhrases.length) ||
        (d.workPhrases && d.workPhrases.length);
      if (!hasPhraseTr && hasAnyPhrase) {
        noteEl.textContent = c.missingNote;
        noteEl.style.display = 'block';
      } else {
        noteEl.textContent = '';
        noteEl.style.display = 'none';
      }
    }

    const renderPhrases = (items, key) =>
      (items || [])
        .map((p, i) => {
          const romaji = (rm[key] || [])[i] || '';
          const translation =
            (t[key] && t[key][i]) ||
            (L !== 'en' && en[key] && en[key][i]) ||
            p.meaning ||
            '';
          return `<div class="phrase-item">
            <div class="ph">${p.phrase}</div>
            ${romaji ? `<div class="rm">${romaji}</div>` : ''}
            ${translation ? `<div class="mn">${translation}</div>` : ''}
          </div>`;
        })
        .join('');

    const dFriendPhrases = $('dFriendPhrases');
    if (dFriendPhrases) dFriendPhrases.innerHTML = renderPhrases(d.friendPhrases, 'fr');

    const dWorkPhrases = $('dWorkPhrases');
    if (dWorkPhrases) dWorkPhrases.innerHTML = renderPhrases(d.workPhrases, 'wk');

    if (lexFull) lexFull.classList.remove('show');
    lab();
  };

  const lexToggleBtn = $('lexToggle');
  if (lexToggleBtn) {
    lexToggleBtn.onclick = () => {
      const box = $('lexFull');
      if (box) box.classList.toggle('show');
      lab();
    };
  }

  document.querySelectorAll('.lang button').forEach((b) => {
    b.onclick = () => {
      const next = b.dataset.l;
      if (!ALLOWED.includes(next)) return;
      L = next;
      try {
        localStorage.setItem('lang', L);
      } catch (e) {}
      stat();
      if (cur) window.renderDialect(cur);
    };
  });

  stat();
  if (typeof dialectsOf === 'function') {
    const activeRegion =
      typeof window.getCurrentRegion === 'function' ? window.getCurrentRegion() : 'HOKKAIDO';
    const list = dialectsOf(activeRegion);
    if (list && list[0]) window.renderDialect(list[0]);
  }
})();
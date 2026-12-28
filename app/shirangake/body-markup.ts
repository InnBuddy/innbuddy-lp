// Static page markup (from the approved design). {{COUNT}} is filled in page.tsx.
// All existing IDs and data-l attributes are preserved for boot.tsx compatibility.
export const BODY_MARKUP: string = `<canvas id="bg3d" aria-hidden="true"></canvas><div id="veil"></div>

<header><div class="wrap nav">
  <div class="brand">SHIRANGAKE<span class="brand-sub">Untranslatable Dialects</span></div>
  <nav aria-label="Primary">
    <a href="#map">地図<small>Map</small></a><a href="#dialect">方言<small>Dialects</small></a><a href="#regions">地域<small>Regions</small></a><a href="#faq">FAQ</a>
    <span class="lang" role="group" aria-label="Language"><button type="button" data-l="en">EN</button><button type="button" data-l="zh">中文</button><button type="button" data-l="vi">VI</button><button type="button" data-l="id">ID</button></span>
  </nav>
</div></header>

<main>
  <section class="hero"><div class="wrap">
    <p class="eyebrow"><span class="rule"></span>SHIRANGAKE · JAPANESE DIALECTS</p>
    <h1 lang="en">Japanese Dialects: Discover the Real <em>Language</em> of Japan</h1>
    <p class="hero-tagline" lang="ja">教科書には載らない、本当の日本語を集める。</p>
    <p class="lead" lang="en">Explore Japanese dialects, local slang, and unique expressions from nine regions of Japan. Discover the words locals actually use in everyday life.</p>
  </div></section>

  <section id="map"><div class="wrap">
    <div class="section-head">
      <h2 lang="en">Pick a dialect from the map</h2>
      <p lang="en">Tap a region to explore its local slang and expressions.</p>
    </div>
    <div class="map-area">
      <svg class="map-svg" viewBox="0 0 360 425" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Interactive map of Japan's nine dialect regions">
        <g id="mapPaths"></g>
      </svg>
      <div class="region-panel">
        <span class="tag" id="regionTag">HOKKAIDO</span>
        <h3 id="regionName">The Frontier</h3>
        <p class="note" id="regionNote"></p>
        <div class="chip-row" id="dialectChips"></div>
      </div>
    </div>
  </div></section>

  <section id="dialect"><div class="wrap">
    <div class="head-row">
      <div>
        <p class="eyebrow"><span class="rule"></span><span id="dCtx">HOKKAIDO · hokkaido-ben</span></p>
        <h2 class="word" id="dWord">NAMARA</h2>
      </div>
      <div class="dialect-side">
        <p class="jp" id="dJp" lang="ja">なまら</p>
        <p class="en" id="dEn" lang="en"></p>
      </div>
    </div>
    <div class="cols">
      <div>
        <div class="col-title"><span>教科書の言い方 · TEXT BOOK</span><span>REAL · 実際の言い方</span></div>
        <div id="dPhrases"></div>
      </div>
      <div>
        <div class="col-title"><span>方言の語彙</span><span></span></div>
        <div class="lex-grid" id="dLexicon"></div>
      </div>
    </div>
    <div class="lex-expand">
      <div class="lex-expand-head">
        <p>ここに載せているのは代表的な語だけです。実際に暮らす中で使われる言葉は、もっとたくさんあります。</p>
        <button type="button" class="lex-toggle" id="lexToggle"><span id="lexToggleLabel">この方言の単語をもっと見る / More words</span><span class="n" id="lexCount"></span></button>
      </div>
      <div class="lex-full" id="lexFull"></div>
    </div>
    <div class="phrase-sets">
      <div>
        <div class="col-title"><span class="phrase-set-head"><span class="emoji" aria-hidden="true">🧑‍🤝‍🧑</span>友達と使える方言フレーズ</span><span></span></div>
        <div id="dFriendPhrases"></div>
      </div>
      <div>
        <div class="col-title"><span class="phrase-set-head"><span class="emoji" aria-hidden="true">💼</span>職場で使える方言フレーズ</span><span></span></div>
        <div id="dWorkPhrases"></div>
      </div>
    </div>
  </div></section>

  <section id="regions"><div class="wrap">
    <div class="section-head">
      <div>
        <p class="eyebrow"><span class="rule"></span>NINE REGIONS</p>
        <h2 lang="en">Wander the nine regions <em class="accent-em">of Japan</em></h2>
      </div>
    </div>
    <div class="carousel" id="carousel">
      <button type="button" class="car-arrow left" id="carPrev" aria-label="前へ">‹</button>
      <div class="car-viewport">
        <div class="car-track" id="carTrack"></div>
      </div>
      <button type="button" class="car-arrow right" id="carNext" aria-label="次へ">›</button>
    </div>
    <div class="car-dots" id="carDots"></div>
    <div class="region-drawer" id="regionDrawer"></div>
  </div></section>

  <section id="regions-overview" class="regions-overview"><div class="wrap">
    <div class="section-head">
      <div>
        <p class="eyebrow" data-sg="ovEyebrow">REGIONAL GUIDE</p>
        <h2><span data-sg="ovTitle">Nine Regions of Japanese Dialects</span><span class="sub-en" data-sg="ovSub" lang="ja">9地域の方言インデックス</span></h2>
      </div>
      <p><span data-sg="ovIntro">Every region has its own rhythm, slang, and everyday expressions. Browse the overview below or jump up to the interactive map.</span><a href="#map" class="ov-jump" data-sg="ovJump">Explore interactive map ↑</a></p>
    </div>
    <div class="overview-grid">
      <article class="overview-card" data-sg-region="01">
        <span class="ov-num">01</span>
        <h3 data-sg-title>Hokkaido Dialect</h3>
        <p class="ov-words" lang="ja">なまら · めんこい · したっけ</p>
        <p class="ov-desc" data-sg-desc>Known for punchy everyday words like <em>namara</em> (very), <em>menkoi</em> (cute), and <em>shitakke</em> (see you / well then).</p>
      </article>
      <article class="overview-card" data-sg-region="02">
        <span class="ov-num">02</span>
        <h3 data-sg-title>Tohoku Dialect</h3>
        <p class="ov-words" lang="ja">んだ · けっぱる · めんこい</p>
        <p class="ov-desc" data-sg-desc>Warm, soft-sounding northern speech featuring expressions like <em>nda</em> (yes / right) and <em>kepparu</em> (do your best).</p>
      </article>
      <article class="overview-card" data-sg-region="03">
        <span class="ov-num">03</span>
        <h3 data-sg-title>Kanto Dialect</h3>
        <p class="ov-words" lang="ja">じゃん · だべ · べらぼう</p>
        <p class="ov-desc" data-sg-desc>Includes Tokyo casual speech and neighboring varieties with endings like <em>jan</em> (isn't it?) and <em>dabe</em> (probably).</p>
      </article>
      <article class="overview-card" data-sg-region="04">
        <span class="ov-num">04</span>
        <h3 data-sg-title>Chubu Dialect</h3>
        <p class="ov-words" lang="ja">でら · だがや · ずら</p>
        <p class="ov-desc" data-sg-desc>Covers Nagoya, Shizuoka, and mountain areas, marked by lively intensifiers like <em>dera</em> (super) and endings like <em>zura</em>.</p>
      </article>
      <article class="overview-card" data-sg-region="05">
        <span class="ov-num">05</span>
        <h3 data-sg-title>Kansai Dialect</h3>
        <p class="ov-words" lang="ja">なんでやねん · おおきに · めっちゃ</p>
        <p class="ov-desc" data-sg-desc>Spoken across Osaka, Kyoto, and Kobe—famous for <em>nandeyanen</em>, <em>ōkini</em> (thank you), and <em>meccha</em> (very).</p>
      </article>
      <article class="overview-card" data-sg-region="06">
        <span class="ov-num">06</span>
        <h3 data-sg-title>Chugoku Dialect</h3>
        <p class="ov-words" lang="ja">ぶち · じゃけぇ · ぼっけぇ</p>
        <p class="ov-desc" data-sg-desc>Western Honshu speech including Hiroshima and Okayama, known for <em>buchi</em> (very), <em>jakee</em> (because), and <em>bokkee</em>.</p>
      </article>
      <article class="overview-card" data-sg-region="07">
        <span class="ov-num">07</span>
        <h3 data-sg-title>Shikoku Dialect</h3>
        <p class="ov-words" lang="ja">こじゃんと · ほなけん · ぜよ</p>
        <p class="ov-desc" data-sg-desc>Island varieties rich in local flair, from Kochi's <em>kojanto</em> (very) and <em>zeyo</em> to Awa and Sanuki's <em>honaken</em> (so).</p>
      </article>
      <article class="overview-card" data-sg-region="08">
        <span class="ov-num">08</span>
        <h3 data-sg-title>Kyushu Dialect</h3>
        <p class="ov-words" lang="ja">ばい · たい · よか</p>
        <p class="ov-desc" data-sg-desc>Expressive southern dialects such as Hakata-ben, recognized by endings like <em>bai</em> and <em>tai</em>, and <em>yoka</em> (good).</p>
      </article>
      <article class="overview-card" data-sg-region="09">
        <span class="ov-num">09</span>
        <h3 data-sg-title>Okinawa Dialect (Ryukyuan)</h3>
        <p class="ov-words" lang="ja">めんそーれ · はいさい · なんくるないさ</p>
        <p class="ov-desc" data-sg-desc>Distinct heritage expressions from the Ryukyu islands, including <em>mensōre</em> (welcome) and <em>haisai</em> (hello).</p>
      </article>
    </div>
  </div></section>

  <section id="faq" class="faq-section"><div class="wrap">
    <div class="section-head">
      <div>
        <p class="eyebrow" data-sg="faqEyebrow">FAQ</p>
        <h2><span data-sg="faqTitle">Frequently Asked Questions</span><span class="sub-en" data-sg="faqSub" lang="ja">よくある質問</span></h2>
      </div>
    </div>
    <div class="faq-list">
      <details class="faq-item" data-sg-faq="0">
        <summary data-sg-q>What are Japanese dialects?</summary>
        <p data-sg-a>Japanese dialects (方言, hōgen) are regional varieties of Japanese spoken across the country. They differ from standard Tokyo Japanese in vocabulary, pronunciation, pitch accent, and grammar endings—often reflecting centuries of local history and culture.</p>
      </details>
      <details class="faq-item" data-sg-faq="1">
        <summary data-sg-q>How many dialects are there in Japan?</summary>
        <p data-sg-a>Japan does not have one fixed official count because dialects blend gradually from town to town. Linguists commonly group them into major regional families—such as Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu, and the Ryukyuan languages of Okinawa—covering dozens of distinct local speech areas.</p>
      </details>
      <details class="faq-item" data-sg-faq="2">
        <summary data-sg-q>What is the difference between Tokyo Japanese and regional dialects?</summary>
        <p data-sg-a>Standard Japanese taught in textbooks is based on Tokyo speech. Regional dialects change everyday words (for example, "very" becomes namara in Hokkaido, meccha in Kansai, or buchi in Hiroshima), sentence-ending particles, and intonation—making local conversation sound warmer and distinct.</p>
      </details>
      <details class="faq-item" data-sg-faq="3">
        <summary data-sg-q>Can tourists use Japanese dialects?</summary>
        <p data-sg-a>Yes, locals usually appreciate travelers trying a friendly regional word or greeting like ōkini (thank you in Kansai) or mensōre (welcome in Okinawa). Stick to polite forms in formal settings, and save playful slang for casual chats, izakaya, and shops.</p>
      </details>
      <details class="faq-item" data-sg-faq="4">
        <summary data-sg-q>What does "Namara" mean in Hokkaido dialect?</summary>
        <p data-sg-a>Namara (なまら) means "very," "extremely," or "super" in Hokkaido dialect. Locals say phrases like "Namara umai!" (Extremely delicious!) or "Namara samui!" (It's freezing cold!).</p>
      </details>
      <details class="faq-item" data-sg-faq="5">
        <summary data-sg-q>Is Kansai dialect different from standard Japanese?</summary>
        <p data-sg-a>Yes. Kansai dialect (Kansai-ben)—spoken in Osaka, Kyoto, and Kobe—is the most widely recognized regional variety in Japan. It uses distinct words like meccha (very) and ōkini (thank you), softer or livelier intonation, and different verb endings than standard Tokyo Japanese.</p>
      </details>
    </div>
  </div></section>

  <div class="sg-meta-bar"><div class="wrap sg-meta-wrap">
    <span data-sg="metaBrand">SHIRANGAKE — Untranslatable Dialects</span>
    <span data-sg="metaCount">{{COUNT}} dialects · 9 regions</span>
  </div></div>
</main>`;
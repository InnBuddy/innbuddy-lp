import rawData from "./konmaike-prefectures.json";
import extraEditorialData from "./konmaike-editorial-extra.json";

export type KonmaikeRegion =
  | "Hokkaido/Tohoku"
  | "Kanto"
  | "Chubu/Hokuriku"
  | "Kansai"
  | "Chugoku"
  | "Shikoku"
  | "Kyushu/Okinawa";

export interface RawEvent {
  title: string;
  month: string;
  season: "spring" | "summer" | "autumn" | "winter" | string;
  desc: string;
}

export interface RawPrefecture {
  id: string;
  name: string;
  ja: string;
  region: KonmaikeRegion;
  catchphrase: string;
  cities: string[];
  spots: string[];
  foods: string[];
  foodCat: string;
  cafes: string[];
  culture: string;
  event: RawEvent;
  hiddenGem: string;
  scenic: string;
}

export interface PrefectureEditorial {
  /** 十分な独自本文（概要・アクセス・見頃など）を書き終えたら true にする */
  readyForIndex: boolean;
  overview: string;
  bestSeason?: string;
  accessSummary?: string;
  spotNotes?: Record<string, string>;
  foodNotes?: Record<string, string>;
  travelTips?: string[];
  lastVerified?: string;
}

export interface PrefectureGuide extends RawPrefecture {
  slug: string;
  regionColor: string;
  editorial?: PrefectureEditorial;
}

interface RawKonmaikeData {
  REGION_COLORS: Record<KonmaikeRegion, string>;
  PREFECTURES: RawPrefecture[];
}

const raw = rawData as unknown as RawKonmaikeData;

export const REGION_ORDER: KonmaikeRegion[] = [
  "Hokkaido/Tohoku",
  "Kanto",
  "Chubu/Hokuriku",
  "Kansai",
  "Chugoku",
  "Shikoku",
  "Kyushu/Okinawa",
];

export const REGION_DISPLAY_NAMES: Record<KonmaikeRegion, string> = {
  "Hokkaido/Tohoku": "Hokkaido & Tohoku",
  Kanto: "Kanto",
  "Chubu/Hokuriku": "Chubu & Hokuriku",
  Kansai: "Kansai",
  Chugoku: "Chugoku",
  Shikoku: "Shikoku",
  "Kyushu/Okinawa": "Kyushu & Okinawa",
};

export const FOOD_CATEGORY_LABELS: Record<string, string> = {
  noodles: "Ramen & Noodles",
  seafood: "Seafood & Sushi",
  meat: "Wagyu, Pork & Grill",
  street: "Street Food & Savory",
  sweets: "Sweets, Tea & Drinks",
};

export const SEASON_LABELS: Record<string, string> = {
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn",
  winter: "Winter",
};

export function toPrefectureSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * 独自解説を追記するマップ（キーは slug 例: "hokkaido", "kyoto"）。
 * ここに overview（目安120文字以上）を書き readyForIndex: true にした県から、
 * 自動的に index: true かつ sitemap.xml 掲載対象になります。
 */
export const PREFECTURE_EDITORIAL: Partial<Record<string, PrefectureEditorial>> = {
  hokkaido: {
    readyForIndex: true,
    overview:
      "Japan's northernmost island feels markedly different from Honshu, shaped by wide-open volcanic landscapes, crisp four-season weather, and abundant sea-to-table produce. Sapporo serves as the urban gateway for ramen alleys, craft coffee, and winter festivals, while historic port towns like Otaru and Hakodate lie within easy reach by rail. Further afield, Furano, Biei, and the Shiretoko Peninsula showcase flower fields, deep forests, and coastal wildlife. Because distances are vast, grouping destinations by sub-region rather than trying to loop the entire island in a few days makes for a far better trip.",
    bestSeason:
      "Dec–Feb for powder snow, drift ice along the Okhotsk coast, and winter illuminations; Jun–Aug for mild weather, lavender blooms, and hiking; late Sep–Oct for early autumn foliage.",
    accessSummary:
      "New Chitose Airport (CTS) is the main international and domestic gateway, linked by frequent rapid trains to central Sapporo. The Hokkaido Shinkansen reaches Shin-Hakodate-Hokuto in the south.",
    spotNotes: {
      "Otaru Canal & Glassworks":
        "Stroll the stone warehouses along the canal around twilight when gas lamps reflect off the water. Nearby Sakaimachi Street is lined with glassblowing studios, music box shops, and sweet boutiques, making it an easy day trip from Sapporo.",
      "Mount Hakodate Night Panorama":
        "Take the ropeway up before sunset so you can watch daylight fade into the symmetrical lights of Hakodate's narrow isthmus framed by two bays. Bring warm layers even outside winter, as summit winds are brisk.",
      "Shiretoko Peninsula (UNESCO)":
        "One of Japan's wildest national parks, home to dramatic sea cliffs, forested lakes, and brown bears. Boardwalk sections at the Shiretoko Five Lakes allow gentle walks, while guided hikes or sightseeing boats offer broader views in warmer months.",
      "Biei Blue Pond & Flower Hills":
        "Mineral-rich water gives Shirogane Blue Pond its striking color, which shifts with weather and sunlight; early morning usually brings calmer reflections. Pair it with Biei's patchwork hills and Furano's summer farm gardens.",
    },
    foodNotes: {
      "Miso Ramen":
        "Rich broth seasoned with savory miso, typically served with chewy curly noodles, corn, butter, and stir-fried bean sprouts—built to warm up cold northern evenings.",
      "Soup Curry":
        "A Sapporo specialty featuring a light, aromatic spiced broth poured over large cuts of roasted vegetables and tender bone-in chicken. Diners usually pick their spice level and rice portion.",
      "Fresh Uni & Ikura Kaisendon":
        "Morning market rice bowls topped with sweet sea urchin, briny salmon roe, crab, or scallops. Arriving before midday generally offers the liveliest atmosphere and widest choice.",
      "Genghis Khan Lamb Grill":
        "Thinly sliced mutton or lamb grilled with onions and cabbage on a dome-shaped iron skillet so juices flavor the vegetables below, commonly paired with a tangy soy-based dipping sauce.",
    },
    travelTips: [
      "Plan by sub-region—Sapporo/Otaru, Hakodate, Furano/Biei, and Eastern Hokkaido are each far better explored separately than rushed into one loop.",
      "A rental car helps significantly outside major rail corridors, especially in Furano, Biei, and Shiretoko; carry an accepted international driving permit if required for your license.",
      "In winter, wear waterproof boots with strong grip or detachable ice cleats, and leave extra transit buffer during heavy snowfall.",
    ],
    lastVerified: "Dec 2026",
  },

  tokyo: {
    readyForIndex: true,
    overview:
      "Tokyo blends Edo-period shitamachi alleys, tranquil wooded shrine precincts, bold modern architecture, and one of the world's densest neighborhood dining scenes. Rather than operating as a single center, it functions as a network of distinct wards—historic Asakusa and Yanaka in the east, neon-lit Shinjuku and Shibuya in the west, and polished Ginza and Marunouchi near Tokyo Station. The reliable rail and subway network lets travelers move smoothly from a morning temple walk to specialty coffee roasters, museums, and late-night ramen counters.",
    bestSeason:
      "Late Mar–Apr for cherry blossoms in parks and along canals; Oct–Nov for mild skies and golden ginkgo avenues. Summer is hot and humid, so favor indoor museums and evening strolls during peak heat.",
    accessSummary:
      "Haneda Airport (HND) sits close to central Tokyo with direct rail and monorail links; Narita Airport (NRT) connects via express trains such as the Narita Express and Skyliner. Tokyo Station and Shinagawa anchor Shinkansen travel.",
    spotNotes: {
      "Senso-ji Temple & Kaminarimon":
        "Enter through the Thunder Gate and walk down Nakamise-dori toward Tokyo's oldest temple. Visiting early in the morning or after dusk provides a quieter atmosphere and warm lantern light.",
      "Meiji Jingu Forest Shrine":
        "Steps from Harajuku Station, wide gravel paths wind beneath a dense evergreen forest to the main shrine courtyard. Follow standard Shinto etiquette—bow lightly at the torii gate and walk along the sides of the path.",
      "Shinjuku Gyoen & Shibuya Sky":
        "Pair a relaxed stroll through Shinjuku Gyoen's Japanese, French, and English gardens with sweeping city views from Shibuya Sky. Sunset slots at popular observation decks often sell out well ahead, so reserve timed entry in advance.",
    },
    foodNotes: {
      "Edomae Nigiri Sushi":
        "Born in old Edo using vinegared rice and seasonal fish that may be cured, marinated, or lightly brushed with soy sauce before serving. Counter omakase venues reward reservations, while casual standing bars suit quick lunches.",
      "Monjayaki (Tsukishima)":
        "A savory, batter-based Tokyo comfort dish mixed with cabbage, seafood, or mentaiko and cooked on a hot table griddle, eaten with small metal spatulas. Tsukishima's Monja Street gathers dozens of specialist shops.",
      "Tokyo Shoyu Ramen & Tempura":
        "Classic Tokyo ramen pairs clear chicken-and-dashi broth with fragrant soy sauce and wavy noodles, while traditional Edomae tempura fries seasonal seafood and vegetables lightly in sesame-blended oil.",
    },
    travelTips: [
      "Group sights by side of the city (East: Asakusa/Ueno/Yanaka; West: Shinjuku/Harajuku/Shibuya; Central: Ginza/Tsukishima) to cut down on long cross-town transfers.",
      "Use an IC transit card (Suica or PASMO, or supported mobile wallets) for quick rail, subway, and convenience-store taps, and follow exit numbers closely inside major hubs like Shinjuku.",
      "Riding outside weekday morning and evening rush hours makes major commuter lines noticeably calmer.",
    ],
    lastVerified: "Dec 2026",
  },

  kyoto: {
    readyForIndex: true,
    overview:
      "Serving as Japan's imperial capital for over a millennium, Kyoto preserves an unmatched concentration of wooden temples, rock gardens, tea houses, and living craft guilds in a mountain-ringed basin. Headline districts like Higashiyama, Arashiyama, and Fushimi draw heavy crowds, yet stepping a couple of blocks off the main corridors quickly reveals quiet neighborhood shrines, machiya townhouses, and artisan workshops. Starting early in the morning and balancing famous temples with smaller gardens or a trip to Uji makes Kyoto far more rewarding.",
    bestSeason:
      "Late Mar–early Apr for cherry blossoms and mid-Nov–early Dec for vivid autumn maples—both call for booking lodging well ahead. Jan–Feb offers calmer streets and crisp temple walks; summer is famously humid.",
    accessSummary:
      "Arrive on the Tokaido Shinkansen at Kyoto Station (linked smoothly to Tokyo and Shin-Osaka). From Kansai International Airport (KIX), the Haruka Limited Express runs directly to Kyoto Station.",
    spotNotes: {
      "Fushimi Inari Thousand Torii":
        "Thousands of vermilion torii gates wind up wooded Mount Inari. Going early in the morning or late afternoon avoids peak congestion, and climbing past the Yotsutsuji viewpoint thins crowds while opening views over southern Kyoto.",
      "Kiyomizu-dera & Higashiyama":
        "Combine the hillside temple's famed wooden stage with the preserved lanes of Sannenzaka and Ninenzaka. Reaching the area near opening hour lets you appreciate the sloped wooden streetscape before midday crowds arrive.",
      "Arashiyama Bamboo Grove & Tenryu-ji":
        "Walk the towering bamboo path soon after sunrise, then explore UNESCO-listed Tenryu-ji's landscape garden and the riverfront around Togetsukyo Bridge. Continuing north toward Saga Toriimoto leads to quieter historic streets.",
    },
    foodNotes: {
      "Uji Matcha & Kaiseki Cuisine":
        "Uji, a short train ride south of Kyoto Station, is renowned for stone-ground matcha, sencha, and traditional tea sweets. For a special dinner, kaiseki highlights seasonal Kyoto produce in carefully paced multi-course meals.",
      "Yudofu Boiled Tofu":
        "Soft tofu gently warmed in kombu kelp dashi and typically served with scallions, ginger, and a soy-based dipping sauce—a calm, comforting staple around Zen temple districts such as Nanzen-ji and Arashiyama.",
      "Kyoto Obanzai & Nishiki Street Bites":
        "Obanzai focuses on homestyle seasonal vegetable dishes seasoned lightly with dashi and soy. While browsing Nishiki Market, finish any snacks stationary near the shopfront rather than walking while eating.",
    },
    travelTips: [
      "Favor rail and subway lines (JR, Hankyu, Keihan, Kintetsu, and Kyoto Subway) where possible, since city buses often slow down in traffic around flagship sightseeing districts.",
      "Follow posted photography restrictions in Gion and private alleys, and never block or chase geiko or maiko walking between appointments.",
      "Visit major open-air sites early in the morning, saving smaller temples, museums, and tea rooms for the busy midday window.",
    ],
    lastVerified: "Dec 2026",
  },

  osaka: {
    readyForIndex: true,
    overview:
      "Energetic, candid, and rooted in merchant heritage, Osaka has long been called the 'Nation's Kitchen' for its deep culture of kuidaore—eating well until you drop. Dotonbori's canal lights and Shinsekai's retro towers showcase the city's lively night energy, while Osaka Castle Park and ancient Sumiyoshi Taisha anchor its history. It also makes an ideal Kansai base, pairing fast commuter rail links to Kyoto, Nara, Kobe, and Himeji with a warmer, more relaxed atmosphere after dark.",
    bestSeason:
      "Mar–Apr for cherry blossoms inside Osaka Castle Park and Oct–Nov for comfortable walking weather. July brings the vibrant Tenjin Matsuri alongside peak summer heat and humidity.",
    accessSummary:
      "Shin-Osaka Station links directly to the Tokaido and Sanyo Shinkansen lines. Kansai International Airport (KIX) connects international flights directly to Namba and Tennoji, while Itami Airport (ITM) handles domestic routes.",
    spotNotes: {
      "Osaka Castle Park":
        "Framed by wide moats, massive stone walls, and leafy grounds, the reconstructed keep holds historical exhibits and an upper observation deck. Late afternoon light is particularly pleasant along the outer moat.",
      "Dotonbori Canal & Hozenji Yokocho":
        "Neon reflections and oversized 3D storefronts anchor Osaka's evening food district. Duck into narrow stone-paved Hozenji Yokocho just south of the canal for mossy shrine lanterns and intimate izakaya.",
      "Shinsekai & Sumiyoshi Taisha":
        "Pair the nostalgic alleys and kushikatsu counters around Tsutenkaku Tower with a daytime visit to Sumiyoshi Taisha—one of Japan's oldest Shinto shrines, known for its arched vermilion bridge and distinct historic architecture.",
    },
    foodNotes: {
      "Takoyaki Octopus Balls":
        "Crispy-edged, molten-centered savory batter balls filled with diced octopus, pickled ginger, and green onion, finished with tangy sauce, mayo, and bonito flakes. Let them cool briefly before biting straight in.",
      "Osaka Okonomiyaki":
        "A hearty cabbage-and-batter savory pancake mixed with pork, squid, or shrimp and cooked on a teppan iron griddle. Counter seats often let you watch the chef brush on sauce and finish with dancing bonito flakes.",
      "Kushikatsu Skewers (No Double-Dipping!)":
        "Bite-sized meats, seafood, and vegetables coated in fine panko and fried crisp to order. Check each shop's current sauce setup—communal dipping trays forbid double-dipping, while many shops now supply individual squeeze bottles.",
    },
    travelTips: [
      "Pick your base by pace: Umeda (Kita) shines for regional rail connections and shopping, while Namba (Minami) puts street food alleys and nightlife right outside your door.",
      "Osaka's subway and loop rail lines reach almost every major district efficiently; keep small yen bills and coins handy for retro arcades and market stalls.",
      "While riders locally often stand on the right on Osaka escalators, official safety guidance encourages standing still on both sides rather than walking.",
    ],
    lastVerified: "Dec 2026",
  },

  okinawa: {
    readyForIndex: true,
    overview:
      "Stretching southwest into subtropical seas, Okinawa carries a distinct identity shaped by the former Ryukyu Kingdom, coral-reef geography, and a slower rhythm than mainland Japan. The main island combines Naha's markets, pottery lanes, and Shurijo heritage with northern forests and coastal drives around Motobu. Beyond it, the Yaeyama and Miyako islands—including Ishigaki, Taketomi, and Miyakojima—deliver translucent lagoons, coral-walled villages, and expansive night skies. Because transit is limited beyond Naha, planning around rental cars or inter-island flights pays off.",
    bestSeason:
      "Mar–Apr and Oct–Nov bring warm sunshine, lower humidity, and calmer crowds. Jul–Sep is peak beach season but overlaps typhoon season; Jan–Feb is mild and popular for early cherry blossoms and whale watching.",
    accessSummary:
      "Naha Airport (OKA) connects to major Japanese cities and nearby Asian hubs, linked to central Naha by the Yui Rail monorail. Frequent domestic flights serve Ishigaki (ISG) and Miyakojima (MMY).",
    spotNotes: {
      "Shurijo Castle Park & Tsuboya Pottery":
        "Shurijo reflects the architectural legacy of the Ryukyu Kingdom overlooking Naha; check the official park website for the latest reconstruction progress and open viewing areas before you go. Pair it with nearby Tsuboya Yachimun Street for classic island pottery studios.",
      "Churaumi Aquarium & Emerald Coast":
        "Set inside Ocean Expo Park in northern Okinawa, the aquarium's vast Kuroshio Sea tank showcases whale sharks, manta rays, and reef life. Nearby coastal walks, Emerald Beach, and Bise's tree-lined lane round out a northern day trip.",
      "Kabira Bay (Ishigaki) & Yonaha Maehama":
        "On Ishigaki Island, Kabira Bay's vivid blues are explored from glass-bottom boats (swimming is restricted to protect the bay). On Miyakojima, Yonaha Maehama runs along powdery white sand facing clear, shallow water.",
    },
    foodNotes: {
      "Okinawa Soba & Rafute Pork Belly":
        "Unlike buckwheat soba, Okinawa soba uses firm wheat noodles in a clear pork-and-bonito broth, frequently topped with soy-and-awamori-braised rafute pork belly, fish cake, and pickled ginger.",
      "Goya Champuru":
        "A staple island stir-fry balancing mildly bitter goya melon with firm local tofu, egg, and pork—widely found at casual shokudo diners and evening izakaya.",
      "Sata Andagi Donuts & Blue Seal":
        "Crisp-outside Okinawan fried dough balls (often lightly flavored with brown sugar) make popular market snacks, while local favorite Blue Seal offers island flavors like beni-imo purple sweet potato and salt chinsuko.",
    },
    travelTips: [
      "Outside Naha's Yui Rail corridor, renting a car is the most practical way to reach northern beaches, cafes, and outer-island viewpoints.",
      "Choose reef-safe sun protection, follow swimming restrictions at bays such as Kabira, and keep flexible indoor backup plans during typhoon season (roughly summer to early autumn).",
      "On small islands like Taketomi, move slowly on foot or bicycle and respect private residential yards behind coral stone walls.",
    ],
    lastVerified: "Dec 2026",
  },
};

export const REGION_COLORS = raw.REGION_COLORS;

export const PREFECTURES: PrefectureGuide[] = raw.PREFECTURES.map((p) => {
  const slug = toPrefectureSlug(p.name);
  return {
    ...p,
    slug,
    regionColor: raw.REGION_COLORS[p.region] || "#1B3B5A",
    editorial: PREFECTURE_EDITORIAL[slug] ?? (extraEditorialData as Partial<Record<string, PrefectureEditorial>>)[slug],
  };
});

export const PREFECTURE_BY_SLUG = new Map(
  PREFECTURES.map((p) => [p.slug, p])
);

export const PREFECTURES_BY_REGION: {
  region: KonmaikeRegion;
  label: string;
  items: PrefectureGuide[];
}[] = REGION_ORDER.map((region) => ({
  region,
  label: REGION_DISPLAY_NAMES[region],
  items: PREFECTURES.filter((p) => p.region === region),
}));

export const KONMAIKE_STATS = {
  prefectures: PREFECTURES.length,
  regions: REGION_ORDER.length,
  spots: PREFECTURES.reduce((s, p) => s + p.spots.length, 0),
  foods: PREFECTURES.reduce((s, p) => s + p.foods.length, 0),
  cafes: PREFECTURES.reduce((s, p) => s + p.cafes.length, 0),
  events: PREFECTURES.filter((p) => Boolean(p.event)).length,
};

export function getRelatedPrefectures(pref: PrefectureGuide): PrefectureGuide[] {
  return PREFECTURES.filter(
    (p) => p.region === pref.region && p.id !== pref.id
  );
}

export function isPrefectureReadyForIndex(pref: PrefectureGuide): boolean {
  return Boolean(
    pref.editorial?.readyForIndex &&
      pref.editorial.overview &&
      pref.editorial.overview.trim().length >= 120
  );
}

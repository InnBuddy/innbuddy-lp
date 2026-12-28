import type { Metadata } from "next";
import dialectsAll from "./dialects.json";
import activeIds from "./active-dialects.json";
import { PREFECTURES, type PrefectureGuide } from "./konmaike-prefectures";
import { getShirangakeTarget } from "./shirangake-links";

export type ShirangakeRegionSlug =
  | "hokkaido"
  | "tohoku"
  | "kanto"
  | "chubu"
  | "kansai"
  | "chugoku"
  | "shikoku"
  | "kyushu"
  | "okinawa";

export interface DialectEntry {
  id: string;
  region: string;
  vibe: string;
  heroWord: {
    word: string;
    japanese: string;
    english: string;
  };
  phrases: {
    textbook: string;
    reality: string;
  }[];
  lexicon: {
    word: string;
    meaning: string;
  }[];
  city: string;
  lat: number;
  lng: number;
  color: string;
  additionalLexicon?: {
    word: string;
    meaning: string;
  }[];
  friendPhrases?: {
    phrase: string;
    meaning: string;
  }[];
  workPhrases?: {
    phrase: string;
    meaning: string;
  }[];
}

export interface ShirangakeRegionDef {
  slug: ShirangakeRegionSlug;
  regionKey: string;
  label: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  coverageNote?: string;
}

const SITE_URL = "https://innbuddy-japan.com";

export const SHIRANGAKE_REGIONS: ShirangakeRegionDef[] = [
  {
    slug: "hokkaido",
    regionKey: "HOKKAIDO",
    label: "Hokkaido",
    h1: "Hokkaido Dialect (Hokkaido-ben): Everyday Words & Slang",
    title: "Hokkaido Dialect Guide: Namara & Local Slang | SHIRANGAKE",
    description:
      "Learn Hokkaido-ben words and everyday phrases locals actually say in Sapporo and beyond—including namara, azumashii, and textbook-vs-reality examples.",
    intro:
      "Shaped by pioneers from across Japan, Hokkaido dialect blends northern expressions with crisp, approachable phrasing. Words like namara (extremely) and azumashii (cozy) pop up naturally in everyday chats across Sapporo and regional towns.",
  },
  {
    slug: "tohoku",
    regionKey: "TOHOKU",
    label: "Tohoku",
    h1: "Tohoku Dialects: Tsugaru, Sendai, Akita & Yamagata Speech",
    title: "Tohoku Dialects Guide: Local Slang & Phrases | SHIRANGAKE",
    description:
      "Explore four distinct Tohoku dialects—Tsugaru-ben, Sendai-ben, Akita-ben, and Yamagata-ben—with hero words, textbook-vs-reality phrases, and vocabulary.",
    intro:
      "Tohoku encompasses some of Japan's most expressive and varied regional speech, from compact Tsugaru expressions in Hirosaki to warm conversational endings in Sendai, Akita, and Yamagata.",
  },
  {
    slug: "kanto",
    regionKey: "KANTO",
    label: "Kanto",
    h1: "Kanto Dialects: Tochigi-ben & Local Expressions Beyond Tokyo",
    title: "Kanto Dialect Guide: Tochigi-ben & Local Words | SHIRANGAKE",
    description:
      "Discover regional Kanto speech beyond textbook Tokyo Japanese, starting with Tochigi-ben expressions like daiji and everyday phrases from Utsunomiya.",
    intro:
      "While modern standard Japanese draws heavily from Tokyo speech, neighboring Kanto prefectures keep warm, unmistakable local accents and vocabulary alive in daily life.",
    coverageNote:
      "Currently features Tochigi-ben (Utsunomiya). More Kanto dialects may be added in future updates.",
  },
  {
    slug: "chubu",
    regionKey: "CHUBU",
    label: "Chubu",
    h1: "Chubu Dialects: Nagoya-ben & Toyama-ben Local Guide",
    title: "Chubu Dialects Guide: Nagoya & Toyama Slang | SHIRANGAKE",
    description:
      "Learn signature Chubu expressions from Nagoya (dera) and Toyama (kitokito), including real-world local phrases and core vocabulary beyond textbooks.",
    intro:
      "Bridging eastern and western Japan, Chubu mixes bold merchant phrasing in Nagoya with vivid coastal vocabulary along Toyama Bay—a crossroads where distinct local words thrive.",
  },
  {
    slug: "kansai",
    regionKey: "KANSAI",
    label: "Kansai",
    h1: "Kansai Dialects: Osaka-ben, Kyoto-ben & Kobe-ben Guide",
    title: "Kansai Dialect Guide: Osaka, Kyoto & Kobe | SHIRANGAKE",
    description:
      "Compare Osaka-ben, Kyoto-ben, and Kobe-ben—from playful retorts like nande ya nen to refined greetings like oideyasu—with everyday phrase comparisons.",
    intro:
      "Kansai-ben is Japan's best-known regional speech family, yet Osaka, Kyoto, and Kobe each carry their own rhythm: punchy comedic timing in Osaka, soft layered politeness in Kyoto, and breezy harbor phrasing in Kobe.",
  },
  {
    slug: "chugoku",
    regionKey: "CHUGOKU",
    label: "Chugoku",
    h1: "Chugoku Dialects: Hiroshima-ben & Okayama-ben Guide",
    title: "Chugoku Dialects Guide: Hiroshima & Okayama | SHIRANGAKE",
    description:
      "Explore bold Chugoku dialect expressions from Hiroshima (jaken) and Okayama (deree), with practical textbook-vs-reality phrases and local vocabulary.",
    intro:
      "Spoken across western Honshu along the Seto Inland Sea and Sea of Japan, Chugoku dialects pair blunt, warm energy with memorable sentence endings like jaken and playful intensifiers.",
  },
  {
    slug: "shikoku",
    regionKey: "SHIKOKU",
    label: "Shikoku",
    h1: "Shikoku Dialects: Tosa-ben (Kochi) & Iyo-ben (Matsuyama)",
    title: "Shikoku Dialects Guide: Tosa & Iyo Speech | SHIRANGAKE",
    description:
      "Discover Shikoku's literary and spirited speech—from Kochi's bold Tosa-ben (zeyo) to Matsuyama's classic Iyo-ben (zonamoshi)—with real local phrases.",
    intro:
      "Separated across mountains and coastlines on Japan's fourth main island, Shikoku preserves storied regional voices—from Kochi's unmistakable zeyo declarations to the gentle cadence made famous in Matsuyama literature.",
  },
  {
    slug: "kyushu",
    regionKey: "KYUSHU",
    label: "Kyushu",
    h1: "Kyushu Dialects: Hakata, Nagasaki, Kumamoto & Satsuma",
    title: "Kyushu Dialects Guide: Four Local Voices | SHIRANGAKE",
    description:
      "Explore four vibrant Kyushu dialects—Hakata-ben, Nagasaki-ben, Kumamoto-ben, and Satsuma-ben—with hero expressions, phrase comparisons, and word lists.",
    intro:
      "Kyushu boasts remarkable linguistic variety across a single island, moving from lively Hakata charm in Fukuoka and maritime rhythms in Nagasaki to bold Kumamoto phrasing and historic Satsuma speech in Kagoshima.",
  },
  {
    slug: "okinawa",
    regionKey: "OKINAWA",
    label: "Okinawa",
    h1: "Okinawa Expressions (Ryukyuan & Uchinaa Yamatoguchi)",
    title: "Okinawa Dialect & Ryukyuan Words Guide | SHIRANGAKE",
    description:
      "Discover iconic Okinawa greetings and everyday island words like mensore, with textbook-vs-reality examples and links to Okinawa travel guides.",
    intro:
      "Okinawa's traditional Ryukyuan languages form a distinct sister branch to mainland Japanese, while everyday speech across Naha and the islands often blends standard Japanese with local vocabulary and island cadence known as Uchinaa Yamatoguchi.",
  },
];

const ALL_DIALECTS = dialectsAll as unknown as DialectEntry[];
const ACTIVE_IDS = activeIds as unknown as string[] | null;

const ACTIVE_DIALECTS = ACTIVE_IDS
  ? ALL_DIALECTS.filter((d) => ACTIVE_IDS.includes(d.id))
  : ALL_DIALECTS;

export function getShirangakeRegionBySlug(
  slug: ShirangakeRegionSlug
): ShirangakeRegionDef {
  const found = SHIRANGAKE_REGIONS.find((r) => r.slug === slug);
  if (!found) {
    throw new Error(`Unknown SHIRANGAKE region slug: ${slug}`);
  }
  return found;
}

export function getDialectsForRegion(regionKey: string): DialectEntry[] {
  return ACTIVE_DIALECTS.filter((d) => d.region === regionKey);
}

export function getPrefecturesForShirangakeRegion(
  slug: ShirangakeRegionSlug
): PrefectureGuide[] {
  return PREFECTURES.filter((p) => getShirangakeTarget(p).regionSlug === slug);
}

export function getDialectDisplayName(id: string): string {
  return id
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join("-");
}

export function buildShirangakeRegionMetadata(
  slug: ShirangakeRegionSlug
): Metadata {
  const def = getShirangakeRegionBySlug(slug);
  const url = `${SITE_URL}/shirangake/${def.slug}/`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      absolute: def.title,
    },
    description: def.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "SHIRANGAKE | InnBuddy",
      title: def.title,
      description: def.description,
    },
    twitter: {
      card: "summary_large_image",
      title: def.title,
      description: def.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

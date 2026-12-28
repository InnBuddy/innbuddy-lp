import type { PrefectureGuide } from "./konmaike-prefectures";

const SHIRANGAKE_REGION_PAGES_LIVE = true;

export interface ShirangakeTarget {
  regionSlug: string;
  label: string;
  href: string;
}

export function getShirangakeTarget(pref: PrefectureGuide): ShirangakeTarget {
  let regionSlug = "kanto";
  let label = "Kanto Dialect";

  if (pref.id === "JP-01") {
    regionSlug = "hokkaido";
    label = "Hokkaido Dialect";
  } else if (pref.region === "Hokkaido/Tohoku") {
    regionSlug = "tohoku";
    label = "Tohoku Dialect";
  } else if (pref.region === "Kanto") {
    regionSlug = "kanto";
    label = "Kanto Dialect";
  } else if (pref.region === "Chubu/Hokuriku") {
    regionSlug = "chubu";
    label = "Chubu Dialect";
  } else if (pref.region === "Kansai") {
    regionSlug = "kansai";
    label = "Kansai Dialect";
  } else if (pref.region === "Chugoku") {
    regionSlug = "chugoku";
    label = "Chugoku Dialect";
  } else if (pref.region === "Shikoku") {
    regionSlug = "shikoku";
    label = "Shikoku Dialect";
  } else if (pref.id === "JP-47") {
    regionSlug = "okinawa";
    label = "Okinawa Dialect (Ryukyuan)";
  } else {
    regionSlug = "kyushu";
    label = "Kyushu Dialect";
  }

  return {
    regionSlug,
    label,
    href: SHIRANGAKE_REGION_PAGES_LIVE
      ? `/shirangake/${regionSlug}/`
      : "/shirangake/",
  };
}

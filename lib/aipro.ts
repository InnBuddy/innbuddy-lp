import rawArticles from '@/data/aiproarticles.json';

export interface Reference {
  title: string;
  url: string;
  note: string;
}

export interface DialogueItem {
  speaker: string;
  text: string;
}

export interface ScenarioItem {
  label: string;
  text: string;
}

export interface Scenario {
  story: string;
  dialogue?: DialogueItem[];
  items?: ScenarioItem[];
  before: string;
  after: string;
}

export interface QaItem {
  q: string;
  a: string;
}

export interface DeepDive {
  paras: string[];
  flow: string[];
}

export interface ArticleContent {
  when?: string;
  caution?: string;
  takeaways?: string[];
  conclusion?: string;
  why?: string;
  steps?: string[];
  prompt?: string;
  next?: string;
  challenge?: string;
  samplePrompt?: string;
  team?: string;
  decision?: string;
  related?: string[];
  references?: Reference[];
  scenario?: Scenario;
  qa?: QaItem[];
  deepdive?: DeepDive;
}

export interface Article {
  n: number;
  id: string;
  cat: string;
  lv: string;
  title: string;
  desc: string;
  rt: string;
  cls?: string;
  act?: string;
  url?: boolean;
  hits?: [string, string][];
  nh?: number;
  c: ArticleContent;
}

export interface ArticleSummary {
  n: number;
  id: string;
  cat: string;
  lv: string;
  title: string;
  desc: string;
  rt: string;
  conclusion: string;
}

export interface CategoryMeta {
  slug: string;
  code: string;
  catName: string;
  label: string;
  shortLabel: string;
  seoTitle: string;
  description: string;
  cardBg: string;
  cardText: string;
  badgeBg: string;
  badgeText: string;
  accentHex: string;
}

export interface CategorySummary {
  meta: CategoryMeta;
  count: number;
}

const CATEGORY_ORDER = [
  'AI TECHNIQUE',
  'AI WORK',
  'AI KNOWLEDGE',
  'AI TEAM',
  'CASE STUDY',
] as const;

const CATEGORY_CONFIG: Record<
  string,
  Omit<CategoryMeta, 'catName' | 'code'>
> = {
  'AI TECHNIQUE': {
    slug: 'ai-technique',
    label: 'AI活用テクニック',
    shortLabel: 'TECHNIQUE',
    seoTitle: 'AI活用テクニック｜ホテル・旅館のAI活用',
    description:
      '質問の組み立て方・前提条件の伝え方・根拠や誤りの検証など、現場で迷わずAIを使いこなすための実践テクニック。',
    cardBg: 'bg-[#0A0A0C]',
    cardText: 'text-white',
    badgeBg: 'bg-[#D9F99D]',
    badgeText: 'text-[#0F172A]',
    accentHex: '#D9F99D',
  },
  'AI WORK': {
    slug: 'ai-work',
    label: 'AI実務ワーク',
    shortLabel: 'WORK',
    seoTitle: 'AI実務ワーク｜ホテル・旅館のAI活用',
    description:
      '宿泊施設の日常業務・文書作成・企画・運営ワークフローにAIを取り入れるための実践ガイド。',
    cardBg: 'bg-[#0EA5E9]',
    cardText: 'text-white',
    badgeBg: 'bg-white/20',
    badgeText: 'text-white',
    accentHex: '#FFFFFF',
  },
  'AI KNOWLEDGE': {
    slug: 'ai-knowledge',
    label: 'AIの基礎知識',
    shortLabel: 'KNOWLEDGE',
    seoTitle: 'AIの基礎知識｜ホテル・旅館のAI活用',
    description:
      'AIの仕組み・得意不得意・情報管理・安全に使うための前提知識を整理した記事一覧。',
    cardBg: 'bg-[#D9F99D]',
    cardText: 'text-[#0F172A]',
    badgeBg: 'bg-[#0F172A]',
    badgeText: 'text-[#D9F99D]',
    accentHex: '#0F172A',
  },
  'AI TEAM': {
    slug: 'ai-team',
    label: 'AIチーム・分担術',
    shortLabel: 'TEAM',
    seoTitle: 'AIチーム・分担術｜ホテル・旅館のAI活用',
    description:
      '複数AIでの役割分担（作成・点検・比較）や、スタッフ間で共有しながら運用する方法を解説。',
    cardBg: 'bg-[#0F172A]',
    cardText: 'text-white',
    badgeBg: 'bg-[#0EA5E9]/25',
    badgeText: 'text-[#7DD3FC]',
    accentHex: '#0EA5E9',
  },
  'CASE STUDY': {
    slug: 'case-study',
    label: '実践ケーススタディ',
    shortLabel: 'CASE STUDY',
    seoTitle: '実践ケーススタディ｜ホテル・旅館のAI活用',
    description:
      '宿泊現場の具体的な場面・課題ごとの進め方と確認ポイントをたどるケーススタディ集。',
    cardBg: 'bg-[#F1F5F9]',
    cardText: 'text-[#0F172A]',
    badgeBg: 'bg-[#0A0A0C]',
    badgeText: 'text-white',
    accentHex: '#0284C7',
  },
};

const FALLBACK_PALETTE = {
  cardBg: 'bg-[#F1F5F9]',
  cardText: 'text-[#0F172A]',
  badgeBg: 'bg-[#0A0A0C]',
  badgeText: 'text-white',
  accentHex: '#0284C7',
};

const articles = rawArticles as unknown as Article[];

export function toCategorySlug(cat: string): string {
  return cat
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildCategoryMeta(cat: string, index: number): CategoryMeta {
  const code = `CAT ${String(index + 1).padStart(2, '0')}`;
  const preset = CATEGORY_CONFIG[cat];
  if (preset) {
    return {
      catName: cat,
      code,
      ...preset,
    };
  }

  return {
    catName: cat,
    code,
    slug: toCategorySlug(cat) || `category-${index + 1}`,
    label: cat,
    shortLabel: cat.slice(0, 12),
    seoTitle: `${cat}｜ホテル・旅館のAI活用`,
    description: `${cat}に関する記事一覧です。`,
    ...FALLBACK_PALETTE,
  };
}

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticleSummaries(): ArticleSummary[] {
  return articles.map((a) => ({
    n: a.n,
    id: a.id,
    cat: a.cat,
    lv: a.lv,
    title: a.title,
    desc: a.desc,
    rt: a.rt,
    conclusion: a.c.conclusion ?? '',
  }));
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function getRelatedArticles(ids: string[]): Article[] {
  return ids
    .map((id) => articles.find((a) => a.id === id))
    .filter((a): a is Article => a !== undefined);
}

export function getAdjacentArticles(id: string): {
  prev?: Article;
  next?: Article;
} {
  const idx = articles.findIndex((a) => a.id === id);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? articles[idx - 1] : undefined,
    next: idx < articles.length - 1 ? articles[idx + 1] : undefined,
  };
}

export function getUniqueCategoriesFromData(): CategorySummary[] {
  const counts = new Map<string, number>();
  for (const article of articles) {
    counts.set(article.cat, (counts.get(article.cat) ?? 0) + 1);
  }

  const orderedCats = Array.from(counts.keys()).sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a as (typeof CATEGORY_ORDER)[number]);
    const ib = CATEGORY_ORDER.indexOf(b as (typeof CATEGORY_ORDER)[number]);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  return orderedCats.map((cat, index) => ({
    meta: buildCategoryMeta(cat, index),
    count: counts.get(cat) ?? 0,
  }));
}

export function getCategoryMetaByName(cat: string): CategoryMeta | undefined {
  return getUniqueCategoriesFromData().find((c) => c.meta.catName === cat)?.meta;
}

export function getArticlesByCategorySlug(
  slug: string
): { category: CategoryMeta; articles: Article[] } | undefined {
  const summary = getUniqueCategoriesFromData().find(
    (c) => c.meta.slug === slug
  );
  if (!summary) return undefined;

  const matched = articles.filter((a) => toCategorySlug(a.cat) === slug);
  return {
    category: summary.meta,
    articles: matched,
  };
}
export interface StandaloneGuide {
  slug: string;
  id: string;
  no: string;
  category: string;
  badgeText: string;
  title: string;
  desc: string;
  meta: string;
  image: string;
  pdfUrl: string;
  downloadName: string;
  delay?: string;
}

export interface HangingBookItem {
  slug?: string;
  id: string;
  title: string;
  sub: string;
  summary?: string;
  bgColor: string;
  neonColor?: string;
  height: string;
  width: string;
  swingDelay: string;
  spinDuration: string;
  light?: boolean;
  pdfUrl?: string;
  downloadName?: string;
  comingSoon?: boolean;
}

export const ASSET_BASE = '/library/analysis';

export const STANDALONE_GUIDES: StandaloneGuide[] = [
  {
    slug: 'ota-handbook',
    id: 'guide-ota',
    no: 'No.001',
    category: 'OTA集客 / 運用改善',
    badgeText: '無料PDF',
    title: 'OTAハンドブック (簡易版)',
    desc: 'OTA運用の基本構造から、検索順位を高めるプラン設計・写真構成・クチコミ改善の要点までを実務向けに整理した簡易版ガイドです。',
    meta: 'PDF形式 ・ 無料ダウンロード',
    image: `${ASSET_BASE}/images/spread_43.jpg`,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_OTAハンドブック（簡易版）.pdf`,
    downloadName: 'InnBuddy_OTAハンドブック（簡易版）.pdf',
  },
  {
    slug: 'strategy-design-book',
    id: 'guide-strategy',
    no: 'No.002',
    category: '経営 / 戦略設計',
    badgeText: '無料PDF',
    title: '宿の戦略設計ブック (簡易版)',
    desc: 'ターゲット設定、客室単価 (ADR) の考え方、リピートを生む体験設計まで、宿の勝ち筋を描くための実践フレームワークを収録しています。',
    meta: 'PDF形式 ・ 無料ダウンロード',
    image: `${ASSET_BASE}/images/room_11.jpg`,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿の戦略設計ブック（簡易版）.pdf`,
    downloadName: 'InnBuddy_宿の戦略設計ブック（簡易版）.pdf',
    delay: '.12s',
  },
  {
    slug: 'inbound-peak-calendar',
    id: 'guide-calendar',
    no: 'No.003',
    category: 'インバウンド / 集客計画',
    badgeText: '無料PDF',
    title: 'インバウンド年間繁忙期カレンダー',
    desc: '訪日インバウンド上位20カ国の訪問ピーク月と予約リードタイムを分析。「どの国向けに・いつから仕込むべきか」の逆算目安をまとめた集客年間計画カレンダーです。',
    meta: 'PDF形式 ・ 無料ダウンロード',
    image: `${ASSET_BASE}/images/calendar.jpg`,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_インバウンド年間繁忙期カレンダー.pdf`,
    downloadName: 'InnBuddy_インバウンド年間繁忙期カレンダー.pdf',
    delay: '.24s',
  },
];

export const PREFECTURE_AREA_BOOKS: HangingBookItem[] = [
  {
    slug: 'area-hokkaido-tohoku',
    id: 'area-1',
    title: '北海道・東北エリア',
    sub: '第01編',
    summary:
      '北海道・東北6県の稼働率推移、季節変動、インバウンド比率と主要エリア別の単価動向を分析。',
    bgColor: '#1F3A2C',
    neonColor: '#22F09E',
    height: '328px',
    width: '74px',
    swingDelay: '0s',
    spinDuration: '12s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_北海道東北エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_北海道東北エリア.pdf',
  },
  {
    slug: 'area-kanto',
    id: 'area-2',
    title: '関東エリア',
    sub: '第02編',
    summary:
      '首都圏・北関東の都市ホテル・旅館のADR上限、訪日客シェアと週末・平日の需要構造を整理。',
    bgColor: '#B4552D',
    neonColor: '#FF6B2B',
    height: '340px',
    width: '74px',
    swingDelay: '-0.7s',
    spinDuration: '14s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_関東エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_関東エリア.pdf',
  },
  {
    slug: 'area-tokai',
    id: 'area-3',
    title: '東海エリア',
    sub: '第03編',
    summary:
      '愛知・静岡・岐阜・三重の広域周遊ルート、温泉地・ビジネス需要のバランスと単価改善余地を解説。',
    bgColor: '#274A40',
    neonColor: '#314E8D',
    height: '318px',
    width: '74px',
    swingDelay: '-1.4s',
    spinDuration: '11s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_東海エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_東海エリア.pdf',
  },
  {
    slug: 'area-hokushinetsu',
    id: 'area-4',
    title: '北信越エリア',
    sub: '第04編',
    summary:
      '新潟・長野・石川・富山・福井の国内リピーター動向、欧米豪インバウンドの伸びと高付加価値化のポイントを分析。',
    bgColor: '#E7DFC8',
    neonColor: '#32C8FF',
    height: '312px',
    width: '74px',
    swingDelay: '-2.1s',
    spinDuration: '13s',
    light: true,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_北信越エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_北信越エリア.pdf',
  },
  {
    slug: 'area-kansai',
    id: 'area-5',
    title: '関西エリア',
    sub: '第05編',
    summary:
      '大阪・京都・兵庫・奈良等のインバウンド集中度、エリア分散の兆しと客室タイプ別稼働データを収録。',
    bgColor: '#26221B',
    neonColor: '#B77BFF',
    height: '334px',
    width: '74px',
    swingDelay: '-2.8s',
    spinDuration: '15s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_関西エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_関西エリア.pdf',
  },
  {
    slug: 'area-chugoku-shikoku',
    id: 'area-6',
    title: '中国・四国エリア',
    sub: '第06編',
    summary:
      '瀬戸内・山陰山陽・四国エリアの滞在日数傾向、体験型コンテンツと連動した集客モデルを分析。',
    bgColor: '#A9852F',
    neonColor: '#FFB800',
    height: '322px',
    width: '74px',
    swingDelay: '-1.0s',
    spinDuration: '12s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_中国・四国エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_中国・四国エリア.pdf',
  },
  {
    slug: 'area-kyushu-okinawa',
    id: 'area-7',
    title: '九州・沖縄エリア',
    sub: '第07編',
    summary:
      '東アジア・東南アジアからの直行便動向、リゾート・温泉地の季節指数と収益最大化指標を収録。',
    bgColor: '#8A4A2B',
    neonColor: '#FF4D4D',
    height: '338px',
    width: '74px',
    swingDelay: '-1.9s',
    spinDuration: '14s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_九州・沖縄エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_九州・沖縄エリア.pdf',
  },
];

// ビルド時に生成する全slug一覧
export const ALL_ANALYSIS_SLUGS = [
  ...STANDALONE_GUIDES.map((g) => g.slug),
  ...PREFECTURE_AREA_BOOKS.filter((b) => b.slug).map((b) => b.slug!),
];
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './analysis.css';

interface NewContentCategory {
  id: string;
  category: string;
  title: string;
  image: string;
  targetHref: string;
}

interface StandaloneGuide {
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

interface HangingBookItem {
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

interface DownloadItem {
  title: string;
  pdfUrl: string;
  downloadName: string;
}

interface DownloadTarget {
  title: string;
  pdfUrl?: string;
  downloadName?: string;
  isBulkUnlock?: boolean;
}

const ASSET_BASE = '/library/analysis';
const STORAGE_KEY = 'innbuddy_analysis_registered_v1';

const NEW_CONTENTS: NewContentCategory[] = [
  {
    id: 'nc-ota',
    category: 'OTA集客',
    title: 'OTAハンドブック',
    image: `${ASSET_BASE}/images/spread_43.jpg`,
    targetHref: '#guide-ota',
  },
  {
    id: 'nc-strategy',
    category: '戦略設計',
    title: '宿の戦略設計ブック',
    image: `${ASSET_BASE}/images/room_11.jpg`,
    targetHref: '#guide-strategy',
  },
  {
    id: 'nc-esg',
    category: 'ESGブランディング',
    title: 'アジアESG（全7巻）',
    image: `${ASSET_BASE}/images/shelf_34.jpg`,
    targetHref: '#esg-series',
  },
  {
    id: 'nc-data',
    category: '全国宿泊施設データ',
    title: '宿泊市場分析（7エリア）',
    image: `${ASSET_BASE}/images/city_11.jpg`,
    targetHref: '#area-series',
  },
];

// 単品PDF（3冊のガイドブック）
const STANDALONE_GUIDES: StandaloneGuide[] = [
  {
    id: 'guide-ota',
    no: 'No.001',
    category: 'OTA集客 / 運用改善',
    badgeText: '無料PDF',
    title: 'OTAハンドブック（簡易版）',
    desc: 'OTA運用の基本構造から、検索順位を高めるプラン設計・写真構成・クチコミ改善の要点までを実務向けに整理した簡易版ガイドです。',
    meta: 'PDF形式 ・ 無料ダウンロード',
    image: `${ASSET_BASE}/images/spread_43.jpg`,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_OTAハンドブック（簡易版）.pdf`,
    downloadName: 'InnBuddy_OTAハンドブック（簡易版）.pdf',
  },
  {
    id: 'guide-strategy',
    no: 'No.002',
    category: '経営 / 戦略設計',
    badgeText: '無料PDF',
    title: '宿の戦略設計ブック（簡易版）',
    desc: 'ターゲット設定、客室単価（ADR）の考え方、リピートを生む体験設計まで、宿の勝ち筋を描くための実践フレームワークを収録しています。',
    meta: 'PDF形式 ・ 無料ダウンロード',
    image: `${ASSET_BASE}/images/room_11.jpg`,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿の戦略設計ブック（簡易版）.pdf`,
    downloadName: 'InnBuddy_宿の戦略設計ブック（簡易版）.pdf',
    delay: '.12s',
  },
  {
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

// 本棚1: 宿泊市場分析レポート（全7エリア・ガラス本棚＆ホバー時ネオン枠）
const PREFECTURE_AREA_BOOKS: HangingBookItem[] = [
  {
    id: 'area-1',
    title: '北海道東北エリア',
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
    id: 'area-3',
    title: '東海エリア',
    sub: '第03編',
    summary:
      '愛知・静岡・岐阜・三重の広域周遊ルート、温泉地・ビジネス需要のバランスと単価改善余地を解説。',
    bgColor: '#274A40',
    neonColor: '#14E8D5',
    height: '318px',
    width: '74px',
    swingDelay: '-1.4s',
    spinDuration: '11s',
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_東海エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_東海エリア.pdf',
  },
  {
    id: 'area-4',
    title: '北信越エリア',
    sub: '第04編',
    summary:
      '新潟・長野・石川・富山・福井の国内リピーター動向、欧米豪インバウンドの伸びと高付加価値化のポイントを分析。',
    bgColor: '#E7DFC8',
    neonColor: '#22C8FF',
    height: '312px',
    width: '74px',
    swingDelay: '-2.1s',
    spinDuration: '13s',
    light: true,
    pdfUrl: `${ASSET_BASE}/downloads/InnBuddy_宿泊市場分析レポート_北信越エリア.pdf`,
    downloadName: 'InnBuddy_宿泊市場分析レポート_北信越エリア.pdf',
  },
  {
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

// 本棚2: アジアESG×ブランディングレポート（元のデザイン・準備中・全7巻・背表紙専用）
const ASIA_ESG_BOOKS: HangingBookItem[] = [
  {
    id: 'esg-1',
    title: 'ESG ベトナム',
    sub: '準備中',
    bgColor: '#1F3A2C',
    height: '316px',
    width: '76px',
    swingDelay: '0s',
    spinDuration: '12s',
    comingSoon: true,
  },
  {
    id: 'esg-2',
    title: 'ESG タイランド',
    sub: '準備中',
    bgColor: '#B4552D',
    height: '332px',
    width: '76px',
    swingDelay: '-0.8s',
    spinDuration: '14s',
    comingSoon: true,
  },
  {
    id: 'esg-3',
    title: 'ESG マレーシア',
    sub: '準備中',
    bgColor: '#E7DFC8',
    height: '308px',
    width: '76px',
    swingDelay: '-1.6s',
    spinDuration: '11s',
    light: true,
    comingSoon: true,
  },
  {
    id: 'esg-4',
    title: 'ESG インドネシア',
    sub: '準備中',
    bgColor: '#26221B',
    height: '324px',
    width: '76px',
    swingDelay: '-2.4s',
    spinDuration: '15s',
    comingSoon: true,
  },
  {
    id: 'esg-5',
    title: 'ESG フィリピン',
    sub: '準備中',
    bgColor: '#2E4B33',
    height: '318px',
    width: '76px',
    swingDelay: '-1.8s',
    spinDuration: '13s',
    comingSoon: true,
  },
  {
    id: 'esg-6',
    title: 'ESG 中国&韓国',
    sub: '準備中',
    bgColor: '#A9852F',
    height: '338px',
    width: '78px',
    swingDelay: '-1.2s',
    spinDuration: '13s',
    comingSoon: true,
  },
  {
    id: 'esg-7',
    title: 'ESG 宗教グループ比較',
    sub: '準備中',
    bgColor: '#274A40',
    height: '330px',
    width: '76px',
    swingDelay: '-2.9s',
    spinDuration: '16s',
    comingSoon: true,
  },
];

// 全ダウンロード可能資料（登録完了画面にも一覧表示）
const ALL_DOWNLOADABLE_FILES: DownloadItem[] = [
  ...STANDALONE_GUIDES.map((g) => ({
    title: g.title,
    pdfUrl: g.pdfUrl,
    downloadName: g.downloadName,
  })),
  ...PREFECTURE_AREA_BOOKS.filter((b) => b.pdfUrl && b.downloadName).map((b) => ({
    title: `宿泊市場分析レポート（${b.title}）`,
    pdfUrl: b.pdfUrl!,
    downloadName: b.downloadName!,
  })),
];

// 既存GASフォームと同じ選択肢
const nationalitiesList = [
  '中国',
  '台湾',
  '韓国',
  '香港',
  'アメリカ',
  'オーストラリア',
  'ロシア',
  '東南アジア',
  'ヨーロッパ',
  '中東地域',
  '中南米',
  'その他',
];

const ratioOptions = Array.from({ length: 11 }, (_, i) => (i * 10).toString());

// 特設・運営メディア3枠の背景画像（jpg / png / webp / jpeg を自動判別）
const ECO_IMG_EXTS = ['jpg', 'png', 'webp', 'jpeg'] as const;

function EcoCardBg({ name }: { name: 'inbound' | 'halal' | 'library' }) {
  const [extIdx, setExtIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setExtIdx((prev) => prev + 1);
      }
    }
  }, [extIdx, name]);

  if (extIdx >= ECO_IMG_EXTS.length) return null;

  return (
    <img
      ref={imgRef}
      className={`eco-card-bg ${loaded ? 'is-loaded' : ''}`}
      src={`${ASSET_BASE}/images/${name}.${ECO_IMG_EXTS[extIdx]}`}
      alt=""
      aria-hidden="true"
      onLoad={() => setLoaded(true)}
      onError={() => {
        setLoaded(false);
        setExtIdx((prev) => prev + 1);
      }}
    />
  );
}

export default function AnalysisPage() {
  // 本番環境では非公開（404）にし、ローカルの npm run dev だけ表示する（公開時はこの3行を削除）

  const [isMounted, setIsMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [annOpen, setAnnOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // 一度登録したかどうか（localStorage連動）
  const [isRegistered, setIsRegistered] = useState(false);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  // 既存GAS連携モーダル状態
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<DownloadTarget | null>(null);

  const [ratio, setRatio] = useState<string>('');
  const [selectedNationalities, setSelectedNationalities] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const progRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setIsMounted(true);

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        setIsRegistered(true);
      }
    } catch {
      // ignore
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (progRef.current) {
        const h = document.documentElement;
        const maxScroll = h.scrollHeight - h.clientHeight;
        const ratioVal = maxScroll > 0 ? (h.scrollTop / maxScroll) * 100 : 0;
        progRef.current.style.width = `${ratioVal}%`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    if (heroRef.current) {
      heroRef.current.classList.remove('run');
      void heroRef.current.offsetWidth;
      requestAnimationFrame(() => heroRef.current?.classList.add('run'));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    );

    document.querySelectorAll('#innbuddy-scope .rv').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (showForm) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showForm]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4200);
  };

  const triggerFileDownload = (pdfUrl: string, downloadName: string) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadClick = (target: DownloadTarget) => {
    if (isRegistered) {
      if (target.pdfUrl && target.downloadName) {
        triggerFileDownload(target.pdfUrl, target.downloadName);
        showToast(`『${target.title}』のダウンロードを開始しました。`);
      } else {
        setPendingTarget(target);
        setIsSubmitted(true);
        setShowForm(true);
      }
      return;
    }

    setPendingTarget(target);
    setIsSubmitted(false);
    setShowForm(true);
  };

  const handleNationalityChange = (nationality: string, checked: boolean) => {
    if (checked) {
      setSelectedNationalities((prev) => [...prev, nationality]);
    } else {
      setSelectedNationalities((prev) => prev.filter((n) => n !== nationality));
    }
  };

  // 既存GAS (/api/download) へどの資料からの登録かも含めて送信
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      downloadType: pendingTarget?.title ? `analysis (${pendingTarget.title})` : 'analysis',
      facilityName: formData.get('facilityName') as string,
      contactName: formData.get('representativeName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      ratio: ratio,
      nationalities: selectedNationalities.join('/'),
    };

    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('送信に失敗しました');
      }

      try {
        window.localStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // ignore
      }

      setIsRegistered(true);
      setIsSubmitted(true);

      if (pendingTarget?.pdfUrl && pendingTarget?.downloadName) {
        triggerFileDownload(pendingTarget.pdfUrl, pendingTarget.downloadName);
      }
    } catch (error) {
      console.error('送信エラー', error);
      alert('通信エラーが発生しました。もう一度お試しください。');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="innbuddy-scope">
      <div id="progress" ref={progRef} />

      {annOpen && (
        <div id="announce">
          <div className="wrap">
            <span>
              2026.11 『OTAハンドブック（簡易版）』『宿の戦略設計ブック（簡易版）』『インバウンド年間繁忙期カレンダー』『宿泊市場分析レポート（全7エリア）』を公開中
            </span>
            <a href="#free-download-cta">資料無料ダウンロード</a>
            <button
              id="ann-close"
              aria-label="close"
              type="button"
              onClick={() => setAnnOpen(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}

      <header id="header" className={scrolled ? 'scrolled' : ''}>
        <div className="wrap">
          <a className="brand" href="#top" aria-label="InnBuddy">
            <span className="b-serif">Inn</span>
            <span className="b-sans">Buddy</span>
            <span className="b-dot">.</span>
            <small>MARKET INTELLIGENCE</small>
          </a>

          <nav className="gnav" aria-label="Global">
            <a href="#reports">
              <i>01</i> ガイドブック
            </a>
            <a href="#area-series">
              <i>02</i> 宿泊市場分析
            </a>
            <a href="#esg-series">
              <i>03</i> アジアESG
            </a>
            <a href="#ecosystem">
              <i>04</i> 特設・メディア
            </a>
          </nav>

          <div className="h-actions">
            <button
              type="button"
              className={`btn ${isRegistered ? 'unlocked' : 'terra'}`}
              onClick={() =>
                handleDownloadClick({
                  title: 'InnBuddy 分析レポート・ガイド一式',
                  isBulkUnlock: true,
                })
              }
            >
              {isRegistered ? '✓ 全資料一覧・DL' : '資料無料ダウンロード'}
            </button>
            <a className="btn ghost" href="https://innbuddy-japan.com/contact/">
              お問い合わせ
            </a>
            <button
              id="mbtn"
              type="button"
              className={menuOpen ? 'active' : ''}
              aria-label="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mnav"
        className={menuOpen ? 'open' : ''}
        aria-label="Mobile"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a, button')) setMenuOpen(false);
        }}
      >
        <a href="#reports">
          ガイドブック <i>01</i>
        </a>
        <a href="#area-series">
          宿泊市場分析 <i>02</i>
        </a>
        <a href="#esg-series">
          アジアESG <i>03</i>
        </a>
        <a href="#ecosystem">
          特設・メディア <i>04</i>
        </a>
        <a href="https://innbuddy-japan.com/contact/">
          お問い合わせ <i>05</i>
        </a>
        <div className="mnav-cta">
          <button
            type="button"
            className="btn terra"
            onClick={() =>
              handleDownloadClick({
                title: 'InnBuddy 分析レポート・ガイド一式',
                isBulkUnlock: true,
              })
            }
          >
            {isRegistered ? '✓ 全資料一覧を開く' : '資料無料ダウンロード登録'}
          </button>
        </div>
        <p className="mnav-foot">INNBUDDY MARKET INTELLIGENCE</p>
      </nav>

      <main>
        {/* Hero & NEWコンテンツ（ストーリー風丸バッジ+コンパクト四角カード） */}
        <section id="top" aria-label="InnBuddy">
          <video
            className="hero-video"
            src={`${ASSET_BASE}/video/hero.mp4`}
            poster={`${ASSET_BASE}/video/poster.jpg`}
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="hero-scrim" aria-hidden="true" />

          <div className="new-contents-overlay">
            <div className="new-contents-inner">
              <div className="nc-story-badge" aria-label="NEWコンテンツ">
                <div className="nc-story-inner">
                  <span className="nc-story-top">NEW</span>
                  <span className="nc-story-sub">コンテンツ</span>
                </div>
              </div>
              <div className="nc-grid">
                {NEW_CONTENTS.map((item) => (
                  <a key={item.id} className="nc-card" href={item.targetHref}>
                    <div className="nc-thumb">
                      <img src={item.image} alt={item.category} />
                      <span className="nc-badge">NEW</span>
                    </div>
                    <div className="nc-body">
                      <span className="nc-cat">{item.category}</span>
                      <span className="nc-title">{item.title}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <h1 className="focus-copy" id="focusCopy" ref={heroRef}>
            <span className="fl">輪郭のない市場のざわめきに、</span>
            <span className="fl">データでピントを合わせる。</span>
          </h1>

          <div className="scroll-hint" aria-hidden="true">
            <i />
            <b />
          </div>
        </section>

        {/* 01: 単品PDF（3冊のガイドブック+ダウンロードCTAボタン） */}
        <section className="block" id="reports">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <div className="sec-eyebrow">
                  <span className="no">(01)</span>
                  <span className="lb">Featured Guides</span>
                  <span className="ln" />
                </div>
                <h2>まずは押さえたい3冊のガイドブック</h2>
                <p className="sec-lead">
                  現場のOTA集客・宿の戦略設計・インバウンド繁忙期対策をまとめた実践ガイドPDF。一度ご登録いただくと、すべての資料をそのままダウンロードできます。
                </p>
              </div>
              {isRegistered && (
                <div className="sec-link">
                  <span className="unlocked-pill">✓ 登録済み：全資料ワンクリックDL有効</span>
                </div>
              )}
            </div>

            <div className="mrow r3-guides">
              {STANDALONE_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  id={guide.id}
                  className="card rv"
                  style={guide.delay ? ({ '--d': guide.delay } as React.CSSProperties) : undefined}
                >
                  <div className="frame f-11">
                    <img src={guide.image} alt={guide.title} />
                  </div>
                  <div className="cap">
                    <div className="cap-top">
                      <span className="cap-no">{guide.no}</span>
                      <span className="cap-cat">{guide.category}</span>
                      <span className="pill free">{guide.badgeText}</span>
                    </div>
                    <h3>{guide.title}</h3>
                    <p className="desc">{guide.desc}</p>
                    <div className="card-cta-wrap">
                      <button
                        type="button"
                        className="btn terra card-dl-btn"
                        onClick={() =>
                          handleDownloadClick({
                            title: guide.title,
                            pdfUrl: guide.pdfUrl,
                            downloadName: guide.downloadName,
                          })
                        }
                      >
                        <span>
                          {isRegistered
                            ? 'PDFを今すぐダウンロード'
                            : '無料ダウンロード（登録して入手）'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Policy Band */}
        <section className="band" aria-label="editorial policy">
          <img src={`${ASSET_BASE}/images/lobby_169.jpg`} alt="InnBuddy Editorial Policy" />
          <div className="band-copy rv">
            <p className="band-en">Data, edited for decisions.</p>
            <p className="band-jp">数字は、編集されてはじめて意思決定になる。</p>
            <p className="band-note">InnBuddy Editorial Policy</p>
          </div>
        </section>

        {/* 02: ガラス本棚 - 宿泊市場分析レポート（全7エリア・ホバーでカラー＆ネオン枠点灯） */}
        <section className="block" id="area-series">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <div className="sec-eyebrow">
                  <span className="no">(02)</span>
                  <span className="lb">Area Series 7 Regions</span>
                  <span className="ln" />
                </div>
                <h2>宿泊市場分析レポート（全7エリア）</h2>
                <p className="sec-lead">
                  全国7エリアの旅行者データから、効果的な集客戦略を探る（インバウンド・国内対応）
                </p>
              </div>
            </div>
          </div>

          <div className="hanging-stage hanging-stage--glass rv">
            <div className="ceiling-rail" aria-hidden="true" />
            <div className="hanging-viewport">
              <div className="hanging-row">
                {PREFECTURE_AREA_BOOKS.map((book) => {
                  const isOpen = activeBookId === book.id;
                  return (
                    <div
                      key={book.id}
                      className={`hanging-unit ${book.light ? 'is-light' : ''} ${
                        isOpen ? 'is-open' : ''
                      }`}
                      onMouseEnter={() => setActiveBookId(book.id)}
                      onMouseLeave={() => setActiveBookId(null)}
                      onClick={() => setActiveBookId(isOpen ? null : book.id)}
                      style={
                        {
                          '--bc': book.bgColor,
                          '--neon': book.neonColor ?? '#38BDF8',
                          '--bh': book.height,
                          '--bw': book.width,
                          '--swing-delay': book.swingDelay,
                          '--spin-dur': book.spinDuration,
                        } as React.CSSProperties
                      }
                    >
                      <span className="cord" aria-hidden="true" />
                      <div className="hanging-book">
                        {/* 通常時の背表紙（ガラス） */}
                        <div className="book-spine-face">
                          <span className="spin-ring" aria-hidden="true">
                            <span className="spin-glyph">✦</span>
                          </span>
                          <span className="b-spine">
                            <span className="b-title">{book.title}</span>
                            <span className="b-year">{book.sub}</span>
                          </span>
                        </div>

                        {/* ホバー/選択時の表面（光沢なしカラー＋ネオン枠＋概要＋ダウンロードボタン） */}
                        <div className="book-front-face" onClick={(e) => e.stopPropagation()}>
                          <div className="bf-top">
                            <span className="bf-sub">{book.sub} ・ 全国宿泊施設データ</span>
                            <span className="bf-mini-ring" aria-hidden="true">
                              ✦
                            </span>
                          </div>
                          <h3 className="bf-title">{book.title}</h3>
                          <p className="bf-summary">{book.summary}</p>
                          <button
                            type="button"
                            className="btn terra bf-btn"
                            onClick={() =>
                              handleDownloadClick({
                                title: `宿泊市場分析レポート ${book.title}`,
                                pdfUrl: book.pdfUrl,
                                downloadName: book.downloadName,
                              })
                            }
                          >
                            {isRegistered ? 'PDFダウンロード' : '無料ダウンロード'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="glass-shelf" aria-hidden="true" />
          </div>

          <div className="wrap">
            <p className="shelf-note">
              ※ガラスの本にカーソルを合わせる（スマホはタップ）とカラーが灯り、表紙の概要とダウンロードボタンが表示されます。
            </p>
          </div>
        </section>

        {/* 03: 本棚2 - アジアESG×ブランディングレポート（元のデザイン・準備中・全7巻・背表紙専用） */}
        <section className="block" id="esg-series" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <div className="sec-eyebrow">
                  <span className="no">(03)</span>
                  <span className="lb">Coming Soon 7 Volumes</span>
                  <span className="ln" />
                </div>
                <h2>
                  アジアESG×ブランディングレポート
                  <span className="coming-badge">準備中</span>
                </h2>
                <p className="sec-lead">
                  アジア各国の消費者のプライスプレミアム基準とESGブランディングの関係を国・宗教グループ別にまとめたシリーズ（全7巻）。現在公開準備中です。
                </p>
              </div>
            </div>
          </div>

          <div className="hanging-stage hanging-stage--soon rv">
            <div className="ceiling-rail" aria-hidden="true" />
            <div className="hanging-viewport">
              <div className="hanging-row">
                {ASIA_ESG_BOOKS.map((book) => (
                  <div
                    key={book.id}
                    className={`hanging-unit hanging-unit--static ${book.light ? 'is-light' : ''}`}
                    style={
                      {
                        '--bc': book.bgColor,
                        '--bh': book.height,
                        '--bw': book.width,
                        '--swing-delay': book.swingDelay,
                        '--spin-dur': book.spinDuration,
                      } as React.CSSProperties
                    }
                  >
                    <span className="cord" aria-hidden="true" />
                    <div className="hanging-book">
                      <div className="book-spine-face">
                        <span className="spin-ring" aria-hidden="true">
                          <span className="spin-glyph">✦</span>
                        </span>
                        <span className="b-spine">
                          <span className="b-title">{book.title}</span>
                          <span className="soon-circle">{book.sub}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04: 資料無料ダウンロード（一括登録・全資料アクセスCTA） */}
        <section className="block" id="free-download-cta" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="dl-banner rv">
              <div className="dl-banner-copy">
                <span className="label">FREE DOWNLOAD</span>
                <h2>資料無料ダウンロード</h2>
                <p>
                  一度ご登録いただくと、
                  <strong>
                    『OTAハンドブック（簡易版）』『宿の戦略設計ブック（簡易版）』『インバウンド年間繁忙期カレンダー』『宿泊市場分析レポート（全7エリア）』
                  </strong>
                  のすべてを制限なく無料でダウンロードいただけます。
                </p>
              </div>
              <div className="dl-banner-actions">
                <button
                  type="button"
                  className="btn terra btn-lg"
                  onClick={() =>
                    handleDownloadClick({
                      title: 'InnBuddy 分析レポート・ガイド全資料',
                      isBulkUnlock: true,
                    })
                  }
                >
                  {isRegistered
                    ? '✓ 全資料一覧からまとめてダウンロード →'
                    : '無料登録して全資料をダウンロード →'}
                </button>
                <a className="btn ghost btn-lg" href="https://innbuddy-japan.com/contact/">
                  自施設の課題について問い合わせる
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 05: InnBuddy 関連メディア・特設ページ・お問い合わせ導線 */}
        <section className="block" id="ecosystem" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <div className="sec-eyebrow">
                  <span className="no">(04)</span>
                  <span className="lb">Media &amp; Special Pages</span>
                  <span className="ln" />
                </div>
                <h2>特設ページ・運営メディアのご案内</h2>
                <p className="sec-lead">
                  市場データの活用から、インバウンド・ハラル受入体制の構築、日々のOTA運用ノウハウまで、目的に合わせてご覧いただけます。
                </p>
              </div>
            </div>

            <div className="eco-grid">
              <a
                className="eco-card has-bg rv"
                href="https://innbuddy-japan.com/inbound/"
              >
                <EcoCardBg name="inbound" />
                <span className="eco-tag">特設ページ</span>
                <h3>インバウンド集客・受入対策</h3>
                <p>
                  訪日外国人旅行者の獲得戦略、多言語対応、OTA最適化など、インバウンド集客を強化したい宿泊施設様向けの特設ページです。
                </p>
                <span className="btn ghost eco-btn">インバウンド特設ページを見る →</span>
              </a>

              <a
                className="eco-card has-bg rv"
                href="https://innbuddy-japan.com/halal/"
                style={{ '--d': '.08s' } as React.CSSProperties}
              >
                <EcoCardBg name="halal" />
                <span className="eco-tag">特設ページ</span>
                <h3>ハラル・ムスリム対応支援</h3>
                <p>
                  急増する東南アジア・中東のムスリム旅行者受け入れに向けた食事・礼拝環境づくりや集客ノウハウをまとめています。
                </p>
                <span className="btn ghost eco-btn">ハラル特設ページを見る →</span>
              </a>

              <a
                className="eco-card has-bg rv"
                href="https://innbuddy-japan.com/library/"
                style={{ '--d': '.16s' } as React.CSSProperties}
              >
                <EcoCardBg name="library" />
                <span className="eco-tag">運営メディア</span>
                <h3>InnBuddy 運営メディア一覧</h3>
                <p>
                  宿泊業界の最新トレンド、AI活用、OTA運用、経営改善の実践記事を体系的にまとめた専門メディア一覧です。
                </p>
                <span className="btn ghost eco-btn">運営メディア一覧を見る →</span>
              </a>
            </div>

            {/* 最終問い合わせCTAボックス */}
            <div className="contact-cta-box rv">
              <div>
                <span className="contact-eyebrow">CONTACT &amp; CONSULTATION</span>
                <h3>データをもとに、貴施設の集客・単価改善を一緒に設計しませんか？</h3>
                <p>
                  レポートの詳しい見方や、エリア特性に合わせたOTA運用・インバウンド対策のご相談を承っています。
                </p>
              </div>
              <div className="contact-cta-btns">
                <a className="btn terra btn-lg" href="https://innbuddy-japan.com/contact/">
                  お問い合わせフォームへ進む →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="top">
            <div>
              <a className="brand" href="#top">
                <span className="b-serif">Inn</span>
                <span className="b-sans">Buddy</span>
                <span className="b-dot">.</span>
              </a>
              <p className="f-desc">
                宿泊・観光産業のための B2B マーケット分析レポートメディア。一次データをもとに意思決定に使える情報を編集・発信しています。
              </p>
            </div>
            <div>
              <h4>分析・資料</h4>
              <ul>
                <li>
                  <a href="#reports">ガイドブック（3冊）</a>
                </li>
                <li>
                  <a href="#area-series">宿泊市場分析（全7エリア）</a>
                </li>
                <li>
                  <a href="#esg-series">アジアESG×ブランディング</a>
                </li>
                <li>
                  <a href="#free-download-cta">資料無料ダウンロード</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>特設・メディア</h4>
              <ul>
                <li>
                  <a href="https://innbuddy-japan.com/">ブランドページ</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/inbound/">インバウンド特設ページ</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/halal/">ハラル特設ページ</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/library/">運営メディア一覧</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/ota/">OTAコンサルティング</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/wellbeing/">採用＆組織ウェルビーイング</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/sustainable/">宿のSDGs</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/journal/">集客＆運営ノウハウ</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>サポート</h4>
              <ul>
                <li>
                  <a href="https://innbuddy-japan.com/contact/">お問い合わせフォーム</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/privacy-policy/">プライバシーポリシー</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="bottom">
            <span>© 2026 InnBuddy Inc. All rights reserved.</span>
            <span>Market Intelligence</span>
          </div>
        </div>
      </footer>

      {/* 既存GAS連携 ダウンロードポップアップ（createPortal でbody直下に描画） */}
      {isMounted &&
        showForm &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 999999,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              overflowY: 'auto',
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowForm(false);
            }}
          >
            <div
              style={{
                backgroundColor: '#ffffff',
                color: '#111111',
                maxWidth: '560px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '28px 24px',
                borderRadius: '4px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
                position: 'relative',
                margin: 'auto',
              }}
            >
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '14px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  fontSize: '24px',
                  lineHeight: 1,
                  color: '#666666',
                }}
                aria-label="閉じる"
              >
                ×
              </button>

              {isSubmitted ? (
                <div style={{ textAlign: 'center', padding: '12px 0', color: '#111111' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      backgroundColor: '#ed6a2b',
                      color: '#ffffff',
                      fontSize: '22px',
                      fontWeight: 'bold',
                      marginBottom: '12px',
                    }}
                  >
                    ✓
                  </div>
                  <h2
                    style={{
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: '#111111',
                      marginBottom: '8px',
                    }}
                  >
                    ご入力ありがとうございました。
                  </h2>
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#666666',
                      marginBottom: '18px',
                      lineHeight: 1.6,
                    }}
                  >
                    以下のボタンより、各資料をご自由にダウンロードいただけます。
                    <br />
                    ページ上の各ボタンからも登録なしでそのままダウンロード可能です。
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginBottom: '20px',
                      maxHeight: '42vh',
                      overflowY: 'auto',
                      paddingRight: '2px',
                    }}
                  >
                    {ALL_DOWNLOADABLE_FILES.map((file) => (
                      <a
                        key={file.downloadName}
                        href={file.pdfUrl}
                        download={file.downloadName}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          backgroundColor: '#f9f9f9',
                          padding: '11px 14px',
                          border: '1px solid #e5e5e5',
                          borderRadius: '4px',
                          textDecoration: 'none',
                          textAlign: 'left',
                          gap: '10px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '12px',
                            fontWeight: 'bold',
                            color: '#111111',
                          }}
                        >
                          {file.title}
                        </span>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#ed6a2b',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          DL ↓
                        </span>
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    style={{
                      backgroundColor: '#e5e5e5',
                      color: '#333333',
                      border: 'none',
                      padding: '9px 28px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                    }}
                  >
                    閉じる
                  </button>
                </div>
              ) : (
                <div style={{ color: '#111111' }}>
                  <div
                    style={{
                      textAlign: 'center',
                      borderBottom: '1px solid #eeeeee',
                      paddingBottom: '12px',
                      marginBottom: '16px',
                    }}
                  >
                    <span
                      style={{
                        color: '#ed6a2b',
                        fontSize: '10px',
                        letterSpacing: '0.2em',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                      }}
                    >
                      DOWNLOAD
                    </span>
                    <h2
                      style={{
                        fontSize: '18px',
                        fontWeight: 'bold',
                        color: '#111111',
                        marginTop: '4px',
                      }}
                    >
                      {pendingTarget?.title ?? '資料無料ダウンロード'}
                    </h2>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                  >
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <label
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333333',
                            display: 'block',
                            marginBottom: '4px',
                          }}
                        >
                          施設名 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="facilityName"
                          required
                          placeholder="例: ホテル インバディ"
                          style={{
                            width: '100%',
                            height: '38px',
                            fontSize: '12px',
                            border: '1px solid #ccc',
                            padding: '0 8px',
                            color: '#111',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>
                      <div>
                        <label
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333333',
                            display: 'block',
                            marginBottom: '4px',
                          }}
                        >
                          ご担当者名 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="representativeName"
                          required
                          placeholder="例: 旅行 太郎"
                          style={{
                            width: '100%',
                            height: '38px',
                            fontSize: '12px',
                            border: '1px solid #ccc',
                            padding: '0 8px',
                            color: '#111',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <label
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333333',
                            display: 'block',
                            marginBottom: '4px',
                          }}
                        >
                          メールアドレス <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="example@innbuddy.com"
                          style={{
                            width: '100%',
                            height: '38px',
                            fontSize: '12px',
                            border: '1px solid #ccc',
                            padding: '0 8px',
                            color: '#111',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>
                      <div>
                        <label
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333333',
                            display: 'block',
                            marginBottom: '4px',
                          }}
                        >
                          電話番号 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          required
                          placeholder="03-1234-5678"
                          style={{
                            width: '100%',
                            height: '38px',
                            fontSize: '12px',
                            border: '1px solid #ccc',
                            padding: '0 8px',
                            color: '#111',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <label
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333333',
                            display: 'block',
                            marginBottom: '4px',
                          }}
                        >
                          ご住所 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="address"
                          required
                          placeholder="例: 東京都渋谷区〇〇1-2-3"
                          style={{
                            width: '100%',
                            height: '38px',
                            fontSize: '12px',
                            border: '1px solid #ccc',
                            padding: '0 8px',
                            color: '#111',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box',
                          }}
                        />
                      </div>
                      <div>
                        <label
                          style={{
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333333',
                            display: 'block',
                            marginBottom: '4px',
                          }}
                        >
                          外国人宿泊比率 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <select
                          name="ratio"
                          value={ratio}
                          onChange={(e) => setRatio(e.target.value)}
                          required
                          style={{
                            width: '100%',
                            height: '38px',
                            fontSize: '12px',
                            border: '1px solid #ccc',
                            padding: '0 8px',
                            color: '#111',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box',
                            cursor: 'pointer',
                          }}
                        >
                          <option value="" disabled>
                            選択してください
                          </option>
                          {ratioOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}%
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        style={{
                          fontSize: '11px',
                          fontWeight: 'bold',
                          color: '#333333',
                          display: 'block',
                          marginBottom: '6px',
                        }}
                      >
                        ここ1年で利用されたお客様の国籍（複数選択可）
                      </label>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4, 1fr)',
                          gap: '8px 4px',
                          backgroundColor: '#f9f9f9',
                          padding: '10px',
                          border: '1px solid #eee',
                        }}
                      >
                        {nationalitiesList.map((country) => (
                          <label
                            key={country}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              cursor: 'pointer',
                              fontSize: '10px',
                              color: '#333',
                            }}
                          >
                            <input
                              type="checkbox"
                              value={country}
                              checked={selectedNationalities.includes(country)}
                              onChange={(e) =>
                                handleNationalityChange(country, e.target.checked)
                              }
                              style={{
                                accentColor: '#ed6a2b',
                                width: '14px',
                                height: '14px',
                                cursor: 'pointer',
                              }}
                            />
                            <span>{country}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div style={{ paddingTop: '8px' }}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                          width: '100%',
                          height: '44px',
                          backgroundColor: isSubmitting ? '#999' : '#ed6a2b',
                          color: '#ffffff',
                          border: 'none',
                          fontSize: '12.5px',
                          fontWeight: 'bold',
                          letterSpacing: '0.08em',
                          cursor: isSubmitting ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                        }}
                      >
                        {isSubmitting
                          ? '送信中...'
                          : `${pendingTarget?.title ?? '資料'} をダウンロード`}
                      </button>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        fontSize: '10.5px',
                        color: '#666666',
                        textAlign: 'center',
                        lineHeight: 1.5,
                      }}
                    >
                      ※一度ご登録いただくと、本ページ内の全{ALL_DOWNLOADABLE_FILES.length}資料すべてをそのままダウンロードいただけます。
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}

      {/* 完了通知トースト */}
      {toastMessage && (
        <div id="toast" className="show" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
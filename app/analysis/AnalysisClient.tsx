'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './analysis.css';
import {
  ASSET_BASE,
  STANDALONE_GUIDES,
  PREFECTURE_AREA_BOOKS,
  type HangingBookItem,
} from './data';

interface NewContentCategory {
  id: string;
  category: string;
  title: string;
  image: string;
  targetHref: string;
}

interface DownloadItem {
  title: string;
  pdfUrl: string;
  downloadName: string;
}

interface DownloadTarget {
  slug?: string;
  title: string;
  pdfUrl?: string;
  downloadName?: string;
  isBulkUnlock?: boolean;
}

const STORAGE_KEY = 'innbuddy_analysis_registered_v1';
const GAS_URL =
  'https://script.google.com/macros/s/AKfycbyCAJFO27j_De7jI5oMGYjwSZZtpAAQHwUJOw8A7k8AWH-wpS2W90pIRoQuRXHXdpXs/exec';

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
    title: 'アジアESG(全7巻)',
    image: `${ASSET_BASE}/images/shelf_34.jpg`,
    targetHref: '#esg-series',
  },
  {
    id: 'nc-data',
    category: '全国宿泊施設データ',
    title: '宿泊市場分析 (7エリア)',
    image: `${ASSET_BASE}/images/city_11.jpg`,
    targetHref: '#area-series',
  },
];

// 本棚2: アジアESG×ブランディングレポート (準備中・全7巻・背表紙専用)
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

// 全ダウンロード可能資料(登録完了画面にも一覧表示)
const ALL_DOWNLOADABLE_FILES: DownloadItem[] = [
  ...STANDALONE_GUIDES.map((g) => ({
    title: g.title,
    pdfUrl: g.pdfUrl,
    downloadName: g.downloadName,
  })),
  ...PREFECTURE_AREA_BOOKS.filter((b) => b.pdfUrl && b.downloadName).map((b) => ({
    title: `宿泊市場分析レポート (${b.title})`,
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
  '東南アジア',
  'アメリカ',
  'オーストラリア',
  'ヨーロッパ',
  '中東地域',
  'ロシア',
  '中南米',
  'その他',
];

const ratioOptions = Array.from({ length: 11 }, (_, i) => (i * 10).toString());

// 特設・運営メディア3枠の背景画像(jpg / png / webp / jpeg を自動判別)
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

export default function AnalysisClient({ initialSlug }: { initialSlug?: string }) {
  const [isMounted, setIsMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [annOpen, setAnnOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // 一度登録したかどうか (localStorage連動)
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
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    setIsMounted(true);

    let registered = false;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        registered = true;
        setIsRegistered(true);
      }
    } catch {
      // ignore
    }

    // /analysis/:slug でアクセスされた時に該当資料へ自動スクロール＆モーダル表示
    if (initialSlug) {
      const guide = STANDALONE_GUIDES.find((g) => g.slug === initialSlug);
      if (guide) {
        setTimeout(() => {
          const el = document.getElementById(guide.id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
              lastScrollYRef.current = window.scrollY;
            }, 300);
          }
        }, 150);
        setPendingTarget({
          slug: guide.slug,
          title: guide.title,
          pdfUrl: guide.pdfUrl,
          downloadName: guide.downloadName,
        });
        setIsSubmitted(registered);
        setShowForm(true);
      } else {
        const book = PREFECTURE_AREA_BOOKS.find((b) => b.slug === initialSlug);
        if (book && book.pdfUrl && book.downloadName) {
          setTimeout(() => {
            const el = document.getElementById('area-series');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              setTimeout(() => {
                lastScrollYRef.current = window.scrollY;
              }, 300);
            }
          }, 150);
          setActiveBookId(book.id);
          setPendingTarget({
            slug: book.slug,
            title: `宿泊市場分析レポート ${book.title}`,
            pdfUrl: book.pdfUrl,
            downloadName: book.downloadName,
          });
          setIsSubmitted(registered);
          setShowForm(true);
        }
      }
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

    document.querySelectorAll('#innbuddy-scope .rv').forEach((el) =>
      observer.observe(el)
    );

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [initialSlug]);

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
    link.href = encodeURI(pdfUrl);
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
    }, 150);
  };

  const closeModal = () => {
    setShowForm(false);
    if (typeof window !== 'undefined' && window.location.pathname !== '/analysis/') {
      window.history.replaceState(null, '', '/analysis/');
    }
    // モーダルを閉じたら元々見ていたスクロール位置に戻す
    const savedY = lastScrollYRef.current;
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedY, behavior: 'auto' });
    });
  };

  const handleDownloadClick = (target: DownloadTarget) => {
    // ボタンを押した時のスクロール位置を記憶し、URLにslugを反映
    if (typeof window !== 'undefined') {
      lastScrollYRef.current = window.scrollY;
      if (target.slug) {
        window.history.replaceState(null, '', `/analysis/${target.slug}/`);
      }
    }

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

  // Cloudflare Pages（静的サイト）対応：GASへ直接POST送信
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      diagnosticType: 'download',
      slug: pendingTarget?.slug ?? 'bulk',
      downloadType: pendingTarget?.title
        ? `analysis (${pendingTarget.title})`
        : 'analysis',
      facilityName: formData.get('facilityName') as string,
      contactName: formData.get('representativeName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      ratio: ratio,
      nationalities: selectedNationalities.join('/'),
    };

    try {
      await fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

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

      {/* お知らせバー: OTA運用初月キャンペーン */}
      {annOpen && (
        <div id="announce">
          <div className="wrap">
            <p className="ann-text">
              <span className="ann-badge">キャンペーン</span>
              <span>OTA運用代行サービス「初月キャンペーン実施中」</span>
            </p>
            <a href="https://innbuddy-japan.com/ota/" className="ann-link">
              詳細確認 →
            </a>
            <button
              id="ann-close"
              aria-label="お知らせを閉じる"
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
              {isRegistered ? '全資料一覧・DL' : '資料無料ダウンロード'}
            </button>
            <a className="btn ghost" href="https://innbuddy-japan.com/contact/">
              お問い合わせ
            </a>
            <button
              id="mbtn"
              type="button"
              className={menuOpen ? 'active' : ''}
              aria-label="メニューを開く"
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
            {isRegistered ? '全資料一覧を開く' : '資料無料ダウンロード登録'}
          </button>
        </div>
        <p className="mnav-foot">INNBUDDY MARKET INTELLIGENCE</p>
      </nav>

      <main>
        {/* Hero & NEWコンテンツ */}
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

        {/* 01: 単品PDF (3冊のガイドブック+ダウンロードCTAボタン) */}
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
                  <span className="unlocked-pill">登録済み: 全資料ワンクリック DL有効</span>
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
                            slug: guide.slug,
                            title: guide.title,
                            pdfUrl: guide.pdfUrl,
                            downloadName: guide.downloadName,
                          })
                        }
                      >
                        <span>
                          {isRegistered
                            ? 'PDFを今すぐダウンロード'
                            : '無料ダウンロード (登録して入手)'}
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

        {/* 02: ガラス本棚 - 宿泊市場分析レポート (全7エリア) */}
        <section className="block" id="area-series">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <div className="sec-eyebrow">
                  <span className="no">(02)</span>
                  <span className="lb">Area Series 7 Regions</span>
                  <span className="ln" />
                </div>
                <h2>宿泊市場分析レポート (全7エリア)</h2>
                <p className="sec-lead">
                  全国7エリアの旅行者データから、効果的な集客戦略を探る(インバウンド・国内対応)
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
                        {/* 通常時の背表紙 (ガラス) */}
                        <div className="book-spine-face">
                          <span className="spin-ring" aria-hidden="true">
                            <span className="spin-glyph" />
                          </span>
                          <span className="b-spine">
                            <span className="b-title">{book.title}</span>
                            <span className="b-year">{book.sub}</span>
                          </span>
                        </div>
                        {/* ホバー/選択時の表面 */}
                        <div className="book-front-face" onClick={(e) => e.stopPropagation()}>
                          <div className="bf-top">
                            <span className="bf-sub">{book.sub} 全国宿泊施設データ</span>
                            <span className="bf-mini-ring" aria-hidden="true" />
                          </div>
                          <h3 className="bf-title">{book.title}</h3>
                          <p className="bf-summary">{book.summary}</p>
                          <button
                            type="button"
                            className="btn terra bf-btn"
                            onClick={() =>
                              handleDownloadClick({
                                slug: book.slug,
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
              ※ガラスの本にカーソルを合わせる(スマホはタップ)とカラーが灯り、表紙の概要とダウンロードボタンが表示されます。
            </p>
          </div>
        </section>

        {/* 03: 本棚2 - アジアESG×ブランディングレポート */}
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
                  アジア各国の消費者のプライスプレミアム基準とESGブランディングの関係を国・宗教グループ別にまとめたシリーズ (全7巻)。現在公開準備中です。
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
                          <span className="spin-glyph" />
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

        {/* 04: 資料無料ダウンロード(一括登録・全資料アクセスCTA) */}
        <section className="block" id="free-download-cta" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="dl-banner rv">
              <div className="dl-banner-copy">
                <span className="label">FREE DOWNLOAD</span>
                <h2>資料無料ダウンロード</h2>
                <p>
                  一度ご登録いただくと、
                  <strong>
                    『OTAハンドブック (簡易版)』『宿の戦略設計ブック (簡易版)』『インバウンド年間繁忙期カレンダー』『宿泊市場分析レポート (全7エリア)』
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
                    : '無料登録して全資料をダウンロード'}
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
              <a className="eco-card has-bg rv" href="https://innbuddy-japan.com/inbound/">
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
                <h3>データをもとに、貴施設の集客・単価改善を一緒に設計しませんか?</h3>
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
                  <a href="#reports">ガイドブック (3冊)</a>
                </li>
                <li>
                  <a href="#area-series">宿泊市場分析 (全7エリア)</a>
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
                  <a href="https://innbuddy-japan.com/wellbeing/">採用&amp;組織ウェルビーイング</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/sustainable/">宿のSDGs</a>
                </li>
                <li>
                  <a href="https://innbuddy-japan.com/journal/">集客&amp;運営ノウハウ</a>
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

      {/* 既存GAS連携 ダウンロードポップアップ */}
      {isMounted &&
        showForm &&
        createPortal(
          <div
            className="dl-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="dl-modal-box">
              <button
                type="button"
                className="dl-modal-close"
                onClick={closeModal}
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
                      width: 48,
                      height: 48,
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
                        href={encodeURI(file.pdfUrl)}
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
                          DL
                        </span>
                      </a>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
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
                    <div className="dl-form-grid">
                      <div>
                        <label className="dl-form-label">
                          施設名 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="facilityName"
                          required
                          placeholder="例: ホテル インバディ"
                          className="dl-form-input"
                        />
                      </div>
                      <div>
                        <label className="dl-form-label">
                          ご担当者名 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="representativeName"
                          required
                          placeholder="例: 旅行 太郎"
                          className="dl-form-input"
                        />
                      </div>
                    </div>

                    <div className="dl-form-grid">
                      <div>
                        <label className="dl-form-label">
                          メールアドレス <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="example@innbuddy.com"
                          className="dl-form-input"
                        />
                      </div>
                      <div>
                        <label className="dl-form-label">
                          電話番号 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          required
                          placeholder="03-1234-5678"
                          className="dl-form-input"
                        />
                      </div>
                    </div>

                    <div className="dl-form-grid">
                      <div>
                        <label className="dl-form-label">
                          ご住所 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          name="address"
                          required
                          placeholder="例: 東京都渋谷区001-2-3"
                          className="dl-form-input"
                        />
                      </div>
                      <div>
                        <label className="dl-form-label">
                          外国人宿泊比率 <span style={{ color: 'red' }}>*</span>
                        </label>
                        <select
                          name="ratio"
                          value={ratio}
                          onChange={(e) => setRatio(e.target.value)}
                          required
                          className="dl-form-input"
                          style={{ cursor: 'pointer' }}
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
                      <label className="dl-form-label" style={{ marginBottom: '6px' }}>
                        ここ1年で利用されたお客様の国籍 (複数選択可)
                      </label>
                      <div className="dl-nation-grid">
                        {nationalitiesList.map((country) => (
                          <label
                            key={country}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              cursor: 'pointer',
                              fontSize: '11px',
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
                          backgroundColor: isSubmitting ? '#999999' : '#ed6a2b',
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
                          : `『${pendingTarget?.title ?? '資料'}』をダウンロード`}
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
                      ※一度ご登録いただくと、本ページ内の全 {ALL_DOWNLOADABLE_FILES.length} 資料すべてをそのままダウンロードいただけます。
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
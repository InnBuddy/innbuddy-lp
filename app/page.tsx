'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import RevenueDiagnosticModal from '@/components/diagnostics/RevenueDiagnosticModal';
import HiringDiagnosticModal from '@/components/diagnostics/HiringDiagnosticModal';
import DiagnosticSelectorModal from '@/components/diagnostics/DiagnosticSelectorModal';
import FloatingCta from '@/components/FloatingCta';
import DiagnosticBackground from '@/components/diagnostics/DiagnosticBackground';
import MeaningDesignSection from '@/components/MeaningDesignSection';
import { AssetTag } from '@/components/AssetTag';
import { assetTagsNature, assetTagsFood, assetTagsPeopleTime, assetBlockColors } from '@/data/assetTags';
import { ContactFormModal } from '@/components/ContactFormModal';
import { FloatingOtaBanner } from '@/components/FloatingOtaBanner';
import { DiagnosticCards } from '@/components/DiagnosticCards';
import LibraryVan from '@/components/LibraryVan';

export default function Home() {
  const router = useRouter();

  const [revenueOpen, setRevenueOpen] = useState(false);
  const [hiringOpen, setHiringOpen] = useState(false);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [floatingVisible, setFloatingVisible] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);

  const serviceCardsRef = useRef<HTMLDivElement>(null);
  const diagnosticSectionRef = useRef<HTMLDivElement>(null);
  const portfolioSectionRef = useRef<HTMLDivElement>(null);
  const ourMethodSectionRef = useRef<HTMLDivElement>(null);
  const pricingSectionRef = useRef<HTMLDivElement>(null);

  const hasReachedServiceCards = useRef(false);
  const hasPassedPortfolio = useRef(false);

  const [natureOpenTag, setNatureOpenTag] = useState<string | null>(null);
  const [foodOpenTag, setFoodOpenTag] = useState<string | null>(null);
  const [peopleTimeOpenTag, setPeopleTimeOpenTag] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasReachedServiceCards.current = true;
          setFloatingVisible(false);
        } else {
          if (hasReachedServiceCards.current) {
            const isAnyModalOpen = revenueOpen || hiringOpen || selectorOpen || contactFormOpen;
            if (!isAnyModalOpen) setFloatingVisible(true);
          }
        }
      },
      { threshold: 0 }
    );

    if (serviceCardsRef.current) observer.observe(serviceCardsRef.current);

    return () => {
      if (serviceCardsRef.current) observer.unobserve(serviceCardsRef.current);
    };
  }, [revenueOpen, hiringOpen, selectorOpen, contactFormOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFloatingVisible(false);
      },
      { threshold: 0.1 }
    );

    if (diagnosticSectionRef.current) observer.observe(diagnosticSectionRef.current);

    return () => {
      if (diagnosticSectionRef.current) observer.unobserve(diagnosticSectionRef.current);
    };
  }, []);

  useEffect(() => {
    if (revenueOpen || hiringOpen || selectorOpen || contactFormOpen) {
      setFloatingVisible(false);
    }
  }, [revenueOpen, hiringOpen, selectorOpen, contactFormOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasPassedPortfolio.current = true;
        }
      },
      { threshold: 0.1 }
    );

    if (portfolioSectionRef.current) observer.observe(portfolioSectionRef.current);

    return () => {
      if (portfolioSectionRef.current) observer.unobserve(portfolioSectionRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const methodSection = document.getElementById('our-method');
      const pricingSection = document.getElementById('pricing');

      if (!hasPassedPortfolio.current) {
        setBannerVisible(false);
        return;
      }

      if (methodSection) {
        const rect = methodSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          setBannerVisible(false);
          return;
        }
      }

      if (pricingSection) {
        const rect = pricingSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          setBannerVisible(true);
          return;
        }
      }

      setBannerVisible(true);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openSelector = () => setSelectorOpen(true);
  const closeSelector = () => setSelectorOpen(false);

  const openRevenue = () => {
    setRevenueOpen(true);
    setSelectorOpen(false);
  };

  const openHiring = () => {
    setHiringOpen(true);
    setSelectorOpen(false);
  };

  return (
    <main className="relative w-full overflow-x-hidden">
      <img
        src="/images/illust/illus_2.jpg"
        className="fixed bottom-8 left-4 w-36 opacity-70 rotate-[-2deg] z-10 hover:opacity-90 transition-opacity duration-1000 border-0"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />

      <img
        src="/images/illust/illus_3.jpg"
        className="fixed right-0 top-0 w-72 opacity-[0.06] z-0 border-0"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />

      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="/images/fog_forest.png"
            className="w-full h-full object-cover animate-kenburns border-0"
            alt=""
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="relative z-10 text-center px-6 w-full max-w-full">
          <h1 className="font-serif font-light text-4xl md:text-6xl text-white/80 leading-tight mb-6 whitespace-normal md:whitespace-nowrap">
            これは、ただの霧ではありません。
          </h1>
          <p className="font-serif font-light text-xl md:text-2xl text-white/70 mb-12">
            あなたの宿がまだ売っていない、最高級の眠りです。
          </p>
          <p className="text-sm tracking-widest text-white/60 font-sans">
            誰も知らない、あなたの宿の資産を、世界の感動へ。
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white/40"
          >
            <path
              d="M12 5v14M5 12l7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-background">
        <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-16 md:space-y-32">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="relative h-64 md:h-96">
              <img
                src="/images/forest_stream.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>

            <div className="max-w-full md:max-w-md mx-auto md:mx-0">
              <p className="text-xs tracking-[0.2em] text-accent-rust mb-4">
                資産01 — 自然
              </p>
              <h2 className="font-serif font-light text-2xl md:text-4xl leading-relaxed text-foreground">
                この静寂は、都会の人が1泊5万円で買う体験です。
              </h2>
              <div
                className="flex flex-wrap gap-2 mt-6"
                style={{ maxWidth: '100%' }}
              >
                {assetTagsNature.map((tag) => (
                  <AssetTag
                    key={tag.label}
                    label={tag.label}
                    description={tag.description}
                    colorClass={assetBlockColors.nature}
                    isOpen={natureOpenTag === tag.label}
                    onToggle={() =>
                      setNatureOpenTag(
                        natureOpenTag === tag.label ? null : tag.label
                      )
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="order-2 md:order-1 max-w-full md:max-w-md mx-auto md:mx-0">
              <p className="text-xs tracking-[0.2em] text-accent-rust mb-4">
                資産02 — 食
              </p>
              <h2 className="font-serif font-light text-2xl md:text-4xl leading-relaxed text-foreground">
                この一皿の物語を、世界はまだ知りません。
              </h2>
              <div
                className="flex flex-wrap gap-2 mt-6"
                style={{ maxWidth: '100%' }}
              >
                {assetTagsFood.map((tag) => (
                  <AssetTag
                    key={tag.label}
                    label={tag.label}
                    description={tag.description}
                    colorClass={assetBlockColors.food}
                    isOpen={foodOpenTag === tag.label}
                    onToggle={() =>
                      setFoodOpenTag(
                        foodOpenTag === tag.label ? null : tag.label
                      )
                    }
                  />
                ))}
              </div>
            </div>

            <div className="order-1 md:order-2 relative h-64 md:h-96">
              <img
                src="/images/food_kaiseki.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="relative h-64 md:h-96">
              <img
                src="/images/craftsman_hands.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>

            <div className="max-w-full md:max-w-md mx-auto md:mx-0">
              <p className="text-xs tracking-[0.2em] text-accent-rust mb-4">
                資産03 — 人と時間
              </p>
              <h2 className="font-serif font-light text-2xl md:text-4xl leading-relaxed text-foreground">
                継がれる手仕事は、最も贅沢なインテリアです。
              </h2>
              <div
                className="flex flex-wrap gap-2 mt-6"
                style={{ maxWidth: '100%' }}
              >
                {assetTagsPeopleTime.map((tag) => (
                  <AssetTag
                    key={tag.label}
                    label={tag.label}
                    description={tag.description}
                    colorClass={assetBlockColors.peopleTime}
                    isOpen={peopleTimeOpenTag === tag.label}
                    onToggle={() =>
                      setPeopleTimeOpenTag(
                        peopleTimeOpenTag === tag.label ? null : tag.label
                      )
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <p className="text-center text-xs tracking-[0.2em] text-accent-rust mb-8 md:mb-16">
          資産の解像度
        </p>
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-2 gap-4 md:gap-6">
          <div className="space-y-4 md:space-y-6">
            <div className="h-48 md:h-64 w-full">
              <img
                src="/images/detail_steam.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
            <div className="h-56 md:h-80 w-full">
              <img
                src="/images/detail_wood.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
            <div className="h-48 md:h-72 w-full">
              <img
                src="/images/detail_light.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
          </div>

          <div className="space-y-4 md:space-y-6 mt-12 md:mt-24">
            <div className="h-48 md:h-72 w-full">
              <img
                src="/images/detail_hand.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
            <div className="h-48 md:h-64 w-full">
              <img
                src="/images/detail_water.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
            <div className="h-56 md:h-80 w-full">
              <img
                src="/images/detail_stone.png"
                className="w-full h-full object-cover border-0"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <img
              src="/images/breath_1.jpg"
              className="h-48 md:h-64 w-full object-cover border-0"
              alt=""
            />
            <img
              src="/images/breath_2.jpg"
              className="h-48 md:h-64 w-full object-cover border-0"
              alt=""
            />
            <img
              src="/images/breath_3.jpg"
              className="h-48 md:h-64 w-full object-cover border-0"
              alt=""
            />
          </div>
          <p className="text-center mt-6 text-xs text-foreground/50 italic">
            静けさが、資産になる。
          </p>
        </div>
      </section>

      <section ref={serviceCardsRef} className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-center font-serif font-light text-3xl mb-2 md:mb-3 text-foreground">
            私たちの視点
          </h2>
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 text-sm text-foreground/60 leading-relaxed space-y-1">
            <p>1. 国内最大手OTAで300施設支援した、専門性。</p>
            <p>2. 多文化国家で培った、グローバル経営戦略。</p>
            <p>3. 日本旅行企画＆世界中で得た、リアルな旅感覚。</p>
            <hr className="border-dotted border-[var(--hairline)] w-1/2 mx-auto my-3" />
            <p className="mt-3 !mb-0">
              ここに、世界中に築いた独自のネットワークを携え、
            </p>
            <p>三つの視点から、あなたの宿を見つめます。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
            {[
              {
                title: 'グローバルOTA運用',
                desc: '77カ国を旅して掴んだ、世界の旅行者が本当に求めるもの。その知見であなたの宿を最適な販路へ。'
              },
              {
                title: 'データドリブン単価最適化',
                desc: '感覚を数値に。適正価格が、最高の利益を呼ぶ。'
              },
              {
                title: '自社予約シフト設計',
                desc: 'リピーターを育み、OTA手数料から卒業する仕組み。'
              },
              {
                title: '多言語ブランド構築',
                desc: '日・英・中、3言語で紡ぐ、世界に響く物語。'
              },
              {
                title: '越境エコシステム',
                desc: 'デスティネーションデザインは、地域との共創へと広がっていく。宿を起点に、まちごと世界とつながっていく。'
              },
            ].map((s, i) => (
              <div
                key={i}
                className="text-center md:text-left p-4 md:p-6"
              >
                <h3 className="font-serif font-light text-lg mb-3 text-foreground">
                  {s.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-2xl mx-auto px-4 md:px-6 text-center border border-hairline p-6 md:p-8">
          <h3 className="font-serif font-light text-2xl text-foreground mb-4">
            では、あなたの宿は、どれくらい伸びるのか。
          </h3>
          <p className="text-sm text-foreground/60 mb-6">
            稼働率とお部屋単価を動かすだけで、3秒でわかります。
          </p>
          {/* ★ ページ内は「宿の伸びしろを測定」のまま維持 */}
          <button
            onClick={openSelector}
            className="bg-[#ABBAA9] text-black font-['Zen_Old_Mincho'] px-6 py-2 text-sm tracking-widest hover:bg-[#B4BC4E] hover:text-white transition-colors"
          >
            宿の伸びしろを測定
          </button>
        </div>
      </section>

      <section
        ref={portfolioSectionRef}
        className="py-16 md:py-24 bg-background"
      >
        <h2 className="text-center font-serif font-light text-3xl mb-12 md:mb-16 text-foreground">
          私たちは、このように宿を見ています
        </h2>

        <div className="relative overflow-x-auto scrollbar-hide px-4 md:px-8">
          <div className="flex space-x-4 md:space-x-8">
            {[
              {
                img: "/images/portfolio/portfolio_1.jpg",
                caption: "数字だけでは見えない、静かなる価値。"
              },
              {
                img: "/images/portfolio/portfolio_2.jpg",
                caption: "世界に開かれた、24時間の窓口。"
              },
              {
                img: "/images/portfolio/portfolio_4.jpg",
                caption: "口コミが、次の予約を育てていく。"
              },
              {
                img: "/images/portfolio/portfolio_5.jpg",
                caption: "地域とともに成長し、還元し合う関係へ。"
              },
              {
                img: "/images/portfolio/portfolio_6.jpg",
                caption: "世界がまだ知らない、日本の美しさ。"
              },
              {
                img: "/images/portfolio/portfolio_7.jpg",
                caption: "いずれ、越境するエコシステムへ。"
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[280px] md:w-[350px] group"
              >
                <img
                  src={item.img}
                  alt={item.caption}
                  className="h-64 md:h-96 w-full object-cover transition-transform duration-1000 group-hover:scale-[0.98] border-0"
                />
                <p className="mt-3 text-sm text-foreground/70 font-serif font-light">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MeaningDesignSection />

      <section
        id="our-method"
        ref={ourMethodSectionRef}
        className="py-16 md:py-24 bg-background relative overflow-hidden"
      >
        <img
          src="/images/illust/illus_1.jpg"
          className="absolute top-20 left-[-20px] md:left-[-40px] w-40 opacity-40 rotate-[-3deg] z-0 hover:opacity-80 transition-opacity duration-1000 border-0"
          alt=""
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        <img
          src="/images/illust/illus_2.jpg"
          className="absolute bottom-40 right-[-15px] md:right-[-30px] w-48 opacity-30 rotate-[2deg] z-0 hover:opacity-80 transition-opacity duration-1000 border-0"
          alt=""
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16 md:mb-24">
            <p className="text-xs tracking-[0.2em] text-accent-rust mb-4">
              OUR METHOD
            </p>
            <h2 className="font-serif font-light text-3xl md:text-5xl text-foreground mb-6">
              私たちは「モノのないデザイン」を届けます。
            </h2>
            <p className="text-sm text-foreground/60 max-w-2xl mx-auto leading-relaxed mb-8 px-2 md:px-0">
              日本各地の宿や地域に眠る価値を再発見し、「日本だけでなく世界中から訪れたくなる目的地」へと再設計する。それが、私たちのデスティネーションデザインです。
            </p>
            <p className="font-['Ogg',_'Times_New_Roman',_serif] font-light text-2xl md:text-4xl text-[#6C6059] tracking-[0.15em] mt-8">
              A Stay Starts a Story
            </p>
          </div>

          <div className="space-y-16 md:space-y-32">
            {[
              {
                number: "01",
                title: "Meaning Design",
                subtitle: "意味の再定義",
                desc: "既存の価値観や前提を根底から覆し、「本来の意味」を再発見して魂を入れるフェーズ。",
                img: "/images/method_meaning.jpg"
              },
              {
                number: "02",
                title: "Innovation Design",
                subtitle: "パラダイムの設計",
                desc: "見出した意味をベースに、全く新しい顧客体験や「届けるべき相手」の枠組みをデザイン。",
                img: "/images/method_innovation.jpg"
              },
              {
                number: "03",
                title: "Business Design",
                subtitle: "収益構造の設計",
                desc: "アイデアで終わらせず、価格設計や販路（直販化）など、確実に稼ぎ続けるビジネスモデルを構築。",
                img: "/images/method_business.jpg"
              },
              {
                number: "04",
                title: "Business Transformation",
                subtitle: "変革の実装",
                desc: "組織、採用体制、システム、顧客体験のすべてを根本から変容させ、現実のエコシステムを動かします。",
                img: "/images/method_transformation.jpg"
              }
            ].map((m, i) => (
              <div
                key={i}
                className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
              >
                <div
                  className={`relative h-48 md:h-96 ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={m.img}
                    className="w-full h-full object-cover shadow-2xl border-0"
                    alt={m.title}
                  />
                  <img
                    src={`/images/illust/illus_${i + 3}.jpg`}
                    className="absolute -bottom-3 -right-3 md:-bottom-6 md:-right-6 w-16 md:w-24 opacity-60 rotate-[4deg] hover:opacity-100 transition-opacity duration-700 z-10 border-0"
                    alt=""
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>

                <div
                  className={`max-w-md mx-auto md:mx-0 ${
                    i % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <p className="text-6xl font-light text-accent-rust/20 mb-4">
                    {m.number}
                  </p>
                  <h3 className="font-serif font-light text-2xl md:text-3xl text-foreground mb-2">
                    {m.title}
                  </h3>
                  <p className="text-xs tracking-[0.2em] text-accent-rust mb-6">
                    {m.subtitle}
                  </p>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background relative overflow-hidden border-t border-hairline">
        <img
          src="/images/illust/illus_5.jpg"
          className="absolute top-1/2 left-[10%] w-36 opacity-30 rotate-[-2deg] z-0 hover:opacity-80 transition-opacity duration-1000 border-0"
          alt=""
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        <img
          src="/images/illust/illus_6.jpg"
          className="absolute top-20 right-[5%] w-44 opacity-25 rotate-[3deg] z-0 hover:opacity-80 transition-opacity duration-1000 border-0"
          alt=""
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16 md:mb-24">
            <p className="text-xs tracking-[0.2em] text-accent-rust mb-4">
              OUR PROCESS
            </p>
            <h2 className="font-serif font-light text-3xl md:text-5xl text-foreground mb-6">
              利益を再投資し、共に成長する。
            </h2>
            <p className="text-sm text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              共に成果を生み出しながら、4つのステップで確実に変革を実装します。
            </p>
          </div>

          <div className="space-y-16 md:space-y-32">
            {[
              {
                step: "Step 1",
                title: "足がかり",
                subtitle: "現場の最適化と利益創出",
                desc: "OTA運用代行や既存事業の運営支援から入り、現場の無駄を省いて即効性のある利益を生み出します。",
                img: "/images/step1_foundation.jpg"
              },
              {
                step: "Step 2",
                title: "攻めの変革",
                subtitle: "Web・ダイレクト戦略の構築",
                desc: "生み出した利益を原資に、自社Webサイト作成。脱下請け・脱OTAを実現し、直接顧客と繋がる強い構造を作ります。",
                img: "/images/step2_offense.jpg"
              },
              {
                step: "Step 3",
                title: "守りの変革",
                subtitle: "HR BPO・組織の再構築",
                desc: "新たなステージに合わせて組織を最適化。人事戦略家（HRBPO）として、無駄な採用費を削り、定着率を高め、盤石な組織を作ります。",
                img: "/images/step3_defense.jpg"
              },
              {
                step: "Step 4",
                title: "プロジェクト完了・自走化",
                subtitle: "顧問パートナーへ",
                desc: "攻めと守りの完璧な動線が完成したらプロジェクト完了。その後もサステナブルな成長を目指し、経営・人事の社外アドバイザーとして共創し続けます。",
                img: "/images/step4_autonomy.jpg"
              }
            ].map((st, i) => (
              <div
                key={i}
                className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
              >
                <div
                  className={`relative h-48 md:h-96 ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={st.img}
                    className="w-full h-full object-cover shadow-2xl border-0"
                    alt={st.title}
                  />
                  {i === 3 && (
                    <img
                      src="/images/illust/illus_7.jpg"
                      className="absolute -top-3 -left-3 md:-top-6 md:-left-6 w-16 md:w-28 opacity-70 rotate-[-6deg] hover:opacity-100 transition-opacity duration-700 z-10 border-0"
                      alt=""
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  )}
                </div>

                <div
                  className={`max-w-md mx-auto md:mx-0 ${
                    i % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <p className="text-sm tracking-[0.2em] text-accent-rust mb-2">
                    {st.step}
                  </p>
                  <h3 className="font-serif font-light text-2xl md:text-3xl text-foreground mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs tracking-[0.2em] text-accent-rust mb-6">
                    {st.subtitle}
                  </p>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ セクション（8項目） */}
      <section className="py-16 md:py-24 bg-background border-t border-hairline">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-xs tracking-[0.2em] text-accent-rust mb-4">
              FAQ
            </p>
            <h2 className="font-serif font-light text-3xl text-foreground">
              よくある質問
            </h2>
          </div>

          <div className="space-y-6 md:space-y-8">
            {[
              {
                q: "OTA運用代行とは具体的にどのようなサービスですか？",
                a: "OTA運用代行とは、楽天トラベル・じゃらん・Booking.com・Agodaなどのオンライン旅行予約サイトの運用を専門家が代行するサービスです。販売戦略の立案、価格調整、在庫管理、ページ改善、口コミ対応、サイトコントローラー操作などを一括で行い、宿泊施設の予約獲得を最大化します。"
              },
              {
                q: "1ヶ月無料トライアルの内容を教えてください。",
                a: "1ヶ月無料トライアルでは、OTA運用代行の基本サービスを無料でご利用いただけます。期間中は、販売戦略のご提案、価格調整、OTAページの改善などを提供いたします。翌月以降の契約義務はなく、1ヶ月のみのご利用も可能です。具体的なご要望がございましたら、お問い合わせフォームよりお送りください。\n\nまた、中長期的に安定した売上・運用・経営の最適化をお考えの企業様には、初月に初期設定を済ませ、その後も継続的にご支援できるよう、OTA領域に限らず順次最善の提案をいたします。\nまずは無料診断をお受けいただき、結果を送信ください（売上診断・採用診断のどちらも無料でご利用いただけます）。"
              },
              {
                q: "海外OTAの運用も可能ですか？",
                a: "はい、Booking.com・Agoda・Trip.com・Traveloka・Expediaなど、主要な海外OTA全てに対応しています。英語対応も可能で、インバウンド集客を強力に支援します。"
              },
              {
                q: "どのような規模の宿泊施設が対象ですか？",
                a: "5室〜100室規模のホテル、旅館、民宿など、幅広い宿泊施設に対応しています。特に、OTA運用に時間や専門知識が不足しがちな中小規模の宿泊施設にご利用いただきやすいよう設計しております。"
              },
              {
                q: "インバウンド対策とは具体的にどんな取り組みですか？",
                a: "海外向けOTAページの作成・見直し、販売戦略の立案に加え、ハラール対応（ムスリムフレンドリー）やESG対応の視点も取り入れてまいります。独自の海外ネットワークを活用し、現地のリアルな声を施策に取り入れてまいります。"
              },
              {
                q: "サイトコントローラーの導入支援も行っていますか？",
                a: "はい、サイトコントローラーの選定から導入、運用までトータルサポートしています。複数OTAの在庫・価格を一元管理し、ダブルブッキング防止と業務効率化を実現します。"
              },
              {
                q: "成果報酬型のプランはありますか？",
                a: "2ヶ月目以降は、予約獲得数や売上向上に連動した成果報酬型プランをご用意しております。具体的な報酬体系は、無料相談時に施設の現状を踏まえてご案内いたします。"
              },
              {
                q: "他社との違いはなんですか？",
                a: "日本最大級のOTA企業や大手人材企業、海外法人の経営経験者などで構成されたチームが、アイデアを出し合いながら貴社を担当いたします。そのため、専任担当者によるOTA運用代行にとどまらず、財務を意識した経営強化を最大の目標として支援いたします。"
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group border-b border-hairline pb-6"
              >
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <span className="font-serif font-light text-lg text-foreground">
                    {faq.q}
                  </span>
                  <span className="text-accent-rust text-2xl group-open:hidden">
                    +
                  </span>
                  <span className="text-accent-rust text-2xl hidden group-open:inline">
                    −
                  </span>
                </summary>
                <p className="mt-4 text-sm text-foreground/60 leading-relaxed whitespace-pre-line">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-background text-center border-t border-hairline relative overflow-hidden">
        <img
          src="/images/illust/illus_1.jpg"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 opacity-20 rotate-[-2deg] z-0 border-0"
          alt=""
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4 md:px-6">
          <h2 className="font-serif font-light text-3xl md:text-4xl text-foreground mb-8">
            まずは、あなたの宿の「眠れる資産」を教えてください。
          </h2>
          <p className="text-sm text-foreground/60 mb-12 leading-relaxed">
            私たちが最初にやることは、無料であなたの宿の可能性を診断することです。リスクはゼロ。そこから、あなたと共に次の一歩を考えます。
          </p>
          <a
            href="https://timerex.net/s/InnBuddy_ESG/386fd946"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#ABBAA9] text-black font-['Zen_Old_Mincho'] px-10 py-4 text-sm tracking-widest hover:bg-[#B4BC4E] hover:text-white transition-colors duration-700"
          >
            お話を聞かせてください
          </a>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <img
              src="/images/breath_4.jpg"
              className="h-36 md:h-48 w-full object-cover border-0"
              alt=""
            />
            <img
              src="/images/breath_5.jpg"
              className="h-36 md:h-48 w-full object-cover border-0"
              alt=""
            />
            <img
              src="/images/breath_6.jpg"
              className="h-36 md:h-48 w-full object-cover border-0"
              alt=""
            />
            <img
              src="/images/breath_7.jpg"
              className="h-36 md:h-48 w-full object-cover border-0"
              alt=""
            />
            <img
              src="/images/breath_8.jpg"
              className="h-36 md:h-48 w-full object-cover border-0"
              alt=""
            />
          </div>
          <p className="text-center mt-6 text-xs text-foreground/50 italic">
            静けさを、資産にする。
          </p>
        </div>
      </section>

      <section className="relative py-16 md:py-32 bg-background overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 h-auto md:h-[600px] flex flex-wrap justify-center items-center gap-3 md:block">
          <img
            src="/images/guest_peace.jpg"
            className="w-[42%] md:w-48 h-48 md:h-64 md:absolute md:top-4 md:left-[28%] md:z-20 md:rotate-[-2deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <img
            src="/images/local_smile.jpg"
            className="w-[42%] md:w-48 h-48 md:h-64 md:absolute md:top-16 md:left-[48%] md:z-10 md:rotate-[1.5deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <img
            src="/images/entrance_night.jpg"
            className="w-[42%] md:w-48 h-48 md:h-64 md:absolute md:top-8 md:left-[62%] md:z-30 md:rotate-[-1deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <img
            src="/images/kids_future.jpg"
            className="w-[42%] md:w-48 h-48 md:h-64 md:absolute md:top-24 md:left-[32%] md:z-0 md:rotate-[2.5deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <img
            src="/images/photo_essay_5.jpg"
            className="w-[42%] md:w-44 h-48 md:h-60 md:absolute md:top-0 md:left-[42%] md:z-15 md:rotate-[-3.5deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <img
            src="/images/photo_essay_6.jpg"
            className="w-[42%] md:w-48 h-48 md:h-64 md:absolute md:top-32 md:left-[52%] md:z-5 md:rotate-[0.5deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <img
            src="/images/photo_essay_7.jpg"
            className="w-[42%] md:w-44 h-48 md:h-60 md:absolute md:top-12 md:left-[22%] md:z-25 md:rotate-[-0.5deg] object-cover border-4 border-white shadow-sm"
            alt=""
          />
          <div className="w-full md:absolute md:top-[65%] md:left-1/2 md:-translate-x-1/2 z-40 bg-background/80 backdrop-blur-sm px-6 md:px-8 py-4 md:py-6 text-center mt-4 md:mt-0">
            <p className="font-serif text-lg md:text-2xl text-center text-foreground">
              この景色は、まだ誰の予約も取っていない。
            </p>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        ref={pricingSectionRef}
        className="py-16 md:py-24 bg-background"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <p className="text-center text-xs tracking-[0.2em] text-accent-rust mb-12 md:mb-16">
            私たちの報酬設計
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                number: "01",
                title: "初月、完全無料",
                desc: "リスクゼロで始めてください。私たちがまず価値を証明します。1ヶ月でOTAの文章見直しなど、全ての基礎設定を準備します。"
              },
              {
                number: "02",
                title: "成果報酬",
                desc: "初月の努力が徐々に成果へと結びつきます。ここから、私たちはあなたの宿の未来に本気で伴走を始めます。"
              },
              {
                number: "03",
                title: "資産の自走化",
                desc: "OTAに頼らずとも選ばれる宿へ。売上の安定化と直接予約の確立に向け、新たな経営資産を共に耕します。"
              },
              {
                number: "04",
                title: "デスティネーションデザインへ。",
                desc: "ここから先には、決まった型がありません。"
              },
            ].map((step, i) => (
              <div
                key={i}
                className="text-center md:text-left relative"
              >
                <div className="text-4xl font-light text-accent-rust/20 mb-4">
                  {step.number}
                </div>
                <h3 className="font-serif font-light text-lg mb-2 text-foreground">
                  {step.title}
                </h3>
                {step.desc && (
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {step.desc}
                  </p>
                )}
              </div>
            ))}
          </div>

          <hr className="border-t border-hairline my-8 md:my-12" />

          <p className="text-center font-serif text-lg md:text-2xl text-foreground leading-relaxed max-w-4xl mx-auto">
            <span className="block">
              宿そのものを『目的地（Destination）』へ。
            </span>
            <span className="block">
              その価値を『共感の届け先（Destination）』へ。
            </span>
            <span className="block">
              二つのDestinationを重ね合わせ、唯一無二のブランドを創り上げます。
            </span>
          </p>
        </div>
      </section>

      <section className="relative py-32 md:py-48 bg-background">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/fog_forest_dawn.png"
            className="w-full h-full object-cover opacity-90 animate-kenburns border-0"
            alt=""
          />
        </div>

        <div className="relative z-10 text-center px-4 md:px-6 max-w-2xl mx-auto">
          <h2 className="font-serif font-light text-3xl md:text-5xl text-white mb-6 md:mb-8 leading-tight whitespace-normal md:whitespace-nowrap">
            あなたの物語を、世界の感動へ。
          </h2>
          <p className="text-white/80 mb-8 md:mb-12 font-sans text-sm md:text-base">
            まずは、御宿の“眠れる資産”を診断するところから。
          </p>
          <button
            onClick={() => setContactFormOpen(true)}
            className="inline-block bg-[#FDF7F5] text-[#515D46] font-['Zen_Old_Mincho'] px-8 md:px-10 py-3 md:py-4 text-sm tracking-widest hover:bg-[#B4BC4E] hover:text-white transition-colors duration-700"
          >
            お問い合わせフォーム
          </button>
          <p className="mt-6 md:mt-8 text-xs text-white/40 tracking-widest">
            InnBuddy — 越境エコシステムの入り口
          </p>
        </div>
      </section>

      {/* 診断入口カード */}
      <section
        ref={diagnosticSectionRef}
        className="py-16 md:py-24 bg-background border-t border-hairline"
      >
        <DiagnosticCards
          onRevenue={openRevenue}
          onHiring={openHiring}
        />
      </section>

      {/* ライブラリ 3カード ＋ 直下にバナー */}
      <section
        id="library"
        className="pt-16 md:pt-24 pb-12 md:pb-16 bg-background border-t border-hairline"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
          <h2 className="font-serif font-light text-3xl md:text-4xl text-foreground mb-4">
            LIBRARY
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
            {/* Journal */}
            <Link
              href="/journal"
              aria-label="Journal：ホテル運営/ブランディングのデジタル専門誌を読む"
              className="group block rounded-[4px] border-2 border-[#E8B93C] bg-[#1c1712] hover:scale-[1.02] transition-transform duration-300 ease-out relative overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src="/images/library/journal_landscape.png"
                  alt="昭和レトロな商店街のイラスト、ホテル運営/ブランディングのジャーナル"
                  className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105 border-0"
                />
              </div>
              <div className="absolute inset-0 bg-[#8A9A7B]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="font-serif font-light text-3xl md:text-4xl text-white tracking-[0.15em]">
                  JOURNAL
                </span>
              </div>
              <div className="px-4 pt-3 pb-2 bg-[#1c1712] border-b-2 border-[#8A9A7B]">
                <h3 className="text-white text-sm leading-relaxed">
                  ホテル運営/ブランディングのデジタル専門誌
                </h3>
              </div>
            </Link>

            {/* Sustainable */}
            <Link
              href="/sustainable"
              aria-label="Sustainable：ホテル・宿のサステナビリティ実践事例を読む"
              className="group block rounded-[4px] border-2 border-[#E8B93C] bg-[#1c1712] hover:scale-[1.02] transition-transform duration-300 ease-out relative overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src="/images/library/sustainable_landscape.png"
                  alt="ホテル・宿のサステナビリティ実践事例"
                  className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105 border-0"
                />
              </div>
              <div className="absolute inset-0 bg-[#8A9A7B]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="font-serif font-light text-3xl md:text-4xl text-white tracking-[0.15em]">
                  SUSTAINABLE
                </span>
              </div>
              <div className="px-4 pt-3 pb-2 bg-[#1c1712] border-b-2 border-[#8A9A7B]">
                <h3 className="text-white text-sm leading-relaxed">
                  ホテル・宿のサステナビリティ実践事例
                </h3>
              </div>
            </Link>

            {/* Inbound */}
            <Link
              href="/inbound"
              aria-label="Inbound：インバウンド戦略マニュアルを見る"
              className="group block rounded-[4px] border-2 border-[#E8B93C] bg-[#1c1712] hover:scale-[1.02] transition-transform duration-300 ease-out relative overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src="/images/library/inbound_landscape.png"
                  alt="インバウンド戦略マニュアル"
                  className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105 border-0"
                />
              </div>
              <div className="absolute inset-0 bg-[#8A9A7B]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="font-serif font-light text-3xl md:text-4xl text-white tracking-[0.15em]">
                  INBOUND
                </span>
              </div>
              <div className="px-4 pt-3 pb-2 bg-[#1c1712] border-b-2 border-[#8A9A7B]">
                <h3 className="text-white text-sm leading-relaxed">
                  インバウンド戦略マニュアル
                </h3>
                <div className="border-b-2 border-[#8A9A7B] my-2 -mx-4" />
              </div>
            </Link>
          </div>

          {/* 3枚カードの直下にバナーを配置 */}
          <LibraryVan href="/library" />
        </div>
      </section>

      {/* 右下の固定ボタン（宿の伸びしろを測定） */}
      <FloatingCta
        onDiagnosticClick={openSelector}
        visible={floatingVisible}
      />

      {/* 診断選択モーダル */}
      <DiagnosticSelectorModal
        isOpen={selectorOpen}
        onClose={closeSelector}
        onSelectRevenue={openRevenue}
        onSelectHiring={openHiring}
      />

      <RevenueDiagnosticModal
        isOpen={revenueOpen}
        onClose={() => setRevenueOpen(false)}
      />

      <HiringDiagnosticModal
        isOpen={hiringOpen}
        onClose={() => setHiringOpen(false)}
      />

      <ContactFormModal
        isOpen={contactFormOpen}
        onClose={() => setContactFormOpen(false)}
      />

      {/* サイドバナー：クリックすると /ota に直接遷移 */}
      <FloatingOtaBanner
        onClick={() => router.push('/ota')}
        visible={bannerVisible}
      />

      {/* ==================== Footer ==================== */}
      <footer className="bg-black text-white">
        <div className="max-w-5xl mx-auto px-6 py-10 md:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link
              href="/"
              className="font-serif text-xl tracking-[0.08em] text-white hover:opacity-70 transition-opacity"
            >
              InnBuddy
            </Link>

            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-8 text-xs tracking-widest">
              <Link
                href="/team"
                className="text-white/70 hover:text-white transition-colors"
              >
                運営チームについて
              </Link>

              <Link
                href="/library"
                className="text-white/70 hover:text-white transition-colors"
              >
                Library
              </Link>

              <Link
                href="/ota"
                className="text-white/70 hover:text-white transition-colors"
              >
                OTA収益UP
              </Link>

              <Link
                href="/halal"
                className="text-white/70 hover:text-white transition-colors"
              >
                ハラル対応マニュアル
              </Link>

              <Link
                href="/inbound"
                className="text-white/70 hover:text-white transition-colors"
              >
                インバウンド集客・戦略
              </Link>

              {/* ★ フッターのみ「OTA無料診断」に変更 */}
              <button
                type="button"
                onClick={openSelector}
                className="text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                OTA無料診断
              </button>

              <Link
                href="/contact"
                className="text-white/70 hover:text-white transition-colors"
              >
                お問い合わせ
              </Link>
            </nav>
          </div>

          <div className="border-t border-white/10 mt-8 pt-5 text-center">
            <p className="text-[10px] tracking-widest text-white/40">
              © 2026 InnBuddy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
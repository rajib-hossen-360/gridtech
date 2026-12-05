import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  RefreshCw,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { favoriteFilterTabs, popularCategories } from '@/data/categories';
import { productsCatalog } from '@/data/catalog';
import { customerStories } from '@/data/reviewsAndStories';
import { DeviceVisual, VisualAngle } from '@/components/DeviceVisual';
import { ProductCarousel } from '@/components/ProductCarousel';
import { PressLogosStrip, TrustpilotLogo, TrustpilotStars } from '@/components/ReebeloMarks';
import { TrustBannerCard } from '@/components/TrustBannerCard';
import { CustomerStory, ProductCatalogItem, RouteState } from '@/types/store';

interface HomePageProps {
  onNavigate: (route: RouteState) => void;
}

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetSlug: string;
  theme: 'mint' | 'dark' | 'soft-blue' | 'soft-mint';
  visualAngle: VisualAngle;
  imageUrl: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-phones',
    title: 'Premium Smartphones.\nBetter Prices.',
    subtitle: 'Expertly refurbished, quality guaranteed, with savings up to 70% less than new.',
    ctaLabel: 'Shop Now',
    targetSlug: 'apple-iphone',
    theme: 'mint',
    visualAngle: 'hero-phones',
    imageUrl: 'https://edge.reebelo.com/images/homepage/banner/v2/smartphones-desktop.png',
  },
  {
    id: 'slide-cyber-week',
    title: 'Cyber Week Sale.\nUp to 70% Off Tech.',
    subtitle: 'Limited-time markdowns across certified iPhones, MacBooks, iPads, and gaming.',
    ctaLabel: 'Shop Cyber Week',
    targetSlug: 'hot-deals',
    theme: 'dark',
    visualAngle: 'hero-phones',
    imageUrl: 'https://edge.reebelo.com/images/themes/cyber-monday-2026/hero-desktop-right.png',
  },
  {
    id: 'slide-laptops',
    title: 'Refurbished Laptops\nBuilt to Perform.',
    subtitle: 'Expertly refurbished MacBook Air & Pro picks up to 70% off retail.',
    ctaLabel: 'Shop Laptops',
    targetSlug: 'laptops',
    theme: 'soft-blue',
    visualAngle: 'hero-laptops',
    imageUrl: 'https://edge.reebelo.com/images/homepage/banner/laptops-desktop.png',
  },
  {
    id: 'slide-ipads',
    title: 'Refurbished iPads\nfor Every Workflow.',
    subtitle: 'On the go or on the fly — certified tablets ready for work, study, and play.',
    ctaLabel: 'Shop Tablets',
    targetSlug: 'tablets',
    theme: 'mint',
    visualAngle: 'hero-ipads',
    imageUrl: 'https://edge.reebelo.com/images/homepage/banner/ipads-desktop.png',
  },
  {
    id: 'slide-watches',
    title: 'Refurbished Smartwatches.\nMove Smarter.',
    subtitle: 'Smarter moves, sleeker looks — refurbished smartwatches that keep up and stand out.',
    ctaLabel: 'Shop Watches',
    targetSlug: 'smartwatches',
    theme: 'soft-mint',
    visualAngle: 'hero-watches',
    imageUrl: 'https://edge.reebelo.com/images/homepage/banner/v2/smartwatches-desktop.png',
  },
  {
    id: 'slide-home',
    title: 'Refurbished Home &\nKitchen Essentials.',
    subtitle: 'From coffee brewers to robot vacuums, save big on refreshed home tech.',
    ctaLabel: 'Shop Home',
    targetSlug: 'home',
    theme: 'mint',
    visualAngle: 'hero-home',
    imageUrl: 'https://edge.reebelo.com/images/homepage/banner/v2/kitchen-desktop.png',
  },
];

function getProductsForFavoriteTab(tab: string): ProductCatalogItem[] {
  const lower = tab.toLowerCase();
  const matched = productsCatalog.filter(
    (p) =>
      p.collectionSlugs.includes(lower) ||
      p.categorySlug === lower ||
      (lower === 'smartphones' && (p.categorySlug === 'apple-iphone' || p.categorySlug === 'samsung-phones'))
  );
  if (matched.length >= 4) return matched;
  return [...matched, ...productsCatalog.filter((p) => !matched.includes(p))].slice(0, 6);
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroHovered, setHeroHovered] = useState(false);
  const [activeFavTab, setActiveFavTab] = useState('Smartphones');
  const [countdownSeconds, setCountdownSeconds] = useState(4 * 3600 + 2 * 60 + 6);
  const [activeStory, setActiveStory] = useState<CustomerStory | null>(null);
  const storyDialogRef = useRef<HTMLDialogElement>(null);

  // Auto-advance hero unless hovered or reduced-motion preferred
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || heroHovered) return;
    const timer = window.setInterval(() => {
      setHeroIndex((curr) => (curr + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [heroHovered]);

  // Live Cyber Week countdown timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdownSeconds((sec) => (sec > 0 ? sec - 1 : 4 * 3600 + 59 * 60));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Open story modal cleanly via native showModal()
  useEffect(() => {
    const dialog = storyDialogRef.current;
    if (!dialog) return;
    if (activeStory && !dialog.open) {
      dialog.showModal();
    } else if (!activeStory && dialog.open) {
      dialog.close();
    }
  }, [activeStory]);

  const hrs = String(Math.floor(countdownSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((countdownSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(countdownSeconds % 60).padStart(2, '0');

  const currentSlide = HERO_SLIDES[heroIndex];
  const favoriteProducts = getProductsForFavoriteTab(activeFavTab);
  const topDeals = productsCatalog.filter((p) => p.badge || p.discountPercent >= 35).slice(0, 8);
  const homeShelf = productsCatalog.filter((p) => p.collectionSlugs.includes('home'));
  const gamingShelf = productsCatalog.filter((p) => p.collectionSlugs.includes('gaming'));
  const sportsShelf = productsCatalog.filter((p) => p.collectionSlugs.includes('sports'));
  const toolsShelf = productsCatalog.filter((p) => p.collectionSlugs.includes('tools'));
  const fashionShelf = productsCatalog.filter((p) => p.collectionSlugs.includes('fashion'));

  const isDarkSlide = currentSlide.theme === 'dark';
  const heroBgClass = isDarkSlide
    ? 'bg-gradient-to-r from-[#0B2123] via-[#1F2323] to-[#132C2E] text-white'
    : currentSlide.theme === 'soft-blue'
    ? 'bg-gradient-to-r from-[#B8EFFF] via-[#C6F4FF] to-[#98F6FB] text-[#1F2323]'
    : 'reebelo-hero-mint text-[#1F2323]';

  return (
    <div>
      {/* 1. Hero Banner Carousel */}
      <section
        aria-roledescription="carousel"
        aria-label="Featured offers"
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
        className={`relative overflow-hidden ${heroBgClass}`}
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-6 px-12 py-8 sm:px-14 md:grid-cols-[1.05fr_0.95fr] md:py-10 lg:px-16">
          <div className="relative z-10 max-w-[490px]">
            <h1
              className={`whitespace-pre-line text-2xl font-bold leading-[1.15] tracking-[-0.02em] sm:text-3xl lg:text-[38px] ${
                isDarkSlide ? 'text-white' : 'text-[#1F2323]'
              }`}
            >
              {currentSlide.title}
            </h1>
            <p
              className={`mt-3 text-sm leading-relaxed sm:text-[15px] ${
                isDarkSlide ? 'text-gray-200' : 'text-[#1F2323]/85'
              }`}
            >
              {currentSlide.subtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collection', slug: currentSlide.targetSlug })}
              className={`mt-6 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold ${
                isDarkSlide
                  ? 'bg-[#98F6FB] text-[#1F2323] hover:bg-[#92FAD5]'
                  : 'bg-[#1F2323] text-white hover:bg-black'
              }`}
            >
              {currentSlide.ctaLabel}
            </button>
          </div>

          <div className="mx-auto flex h-[190px] w-full max-w-[440px] items-center justify-center sm:h-[245px]">
            <DeviceVisual
              shape="iphone-modern"
              imageUrl={currentSlide.imageUrl}
              angle={currentSlide.visualAngle}
              highPriority={heroIndex === 0}
              lazy={false}
              blendMultiply={false}
              alt={`${currentSlide.title.replace('\n', ' ')} showcase`}
            />
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={() => setHeroIndex((curr) => (curr - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous hero slide"
          style={{ touchAction: 'manipulation' }}
          className={`absolute left-1.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full sm:left-3 ${
            isDarkSlide
              ? 'text-white hover:bg-white/15'
              : 'text-[#1F2323] hover:bg-black/10'
          }`}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setHeroIndex((curr) => (curr + 1) % HERO_SLIDES.length)}
          aria-label="Next hero slide"
          style={{ touchAction: 'manipulation' }}
          className={`absolute right-1.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full sm:right-3 ${
            isDarkSlide
              ? 'text-white hover:bg-white/15'
              : 'text-[#1F2323] hover:bg-black/10'
          }`}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>

        {/* Slide Indicator Dots */}
        <nav
          aria-label="Choose a hero slide"
          className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === heroIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${slide.title.replace('\n', ' ')}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => setHeroIndex(idx)}
                className="flex h-6 items-center justify-center px-0.5"
              >
                <span
                  className={`block rounded-full transition-all ${
                    active
                      ? `h-2.5 w-6 ${
                          currentSlide.theme === 'dark' ? 'bg-[#98F6FB]' : 'bg-[#1F2323]'
                        } ring-1 ring-black/20`
                      : `h-2 w-2 ${
                          currentSlide.theme === 'dark' ? 'bg-white/40' : 'bg-[#1F2323]/30'
                        }`
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <p className="visually-hidden" role="status" aria-live="polite">
          Slide {heroIndex + 1} of {HERO_SLIDES.length}: {currentSlide.title.replace('\n', ' ')}
        </p>
      </section>

      {/* 2. Trust & Benefits Strip */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-3 px-4 py-3 text-xs text-[#1F2323] sm:px-6 lg:flex-row lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck size={16} className="text-[#1F2323]" aria-hidden="true" />
              <span>12-Month Warranty</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Truck size={16} className="text-[#1F2323]" aria-hidden="true" />
              <span>Free Delivery</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <RefreshCw size={15} className="text-[#1F2323]" aria-hidden="true" />
              <span>30-Day Trial</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <TrustpilotStars boxSize="sm" />
            <span>
              <strong className="font-bold">4.7</strong> out of 5 based on{' '}
              <strong className="font-bold">101,544 reviews</strong>
            </span>
            <TrustpilotLogo compact />
          </div>
        </div>
      </div>

      {/* 3. Popular Categories (7x2 Circular Grid) */}
      <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-lg font-bold tracking-[-0.015em] text-[#1F2323] md:text-xl">
          Popular Categories
        </h2>

        <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5 lg:grid-cols-7">
          {popularCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onNavigate({ page: 'collection', slug: cat.slug })}
              className="group flex flex-col items-center text-center"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#98F6FB]/45 p-2 transition duration-200 group-hover:scale-105 group-hover:bg-[#98F6FB]/75 sm:h-28 sm:w-28">
                <div className="h-[82px] w-[82px] transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-[96px] sm:w-[96px]">
                  <DeviceVisual
                    shape={cat.shape}
                    imageUrl={cat.imageUrl}
                    blendMultiply={false}
                    alt={cat.label}
                  />
                </div>
              </div>
              <h3 className="mt-3 w-full text-center text-[13px] font-medium text-[#1F2323] group-hover:underline sm:text-sm">
                {cat.label}
              </h3>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Customer Favorites (9 Filter Pill Tabs + Horizontal Carousel) */}
      <section className="mx-auto max-w-[1320px] px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mb-3.5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold tracking-[-0.015em] text-[#1F2323] md:text-xl">
            Customer Favorites
          </h2>
          <button
            type="button"
            onClick={() =>
              onNavigate({
                page: 'collection',
                slug: activeFavTab.toLowerCase(),
              })
            }
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2323] hover:underline"
          >
            <span>See all</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Filter customer favorites by category">
          {favoriteFilterTabs.map((tab) => {
            const active = activeFavTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFavTab(tab)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition sm:text-[13px] ${
                  active
                    ? 'border-[#1F2323] bg-[#1F2323] text-white'
                    : 'border-gray-400 bg-white text-[#1F2323] hover:border-[#1F2323]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </section>

      <ProductCarousel
        title="Customer Favorites"
        products={favoriteProducts}
        seeAllSlug={activeFavTab.toLowerCase()}
        onNavigate={onNavigate}
        hideTitleRow
      />

      {/* 5. Today's Top Deals (Dark Countdown Banner + Deal Carousel) */}
      <section className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-3.5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold tracking-[-0.015em] text-[#1F2323] md:text-xl">
            Today&apos;s Top Deals
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collection', slug: 'hot-deals' })}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2323] hover:underline"
          >
            <span>See all</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-[#1F2323] px-6 py-7 text-center text-white">
          {/* Decorative Corner Product Visuals */}
          <div className="pointer-events-none absolute -left-3 -top-3 hidden h-28 w-28 overflow-hidden rounded-xl bg-white/95 p-2 opacity-90 sm:block">
            <DeviceVisual
              shape="audio-buds"
              imageUrl="https://cdn.reebelo.com/pim/products/P-APPLEAIRPODSPRO/WHI-image-0.jpg"
            />
          </div>
          <div className="pointer-events-none absolute -bottom-4 left-4 hidden h-28 w-28 rotate-[12deg] overflow-hidden rounded-xl bg-white/95 p-2 opacity-90 md:block">
            <DeviceVisual
              shape="iphone-modern"
              imageUrl="https://cdn.reebelo.com/pim/products/P-IPHONE15/PIN-image-0.jpg"
            />
          </div>
          <div className="pointer-events-none absolute -right-2 -top-2 hidden h-28 w-36 -rotate-12 overflow-hidden rounded-xl bg-white/95 p-2 opacity-90 sm:block">
            <DeviceVisual
              shape="console-switch"
              imageUrl="https://cdn.reebelo.com/pim/products/P-NINTENDOSWITCHWITHNEONBLUEANDNEONREDJOYCON/MUL-image-0.jpg"
            />
          </div>
          <div className="pointer-events-none absolute -bottom-3 right-6 hidden h-24 w-24 rotate-12 overflow-hidden rounded-xl bg-white/95 p-2 opacity-90 md:block">
            <DeviceVisual
              shape="watch"
              imageUrl="https://cdn.reebelo.com/pim/products/P-APPLEWATCHSERIES9/MID-ALU-SBA-MID-image-0.jpg"
            />
          </div>

          {/* Center Curved SVG Title + Timer + CTA */}
          <div className="relative z-10 flex flex-col items-center">
            <svg viewBox="0 0 280 54" className="h-12 w-64" aria-hidden="true">
              <defs>
                <path id="saveArc" d="M 18 46 Q 140 8 262 46" />
              </defs>
              <text
                fill="#98F6FB"
                fontSize="24"
                fontWeight="800"
                letterSpacing="1"
              >
                <textPath href="#saveArc" startOffset="50%" textAnchor="middle">
                  SAVE UP TO 70%
                </textPath>
              </text>
            </svg>
            <p className="text-sm font-medium text-gray-200">Cyber Week Deals</p>
            <p
              className="mt-1 font-mono text-2xl font-extrabold tracking-widest text-white"
              aria-label={`Deal countdown: ${hrs} hours ${mins} minutes ${secs} seconds`}
            >
              {hrs} : {mins} : {secs}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collection', slug: 'hot-deals' })}
              className="mt-4 rounded-md bg-white px-6 py-2.5 text-xs font-bold text-[#1F2323] transition hover:bg-[#98F6FB]"
            >
              Shop all Deals
            </button>
          </div>
        </div>
      </section>

      <ProductCarousel
        title="Today's Top Deals"
        products={topDeals}
        seeAllSlug="hot-deals"
        onNavigate={onNavigate}
        hideTitleRow
      />

      {/* 6. Premium Refurbished. Trusted Quality. Banner */}
      <TrustBannerCard />

      {/* 7. Home & Gaming Carousels */}
      <ProductCarousel
        title="Home"
        products={homeShelf}
        seeAllSlug="home"
        onNavigate={onNavigate}
      />

      <ProductCarousel
        title="Gaming"
        products={gamingShelf}
        seeAllSlug="gaming"
        onNavigate={onNavigate}
      />

      {/* 8. Join the Circular Economy (Video Story Cards) */}
      <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-lg font-bold tracking-[-0.015em] text-[#1F2323] md:text-xl">
          Join the Circular Economy
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Fuel your passions with good tech. See how people around the world are giving a new life to refurbished tech with Reebelo.
        </p>

        <div className="carousel-track mt-4 gap-3.5 pb-1">
          {customerStories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStory(story)}
              style={{ backgroundColor: story.tone }}
              className="group relative aspect-[3/4] w-[220px] shrink-0 snap-start overflow-hidden rounded-xl text-left shadow-sm sm:w-[250px]"
            >
              {story.image && (
                <img
                  src={story.image}
                  alt={`${story.author} sharing story: ${story.caption}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20" />

              {/* Play Button */}
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1F2323] shadow-lg transition-transform duration-200 group-hover:scale-110">
                <Play size={22} className="ml-0.5 fill-[#1F2323]" aria-hidden="true" />
              </span>

              {/* Story Overlay Text */}
              <div className="absolute inset-x-3 bottom-4 text-center">
                <span className="inline-block rounded-md bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {story.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 9. Sports, Tools, Fashion Carousels */}
      <ProductCarousel
        title="Sports"
        products={sportsShelf}
        seeAllSlug="sports"
        onNavigate={onNavigate}
      />

      <ProductCarousel
        title="Tools"
        products={toolsShelf}
        seeAllSlug="tools"
        onNavigate={onNavigate}
      />

      <ProductCarousel
        title="Fashion"
        products={fashionShelf}
        seeAllSlug="fashion"
        onNavigate={onNavigate}
      />

      {/* 10. Press / Media Logos Strip */}
      <PressLogosStrip />

      {/* Customer Story Video Modal (<dialog>) */}
      <dialog
        ref={storyDialogRef}
        className="CenterModal"
        aria-labelledby="story-modal-title"
        onCancel={(e) => {
          e.preventDefault();
          setActiveStory(null);
        }}
        onClick={(e) => {
          if (e.target === storyDialogRef.current) setActiveStory(null);
        }}
      >
        {activeStory && (
          <div className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
              <div>
                <h1 id="story-modal-title" className="text-base font-bold text-[#1F2323]">
                  {activeStory.author} • {activeStory.location}
                </h1>
                <p className="text-xs text-gray-500">{activeStory.handle}</p>
              </div>
              <button
                type="button"
                autoFocus
                aria-label="Close customer story"
                onClick={() => setActiveStory(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-[#1F2323] hover:bg-gray-200"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5">
              <div className="mb-4 flex items-center justify-between rounded-xl bg-[#98F6FB]/30 px-4 py-2.5 text-xs font-bold text-[#1F2323]">
                <span>{activeStory.device}</span>
                <span className="text-[#008A5E]">{activeStory.savedAmount}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#1F2323]">&ldquo;{activeStory.quote}&rdquo;</p>
              <button
                type="button"
                onClick={() => {
                  const pid = activeStory.productId;
                  setActiveStory(null);
                  onNavigate({ page: 'product', id: pid });
                }}
                className="mt-5 w-full rounded-md bg-[#1F2323] py-3 text-sm font-bold text-white hover:bg-black"
              >
                Shop {activeStory.device.split('+')[0].trim()}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

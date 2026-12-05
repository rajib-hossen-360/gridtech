import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BatteryCharging,
  Check,
  ChevronRight,
  Cpu,
  Flame,
  Info,
  Maximize2,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import {
  accessoriesCatalog,
  computeVariantPrice,
  formatSplitPrice,
  productsCatalog,
} from '@/data/catalog';
import { defaultReviews } from '@/data/reviewsAndStories';
import { DeviceVisual } from '@/components/DeviceVisual';
import { ProductCarousel } from '@/components/ProductCarousel';
import {
  GridtechCertifiedBadge,
  TrustpilotLogo,
  TrustpilotStars,
  UsFlagIcon,
} from '@/components/ReebeloMarks';
import { TrustBannerCard } from '@/components/TrustBannerCard';
import {
  AccessoryItem,
  BatteryOption,
  CartItem,
  ConditionGrade,
  RouteState,
} from '@/types/store';

interface ProductDetailPageProps {
  productId: string;
  initialStorage?: string;
  initialColor?: string;
  initialCondition?: ConditionGrade;
  initialBattery?: BatteryOption;
  onAddToCart: (item: CartItem, redirectToAccessories: boolean) => void;
  onNavigate: (route: RouteState) => void;
}

const CONDITION_DETAILS: Record<
  ConditionGrade,
  {
    screen: string;
    body: string;
    battery: string;
    summary: string;
  }
> = {
  Good: {
    screen: 'Micro-scratches (invisible when on)',
    body: 'Visible scratches',
    battery: 'Tested for reliable daily use',
    summary:
      'May have visible signs of cosmetic damage (scratches, scuffs, or other) on the screen and/or body from 12 inches away. Fully tested with guaranteed functionality.',
  },
  'Very Good': {
    screen: 'Light micro-scratches (invisible when on)',
    body: 'Light scratches',
    battery: 'Tested for reliable daily use',
    summary:
      'Minimal signs of wear. Screen shows no scratches when lit, and minor hairline marks on the frame are faint at 12 inches.',
  },
  'Like New': {
    screen: 'Flawless glass',
    body: 'Virtually spotless exterior',
    battery: 'Peak capacity verified',
    summary:
      'Looks pristine and nearly indistinguishable from brand new at arm’s length. Professionally inspected across 40+ quality checkpoints.',
  },
};

export function ProductDetailPage({
  productId,
  initialStorage,
  initialColor,
  initialCondition,
  initialBattery,
  onAddToCart,
  onNavigate,
}: ProductDetailPageProps) {
  const product = useMemo(
    () => productsCatalog.find((p) => p.id === productId) ?? productsCatalog[2],
    [productId]
  );

  const [selectedStorage, setSelectedStorage] = useState(
    initialStorage || product.defaultStorage
  );
  const [selectedColor, setSelectedColor] = useState(initialColor || product.defaultColor);
  const [selectedCondition, setSelectedCondition] = useState<ConditionGrade>(
    initialCondition || product.defaultCondition
  );
  const [selectedBattery, setSelectedBattery] = useState<BatteryOption>(
    initialBattery || product.defaultBattery
  );
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [addProtection, setAddProtection] = useState(false);
  const [tradeInModel, setTradeInModel] = useState<string | null>(null);
  const [tradeInCredit, setTradeInCredit] = useState(0);
  const [conditionDrawerOpen, setConditionDrawerOpen] = useState(false);
  const [conditionTab, setConditionTab] = useState<ConditionGrade>('Good');
  const [tradeInModalOpen, setTradeInModalOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const buyBoxRef = useRef<HTMLDivElement>(null);
  const conditionDialogRef = useRef<HTMLDialogElement>(null);
  const tradeInDialogRef = useRef<HTMLDialogElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setSelectedStorage(initialStorage || product.defaultStorage);
    setSelectedColor(initialColor || product.defaultColor);
    setSelectedCondition(initialCondition || product.defaultCondition);
    setSelectedBattery(initialBattery || product.defaultBattery);
    setActiveGalleryIndex(0);
    setAddProtection(false);
    setTradeInModel(null);
    setTradeInCredit(0);
  }, [product, initialStorage, initialColor, initialCondition, initialBattery]);

  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = conditionDialogRef.current;
    if (!dialog) return;
    if (conditionDrawerOpen && !dialog.open) {
      setConditionTab(selectedCondition);
      dialog.showModal();
    } else if (!conditionDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [conditionDrawerOpen, selectedCondition]);

  useEffect(() => {
    const dialog = tradeInDialogRef.current;
    if (!dialog) return;
    if (tradeInModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!tradeInModalOpen && dialog.open) {
      dialog.close();
    }
  }, [tradeInModalOpen]);

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];
  const activeColorImage = activeColorObj?.imageUrl || product.imageUrl;
  const galleryImages =
    activeColorObj?.galleryUrls?.length
      ? activeColorObj.galleryUrls
      : selectedColor === product.defaultColor && product.galleryUrls?.length
      ? product.galleryUrls
      : [activeColorImage];
  const currentMainImage = galleryImages[activeGalleryIndex] || activeColorImage;

  const currentPrice = computeVariantPrice(
    product.price,
    product.storages,
    selectedStorage,
    selectedCondition,
    selectedBattery
  );
  const savingsAmount = Math.max(0, Number((product.newPrice - currentPrice).toFixed(2)));
  const priceSplit = formatSplitPrice(currentPrice);
  const monthlySplit = (currentPrice / 10.47).toFixed(2);
  const variantSummary = [
    selectedStorage,
    product.simSlot,
    selectedColor,
    selectedCondition,
    selectedBattery,
  ]
    .filter(Boolean)
    .join(' - ');

  const handlePrimaryAddToCart = () => {
    const skuKey = `${product.id}-${selectedStorage}-${selectedColor}-${selectedCondition}-${selectedBattery}`;
    onAddToCart(
      {
        skuKey,
        productId: product.id,
        title: `${product.modelName} - Unlocked`,
        subtitle: variantSummary,
        price: currentPrice,
        newPrice: product.newPrice,
        shape: product.shape,
        imageUrl: activeColorImage,
        colorHex: activeColorObj?.hex ?? '#1F2323',
        deliveryEstimate: product.deliveryEstimate,
        quantity: 1,
        protectionAdded: addProtection,
        protectionPrice: product.protectionPrice,
        tradeInCredit: tradeInCredit > 0 ? tradeInCredit : undefined,
        tradeInDeviceName: tradeInModel ?? undefined,
      },
      true
    );
  };

  const handleQuickAddAccessory = (acc: AccessoryItem) => {
    onAddToCart(
      {
        skuKey: `acc-${acc.id}`,
        productId: acc.id,
        title: acc.title,
        subtitle: 'Brand New Accessory',
        price: acc.price,
        newPrice: acc.price,
        shape: acc.shape,
        imageUrl: acc.imageUrl,
        colorHex: '#1F2323',
        deliveryEstimate: 'FREE Delivery Dec 8 - 9',
        quantity: 1,
        protectionAdded: false,
        protectionPrice: 0,
        isAccessory: true,
      },
      false
    );
  };

  const youMayAlsoLike = productsCatalog.filter((p) => p.id !== product.id).slice(0, 8);
  const moreFromBrand = productsCatalog.filter(
    (p) => p.brand === product.brand && p.id !== product.id
  );

  const condInfo = CONDITION_DETAILS[selectedCondition];

  return (
    <div className="pb-12">
      {/* Sticky Top Buy Bar when scrolling past main buy box */}
      {showStickyBar && (
        <div className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white shadow-md">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <div className="h-11 w-11 shrink-0 rounded-md border border-gray-100 bg-white p-1">
                <DeviceVisual
                  shape={product.shape}
                  imageUrl={activeColorImage}
                  colorHex={activeColorObj?.hex}
                  secondaryHex={activeColorObj?.secondaryHex}
                  lazy={false}
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#1F2323]">
                  {product.modelName} - Unlocked
                </p>
                <p className="truncate text-xs text-gray-500">{variantSummary}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <div className="hidden text-right sm:block">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[11px] text-gray-500 underline">before trade-in</span>
                  <span className="text-lg font-bold text-[#1F2323]">
                    ${priceSplit.whole}
                    <sup className="text-[10px]">.{priceSplit.cents}</sup>
                  </span>
                </div>
                {savingsAmount > 0 && (
                  <span className="inline-block rounded bg-[#00B67A]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#008A5E]">
                    Save ${savingsAmount.toFixed(2)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handlePrimaryAddToCart}
                className="rounded-md bg-[#1F2323] px-6 py-3 text-sm font-bold text-white transition hover:bg-black"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1320px] px-4 pt-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
          <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:underline">
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collection', slug: 'electronics' })}
            className="hover:underline"
          >
            Electronics
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collection', slug: product.categorySlug })}
            className="capitalize hover:underline"
          >
            {product.categorySlug.replace('-', ' ')}
          </button>
          <span>/</span>
          <span className="font-semibold text-[#1F2323]">{product.modelName}</span>
        </nav>

        {/* Main 2-Column PDP Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          {/* LEFT COLUMN: Gallery + 40+ Points Inspection */}
          <div className="lg:sticky lg:top-[128px]">
            <div className="relative rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
              {/* Certified Badge Top Right */}
              <div className="absolute right-5 top-5 z-10">
                <GridtechCertifiedBadge />
              </div>

              <div className="flex flex-col-reverse gap-4 sm:flex-row">
                {/* Vertical Thumbnails */}
                <div className="flex gap-2 overflow-x-auto sm:w-16 sm:flex-col">
                  {galleryImages.map((imgUrl, idx) => {
                    const active = activeGalleryIndex === idx;
                    return (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setActiveGalleryIndex(idx)}
                        aria-label={`View gallery photo ${idx + 1}`}
                        className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border p-1 transition ${
                          active
                            ? 'border-[#1F2323] ring-1 ring-[#1F2323]'
                            : 'border-gray-200 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <DeviceVisual
                          shape={product.shape}
                          imageUrl={imgUrl}
                          colorHex={activeColorObj?.hex}
                          secondaryHex={activeColorObj?.secondaryHex}
                          lazy={false}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Main Showcase Frame */}
                <div className="flex min-h-[300px] flex-1 items-center justify-center sm:min-h-[380px]">
                  <div className="h-[280px] w-[320px] sm:h-[340px] sm:w-[360px]">
                    <DeviceVisual
                      shape={product.shape}
                      imageUrl={currentMainImage}
                      colorHex={activeColorObj?.hex}
                      secondaryHex={activeColorObj?.secondaryHex}
                      lazy={false}
                      highPriority
                      alt={`${product.modelName} in ${selectedColor} (view ${activeGalleryIndex + 1})`}
                    />
                  </div>
                </div>
              </div>

              {/* 40+ Points of Inspection Footer Strip */}
              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="mb-2.5 text-xs font-medium text-gray-700">
                  Professionally restored with 40+ points of inspection
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: <Check size={13} />, text: '100% Functional' },
                    { icon: <BatteryCharging size={13} />, text: 'Battery Health' },
                    { icon: <Smartphone size={13} />, text: 'Screen & Display' },
                    { icon: <Sparkles size={13} />, text: 'Touch Responsiveness' },
                  ].map((chip) => (
                    <span
                      key={chip.text}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-[#F9F9F9] px-3 py-1.5 text-[11px] font-medium text-[#1F2323]"
                    >
                      {chip.icon}
                      <span>{chip.text}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Buy Box + Configurator */}
          <div>
            {/* Top Promo Badges Row */}
            <div className="mb-2 flex flex-wrap items-center justify-end gap-2">
              {product.badge === 'Flash Sale' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF0F1] px-2.5 py-1 text-[11px] font-bold text-[#E20A45]">
                  <Flame size={12} className="fill-[#E20A45]" />
                  Flash Sale
                </span>
              )}
            </div>

            {/* Primary Buy Box Card */}
            <div
              ref={buyBoxRef}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="inline-flex items-center gap-1.5 text-xl font-bold text-[#1F2323] sm:text-[22px]">
                    <span>{product.modelName} - Unlocked</span>
                    <Info size={16} className="text-gray-400" aria-hidden="true" />
                  </h1>
                  <p className="mt-1 text-xs font-medium text-gray-600">{variantSummary}</p>
                  <button
                    type="button"
                    onClick={() => reviewsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-[#1F2323] hover:underline"
                  >
                    <TrustpilotStars boxSize="sm" />
                    <span className="font-bold">{product.rating}</span>
                    <span className="underline">({product.reviewCount} reviews)</span>
                  </button>
                </div>

                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span className="text-[11px] text-gray-500 underline">before trade-in</span>
                    <span className="text-2xl font-bold tracking-tight text-[#1F2323]">
                      ${priceSplit.whole}
                      <sup className="text-xs font-bold" style={{ top: '-0.4em' }}>
                        .{priceSplit.cents}
                      </sup>
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-end gap-2 text-xs">
                    <span className="text-gray-400 line-through">
                      new ${product.newPrice.toFixed(2)}
                    </span>
                    {savingsAmount > 0 && (
                      <span className="rounded bg-[#E6F8F1] px-2 py-0.5 text-[11px] font-bold text-[#008A5E]">
                        Save ${savingsAmount.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex justify-end">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#FEF0F1] px-2.5 py-1 text-[11px] font-bold text-[#E20A45]">
                      <Tag size={11} className="fill-[#E20A45]" />
                      Save an extra 5%
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid items-center gap-4 border-t border-gray-100 pt-4 sm:grid-cols-[1fr_1.05fr]">
                <ul className="space-y-2 text-xs font-medium text-[#1F2323]">
                  <li className="flex items-center gap-2">
                    <Sparkles size={14} className="text-gray-700" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5">
                      Professionally Refurbished <UsFlagIcon className="h-3 w-4" />
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-gray-700" aria-hidden="true" />
                    <span>12-Month Warranty incl. Battery</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <RefreshCw size={14} className="text-gray-700" aria-hidden="true" />
                    <span>30-Day Risk-Free Trial</span>
                  </li>
                </ul>

                <div>
                  <button
                    type="button"
                    onClick={handlePrimaryAddToCart}
                    className="min-h-[55px] w-full rounded-md bg-[#1F2323] px-5 text-sm font-bold text-white transition hover:bg-black"
                  >
                    Add to Cart
                  </button>
                  <p className="mt-2 text-center text-[11px] text-gray-600">
                    As low as ${monthlySplit}/mo with{' '}
                    <strong className="font-extrabold italic text-[#003087]">PayPal</strong>.{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'help' })}
                      className="text-blue-700 underline"
                    >
                      Learn more
                    </button>
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Strip */}
            <div className="mt-2.5 flex justify-end">
              <div className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-1.5 text-xs text-[#1F2323]">
                <span>
                  <strong className="font-bold text-[#008A5E]">FREE</strong>{' '}
                  {product.deliveryEstimate.replace('FREE ', '')}
                </span>
                {product.expressDelivery && (
                  <>
                    <span className="text-gray-300">-</span>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Truck size={13} aria-hidden="true" />
                      {product.expressDelivery}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Configuration Selectors Box */}
            <div className="mt-3 space-y-5 rounded-2xl border border-gray-200 bg-white p-5">
              {/* Storage Selector */}
              <div>
                <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1F2323]">
                  STORAGE
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {product.storages.map((st) => {
                    const active = selectedStorage === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSelectedStorage(st)}
                        className={`h-11 rounded-lg border text-xs font-semibold transition ${
                          active
                            ? 'border-[#1F2323] bg-[#F9F9F9] font-bold ring-1 ring-[#1F2323]'
                            : 'border-gray-300 bg-white hover:border-[#1F2323]'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Swatches */}
              <div>
                <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1F2323]">
                  COLOR: <span className="font-bold">{selectedColor.toUpperCase()}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={`Select color ${c.name}`}
                        onClick={() => {
                          setSelectedColor(c.name);
                          setActiveGalleryIndex(0);
                        }}
                        style={{ backgroundColor: c.hex }}
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition ${
                          active
                            ? 'border-[#1F2323] ring-2 ring-[#1F2323] ring-offset-2'
                            : 'border-gray-300 hover:scale-105'
                        }`}
                      >
                        {active && (
                          <Check
                            size={14}
                            className={
                              c.hex.toLowerCase().startsWith('#f') ||
                              c.hex.toLowerCase().startsWith('#e') ||
                              c.hex.toLowerCase().startsWith('#d')
                                ? 'text-[#1F2323]'
                                : 'text-white'
                            }
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Condition Selector + Condition Info Drawer Trigger */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1F2323]">
                    CONDITION
                  </p>
                  <button
                    type="button"
                    onClick={() => setConditionDrawerOpen(true)}
                    aria-label="Open condition grade information"
                    className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-[#1F2323]"
                  >
                    <Info size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {product.conditions.map((cond) => {
                    const active = selectedCondition === cond;
                    const gradePrice = computeVariantPrice(
                      product.price,
                      product.storages,
                      selectedStorage,
                      cond,
                      selectedBattery
                    );
                    const gSplit = formatSplitPrice(gradePrice);
                    return (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => setSelectedCondition(cond)}
                        className={`rounded-lg border px-3 py-2.5 text-left transition ${
                          active
                            ? 'border-[#1F2323] bg-[#F9F9F9] ring-1 ring-[#1F2323]'
                            : 'border-gray-300 bg-white hover:border-[#1F2323]'
                        }`}
                      >
                        <p className="text-xs font-bold text-[#1F2323]">{cond}</p>
                        <p className="mt-0.5 text-xs font-medium text-gray-700">
                          ${gSplit.whole}
                          <sup className="text-[9px]">.{gSplit.cents}</sup>
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Inline Condition Details Breakdown */}
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg bg-[#F9F9F9] px-3.5 py-2 text-[11px] text-gray-700">
                  <span>
                    <strong className="font-bold text-[#1F2323]">Screen:</strong> {condInfo.screen}
                  </span>
                  <span>
                    <strong className="font-bold text-[#1F2323]">Body:</strong> {condInfo.body}
                  </span>
                  <span>
                    <strong className="font-bold text-[#1F2323]">Battery:</strong> {condInfo.battery}
                  </span>
                </div>
              </div>

              {/* Battery Health Selector when supported */}
              {product.supportsNewBattery && (
                <div>
                  <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1F2323]">
                    BATTERY HEALTH
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Standard Battery', 'New Battery'] as BatteryOption[]).map((bat) => {
                      const active = selectedBattery === bat;
                      return (
                        <button
                          key={bat}
                          type="button"
                          onClick={() => setSelectedBattery(bat)}
                          className={`rounded-lg border px-3 py-2.5 text-left text-xs transition ${
                            active
                              ? 'border-[#1F2323] bg-[#F9F9F9] font-bold ring-1 ring-[#1F2323]'
                              : 'border-gray-300 bg-white hover:border-[#1F2323]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{bat}</span>
                            {bat === 'New Battery' && (
                              <span className="text-[11px] font-bold text-[#008A5E]">+$39</span>
                            )}
                          </div>
                          <span className="mt-0.5 block text-[10px] font-normal text-gray-500">
                            {bat === 'New Battery' ? '100% fresh battery cell' : 'Min. 80% guaranteed'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Trade-In Option */}
              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1F2323]">
                  <span>TRADE IN</span>
                  <Info size={13} className="text-gray-400" aria-hidden="true" />
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTradeInModalOpen(true)}
                    className={`rounded-lg border px-3 py-3 text-center text-xs transition ${
                      tradeInCredit > 0
                        ? 'border-[#008A5E] bg-[#E6F8F1]/40 font-bold ring-1 ring-[#008A5E]'
                        : 'border-gray-300 bg-white hover:border-[#1F2323]'
                    }`}
                  >
                    <span className="block font-semibold text-[#1F2323]">
                      {tradeInModel ? `Trade-in: ${tradeInModel}` : 'Add a trade-in'}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-bold text-[#008A5E]">
                      {tradeInCredit > 0 ? `Est. credit -$${tradeInCredit}` : 'Get $30-$800'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTradeInModel(null);
                      setTradeInCredit(0);
                    }}
                    className={`rounded-lg border px-3 py-3 text-center text-xs font-semibold transition ${
                      tradeInCredit === 0
                        ? 'border-[#1F2323] bg-[#F9F9F9] ring-1 ring-[#1F2323]'
                        : 'border-gray-300 bg-white hover:border-[#1F2323]'
                    }`}
                  >
                    No trade-in
                  </button>
                </div>
                <p className="mt-2 flex items-center gap-3 text-[11px] text-gray-500">
                  <span>Ship for Free</span>
                  <span>•</span>
                  <span>Data Wiped</span>
                  <span>•</span>
                  <span>Get Paid Fast</span>
                </p>
              </div>
            </div>

            {/* 24-Month Protection Upsell Box */}
            <label className="mt-3 block cursor-pointer rounded-2xl border border-[#BCEFF2] bg-gradient-to-r from-white to-[#98F6FB]/25 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addProtection}
                    onChange={(e) => setAddProtection(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-400 accent-[#1F2323]"
                  />
                  <span className="text-sm font-bold text-[#1F2323]">
                    Add 24-Month Protection
                  </span>
                  <span className="rounded bg-[#D2F7EC] px-2 py-0.5 text-[10px] font-bold text-[#008A5E]">
                    Recommended
                  </span>
                </div>
                <div className="text-right text-xs">
                  <strong className="font-bold text-[#1F2323]">
                    ${product.protectionPrice.toFixed(2)}
                  </strong>{' '}
                  <span className="text-gray-500">
                    (only ${(product.protectionPrice / 24).toFixed(2)}/mth)
                  </span>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-gray-700">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[#008A5E]" />
                  <span>Covers cracked screens, battery faults, drops, and water damage</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[#008A5E]" />
                  <span>Get a refund if we can&apos;t repair it</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[#008A5E]" />
                  <span>Mail-in or walk-in at 100+ demo partner locations</span>
                </li>
              </ul>
            </label>

            {/* Comes With & Seller Badge */}
            <div className="mt-4 space-y-3">
              <div>
                <p className="mb-1.5 text-xs font-bold text-[#1F2323]">Comes with:</p>
                <div className="flex flex-wrap gap-2">
                  {product.comesWith.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-[#1F2323]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <p className="flex items-center gap-1.5 text-xs text-gray-600">
                <span>Professionally refurbished and shipped by</span>
                <UsFlagIcon className="h-3.5 w-5" />
                <strong className="font-bold text-[#1F2323]">{product.sellerName}</strong>
                <span className="underline">{product.sellerRating}</span>
              </p>
            </div>

            {/* Expandable Accordions (<details>) */}
            <div className="mt-5 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-5">
              <details className="reebelo-details group py-4">
                <summary className="flex items-center justify-between text-sm font-bold text-[#1F2323]">
                  <span>Specifications</span>
                  <ChevronRight
                    size={16}
                    className="transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <dl className="mt-3 space-y-2 border-t border-gray-100 pt-3 text-xs">
                  {product.fullSpecs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4">
                      <dt className="font-medium text-gray-500">{spec.label}</dt>
                      <dd className="text-right font-semibold text-[#1F2323]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </details>

              <details className="reebelo-details group py-4">
                <summary className="flex items-center justify-between text-sm font-bold text-[#1F2323]">
                  <span className="flex flex-wrap items-center gap-2.5">
                    <span>Customer Reviews</span>
                    <TrustpilotStars boxSize="sm" />
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className="text-xs font-normal underline text-gray-500">
                      ({product.reviewCount} reviews)
                    </span>
                  </span>
                  <ChevronRight
                    size={16}
                    className="transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <div className="mt-3 space-y-3 border-t border-gray-100 pt-3">
                  {defaultReviews.slice(0, 2).map((rev) => (
                    <div key={rev.id} className="text-xs">
                      <p className="font-bold text-[#1F2323]">{rev.title}</p>
                      <p className="mt-0.5 text-gray-600">{rev.body}</p>
                    </div>
                  ))}
                </div>
              </details>

              <details className="reebelo-details group py-4">
                <summary className="flex items-center justify-between text-sm font-bold text-[#1F2323]">
                  <span>Frequently Asked Questions</span>
                  <ChevronRight
                    size={16}
                    className="transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <div className="mt-3 space-y-3 border-t border-gray-100 pt-3 text-xs">
                  {(product.faqs.length > 0
                    ? product.faqs
                    : [
                        {
                          q: 'What is covered under the 12-month warranty?',
                          a: 'Any manufacturing or hardware defect including battery failure or display malfunction.',
                        },
                      ]
                  ).map((faq) => (
                    <div key={faq.q}>
                      <p className="font-bold text-[#1F2323]">{faq.q}</p>
                      <p className="mt-0.5 text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Product Description + 4 Spec Tiles */}
        <section className="mt-10 rounded-2xl bg-gradient-to-r from-white via-[#98F6FB]/20 to-[#92FAD5]/35 p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-xl font-bold text-[#1F2323]">Product Description</h2>
              <h3 className="mt-3 text-sm font-bold text-[#1F2323]">{product.descriptionTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{product.descriptionBody}</p>
            </div>

            <div className="space-y-2.5">
              {product.specTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="flex items-center gap-3 rounded-xl border border-white/80 bg-white px-4 py-3 shadow-sm"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#1F2323]">
                    {tile.icon === 'screen' ? (
                      <Maximize2 size={16} />
                    ) : tile.icon === 'cpu' ? (
                      <Cpu size={16} />
                    ) : tile.icon === 'battery' ? (
                      <BatteryCharging size={16} />
                    ) : (
                      <Smartphone size={16} />
                    )}
                  </span>
                  <span className="text-sm font-medium text-[#1F2323]">{tile.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pair It With */}
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-[#1F2323] md:text-xl">Pair it with</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {accessoriesCatalog.slice(0, 4).map((acc) => {
              const split = formatSplitPrice(acc.price);
              return (
                <div
                  key={acc.id}
                  className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4"
                >
                  <div className="mx-auto h-28 w-28">
                    <DeviceVisual shape={acc.shape} imageUrl={acc.imageUrl} alt={acc.title} />
                  </div>
                  <h3 className="mt-3 line-clamp-2 min-h-[38px] text-xs font-medium text-[#1F2323]">
                    {acc.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-[#1F2323]">
                      ${split.whole}
                      <sup className="text-[9px]">.{split.cents}</sup>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAddAccessory(acc)}
                      className="rounded-md border border-gray-300 px-5 py-1.5 text-xs font-bold text-[#1F2323] transition hover:border-[#1F2323] hover:bg-[#1F2323] hover:text-white"
                    >
                      Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Carousels */}
      <ProductCarousel
        title="You May Also Like"
        products={youMayAlsoLike}
        seeAllSlug="smartphones"
        onNavigate={onNavigate}
      />

      {moreFromBrand.length > 0 && (
        <ProductCarousel
          title={`More from ${product.brand}`}
          products={moreFromBrand}
          seeAllSlug={product.categorySlug}
          onNavigate={onNavigate}
        />
      )}

      <TrustBannerCard />

      {/* Customer Reviews & Ratings Section */}
      <section ref={reviewsRef} className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <h2 className="text-xl font-bold text-[#1F2323]">Customer Reviews &amp; Ratings</h2>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-3xl font-extrabold text-[#1F2323]">{product.rating}</span>
                <div>
                  <TrustpilotStars boxSize="md" />
                  <p className="mt-1 text-xs text-gray-500">
                    Based on {product.reviewCount} verified buyer reviews
                  </p>
                </div>
              </div>
            </div>
            <TrustpilotLogo />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {defaultReviews.map((rev) => (
              <article key={rev.id} className="rounded-xl border border-gray-100 bg-[#F9F9F9] p-4">
                <div className="flex items-center justify-between">
                  <TrustpilotStars boxSize="sm" />
                  <span className="text-[11px] text-gray-500">{rev.date}</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-[#1F2323]">{rev.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-700">{rev.body}</p>
                <p className="mt-2 text-[11px] font-medium text-gray-500">
                  {rev.author} • Verified Purchase • {rev.variant}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Condition Detail Slide-Over Dialog */}
      <dialog
        ref={conditionDialogRef}
        className="SlideOverDialog"
        aria-labelledby="condition-drawer-title"
        onCancel={(e) => {
          e.preventDefault();
          setConditionDrawerOpen(false);
        }}
        onClick={(e) => {
          if (e.target === conditionDialogRef.current) setConditionDrawerOpen(false);
        }}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h1 id="condition-drawer-title" className="text-base font-bold text-[#1F2323]">
            Condition Detail
          </h1>
          <button
            type="button"
            autoFocus
            onClick={() => setConditionDrawerOpen(false)}
            aria-label="Close condition detail"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F2323] text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#F6F7F9] p-4">
            <div className="flex flex-col items-center justify-center rounded-lg bg-white p-4">
              <div className="h-36 w-36">
                <DeviceVisual
                  shape={product.shape}
                  imageUrl={galleryImages[1] || currentMainImage}
                  colorHex={activeColorObj?.hex}
                  angle="front"
                  lazy={false}
                />
              </div>
              <span className="mt-2 text-[11px] font-semibold text-gray-600">
                Display Inspection
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg bg-white p-4">
              <div className="h-36 w-36">
                <DeviceVisual
                  shape={product.shape}
                  imageUrl={galleryImages[galleryImages.length - 1] || currentMainImage}
                  colorHex={activeColorObj?.hex}
                  angle="camera"
                  lazy={false}
                />
              </div>
              <span className="mt-2 text-[11px] font-semibold text-gray-600">
                Frame &amp; Housing
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {(['Good', 'Very Good', 'Like New'] as ConditionGrade[]).map((grade) => {
              const active = conditionTab === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setConditionTab(grade)}
                  className={`rounded-md border py-2.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#1F2323] bg-white ring-1 ring-[#1F2323]'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {grade}
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-3 rounded-xl border border-gray-200 p-4 text-sm text-[#1F2323]">
            <p className="leading-relaxed">{CONDITION_DETAILS[conditionTab].summary}</p>
            <ul className="space-y-1.5 text-xs text-gray-600">
              <li>
                <strong>Screen:</strong> {CONDITION_DETAILS[conditionTab].screen}
              </li>
              <li>
                <strong>Body:</strong> {CONDITION_DETAILS[conditionTab].body}
              </li>
              <li>
                <strong>Battery:</strong> {CONDITION_DETAILS[conditionTab].battery}
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => {
              if (product.conditions.includes(conditionTab)) {
                setSelectedCondition(conditionTab);
              }
              setConditionDrawerOpen(false);
            }}
            className="mt-6 w-full rounded-md bg-[#1F2323] py-3.5 text-sm font-bold text-white"
          >
            Select {conditionTab}
          </button>
        </div>
      </dialog>

      {/* Trade-In Estimator Modal */}
      <dialog
        ref={tradeInDialogRef}
        className="CenterModal"
        aria-labelledby="tradein-modal-title"
        onCancel={(e) => {
          e.preventDefault();
          setTradeInModalOpen(false);
        }}
        onClick={(e) => {
          if (e.target === tradeInDialogRef.current) setTradeInModalOpen(false);
        }}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h1 id="tradein-modal-title" className="text-base font-bold text-[#1F2323]">
            Estimate Your Trade-In Value
          </h1>
          <button
            type="button"
            autoFocus
            onClick={() => setTradeInModalOpen(false)}
            aria-label="Close trade-in modal"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
          >
            <X size={16} />
          </button>
        </div>
        <div className="space-y-3 p-5 text-xs">
          <p className="text-gray-600">
            Select your current device to lock in an instant estimated trade-in credit after inspection:
          </p>
          {[
            { name: 'iPhone 14 Pro (128GB)', credit: 390 },
            { name: 'iPhone 13 (128GB)', credit: 235 },
            { name: 'iPhone 12 (128GB)', credit: 165 },
            { name: 'Samsung Galaxy S23', credit: 260 },
          ].map((opt) => (
            <button
              key={opt.name}
              type="button"
              onClick={() => {
                setTradeInModel(opt.name);
                setTradeInCredit(opt.credit);
                setTradeInModalOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-lg border border-gray-200 px-4 py-3 text-left font-semibold hover:border-[#1F2323]"
            >
              <span>{opt.name}</span>
              <span className="font-bold text-[#008A5E]">Up to ${opt.credit}</span>
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}

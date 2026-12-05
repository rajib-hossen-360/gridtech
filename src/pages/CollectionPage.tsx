import React, { useMemo, useState } from 'react';
import { ChevronDown, Info, SlidersHorizontal, X } from 'lucide-react';
import { collectionMetaMap } from '@/data/categories';
import { formatSplitPrice, productsCatalog } from '@/data/catalog';
import { DeviceVisual } from '@/components/DeviceVisual';
import { TrustpilotLogo, TrustpilotStars } from '@/components/ReebeloMarks';
import { TrustBannerCard } from '@/components/TrustBannerCard';
import { ConditionGrade, ProductCatalogItem, RouteState } from '@/types/store';

interface CollectionPageProps {
  slug: string;
  searchQuery?: string;
  onNavigate: (route: RouteState) => void;
}

type SortOption = 'best-selling' | 'latest' | 'price-desc' | 'price-asc';

export function CollectionPage({ slug, searchQuery, onNavigate }: CollectionPageProps) {
  const meta = collectionMetaMap[slug] || {
    slug,
    titlePrefix: 'Certified Refurbished',
    titleHighlight: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Certified Refurbished Electronics',
    seoBody: 'Every device on Reebelo is 40+ point tested by professionals and backed by our 12-month warranty and 30-day risk-free trial.',
  };

  const baseProducts = useMemo(() => {
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return productsCatalog.filter(
        (p) =>
          p.modelName.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }
    if (slug === 'electronics' || slug === 'all') {
      return productsCatalog;
    }
    const matched = productsCatalog.filter(
      (p) => p.categorySlug === slug || p.collectionSlugs.includes(slug)
    );
    return matched.length > 0 ? matched : productsCatalog;
  }, [slug, searchQuery]);

  const maxAvailablePrice = useMemo(
    () => Math.max(2000, ...baseProducts.map((p) => Math.ceil(p.price / 50) * 50)),
    [baseProducts]
  );

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(maxAvailablePrice);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<ConditionGrade[]>([]);
  const [selectedStorages, setSelectedStorages] = useState<string[]>([]);
  const [selectedSims, setSelectedSims] = useState<string[]>([]);
  const [batteryFilter, setBatteryFilter] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('best-selling');
  const [sortOpen, setSortOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const allColors = useMemo(
    () => Array.from(new Set(baseProducts.flatMap((p) => p.colors.map((c) => c.name)))).sort(),
    [baseProducts]
  );
  const allStorages = useMemo(
    () => Array.from(new Set(baseProducts.flatMap((p) => p.storages))),
    [baseProducts]
  );
  const allSims = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.simSlot).filter(Boolean))) as string[],
    [baseProducts]
  );

  const toggleItem = <T extends string>(list: T[], val: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter(list.includes(val) ? list.filter((item) => item !== val) : [...list, val]);
  };

  const filteredProducts = useMemo(() => {
    const res = baseProducts.filter((p) => {
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (selectedColors.length > 0 && !p.colors.some((c) => selectedColors.includes(c.name))) {
        return false;
      }
      if (
        selectedConditions.length > 0 &&
        !p.conditions.some((cond) => selectedConditions.includes(cond))
      ) {
        return false;
      }
      if (selectedStorages.length > 0 && !p.storages.some((s) => selectedStorages.includes(s))) {
        return false;
      }
      if (selectedSims.length > 0 && (!p.simSlot || !selectedSims.includes(p.simSlot))) {
        return false;
      }
      if (batteryFilter.includes('New Battery') && !p.supportsNewBattery) {
        return false;
      }
      return true;
    });

    return [...res].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'latest') return b.releaseYear - a.releaseYear;
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || b.reviewCount - a.reviewCount;
    });
  }, [
    baseProducts,
    minPrice,
    maxPrice,
    selectedColors,
    selectedConditions,
    selectedStorages,
    selectedSims,
    batteryFilter,
    sortBy,
  ]);

  const sortLabels: Record<SortOption, string> = {
    'best-selling': 'Best Selling',
    latest: 'Latest Release',
    'price-desc': 'Price (High to Low)',
    'price-asc': 'Price (Low to High)',
  };

  const activeFilterCount =
    selectedColors.length +
    selectedConditions.length +
    selectedStorages.length +
    selectedSims.length +
    batteryFilter.length +
    (minPrice > 0 || maxPrice < maxAvailablePrice ? 1 : 0);

  const resetAllFilters = () => {
    setMinPrice(0);
    setMaxPrice(maxAvailablePrice);
    setSelectedColors([]);
    setSelectedConditions([]);
    setSelectedStorages([]);
    setSelectedSims([]);
    setBatteryFilter([]);
  };

  const filterSidebarContent = (
    <div className="space-y-4">
      {/* Price Range */}
      <div className="border-b border-gray-200 pb-4">
        <h2 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#1F2323]">
          PRICE RANGE
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="min-price-input" className="visually-hidden">
              Minimum price
            </label>
            <div className="flex h-10 items-center rounded border border-gray-300 px-2.5 text-sm">
              <span className="text-gray-500">$</span>
              <input
                id="min-price-input"
                type="number"
                min={0}
                max={maxPrice}
                value={minPrice}
                onChange={(e) => setMinPrice(Math.max(0, Math.min(Number(e.target.value) || 0, maxPrice)))}
                className="ml-1 w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="max-price-input" className="visually-hidden">
              Maximum price
            </label>
            <div className="flex h-10 items-center rounded border border-gray-300 px-2.5 text-sm">
              <span className="text-gray-500">$</span>
              <input
                id="max-price-input"
                type="number"
                min={minPrice}
                max={maxAvailablePrice}
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Math.min(maxAvailablePrice, Math.max(Number(e.target.value) || 0, minPrice)))
                }
                className="ml-1 w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>
        </div>

        {/* Dual Range Slider */}
        <div className="relative mt-5 h-5">
          <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-gray-200" />
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#1F2323]"
            style={{
              left: `${(minPrice / maxAvailablePrice) * 100}%`,
              right: `${100 - (maxPrice / maxAvailablePrice) * 100}%`,
            }}
          />
          <input
            type="range"
            aria-label="Minimum price slider"
            min={0}
            max={maxAvailablePrice}
            step={10}
            value={minPrice}
            onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice - 20))}
            className="dual-range-input absolute inset-0 w-full"
          />
          <input
            type="range"
            aria-label="Maximum price slider"
            min={0}
            max={maxAvailablePrice}
            step={10}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice + 20))}
            className="dual-range-input absolute inset-0 w-full"
          />
        </div>
      </div>

      {/* Battery Health */}
      <details open className="reebelo-details border-b border-gray-200 pb-3">
        <summary className="flex items-center justify-between py-1 text-xs font-extrabold uppercase tracking-wider text-[#1F2323]">
          <span>BATTERY HEALTH</span>
          <span className="text-base font-normal">+</span>
        </summary>
        <div className="mt-2.5 space-y-2 text-[13px]">
          {['New Battery', 'Standard Battery'].map((opt) => (
            <label key={opt} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={batteryFilter.includes(opt)}
                onChange={() => toggleItem(batteryFilter, opt, setBatteryFilter)}
                className="h-4 w-4 rounded border-gray-300 accent-[#1F2323]"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </details>

      {/* Color */}
      <details open className="reebelo-details border-b border-gray-200 pb-3">
        <summary className="flex items-center justify-between py-1 text-xs font-extrabold uppercase tracking-wider text-[#1F2323]">
          <span>COLOR</span>
          <span className="text-base font-normal">+</span>
        </summary>
        <div className="mt-2.5 max-h-48 space-y-2 overflow-y-auto pr-1 text-[13px]">
          {allColors.map((col) => (
            <label key={col} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={selectedColors.includes(col)}
                onChange={() => toggleItem(selectedColors, col, setSelectedColors)}
                className="h-4 w-4 rounded border-gray-300 accent-[#1F2323]"
              />
              <span>{col}</span>
            </label>
          ))}
        </div>
      </details>

      {/* Condition */}
      <details className="reebelo-details border-b border-gray-200 pb-3">
        <summary className="flex items-center justify-between py-1 text-xs font-extrabold uppercase tracking-wider text-[#1F2323]">
          <span className="inline-flex items-center gap-1">
            CONDITION <Info size={13} className="text-gray-500" aria-hidden="true" />
          </span>
          <span className="text-base font-normal">+</span>
        </summary>
        <div className="mt-2.5 space-y-2 text-[13px]">
          {(['Good', 'Very Good', 'Like New'] as ConditionGrade[]).map((grade) => (
            <label key={grade} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={selectedConditions.includes(grade)}
                onChange={() => toggleItem(selectedConditions, grade, setSelectedConditions)}
                className="h-4 w-4 rounded border-gray-300 accent-[#1F2323]"
              />
              <span>{grade}</span>
            </label>
          ))}
        </div>
      </details>

      {/* Sim Slot */}
      {allSims.length > 0 && (
        <details className="reebelo-details border-b border-gray-200 pb-3">
          <summary className="flex items-center justify-between py-1 text-xs font-extrabold uppercase tracking-wider text-[#1F2323]">
            <span>SIM SLOT</span>
            <span className="text-base font-normal">+</span>
          </summary>
          <div className="mt-2.5 space-y-2 text-[13px]">
            {allSims.map((sim) => (
              <label key={sim} className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedSims.includes(sim)}
                  onChange={() => toggleItem(selectedSims, sim, setSelectedSims)}
                  className="h-4 w-4 rounded border-gray-300 accent-[#1F2323]"
                />
                <span>{sim}</span>
              </label>
            ))}
          </div>
        </details>
      )}

      {/* Storage */}
      <details className="reebelo-details pb-1">
        <summary className="flex items-center justify-between py-1 text-xs font-extrabold uppercase tracking-wider text-[#1F2323]">
          <span>STORAGE</span>
          <span className="text-base font-normal">+</span>
        </summary>
        <div className="mt-2.5 space-y-2 text-[13px]">
          {allStorages.map((st) => (
            <label key={st} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={selectedStorages.includes(st)}
                onChange={() => toggleItem(selectedStorages, st, setSelectedStorages)}
                className="h-4 w-4 rounded border-gray-300 accent-[#1F2323]"
              />
              <span>{st}</span>
            </label>
          ))}
        </div>
      </details>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full rounded-md border border-[#1F2323] py-2 text-xs font-bold text-[#1F2323] hover:bg-[#1F2323] hover:text-white"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="pb-12">
      <div className="mx-auto max-w-[1320px] px-4 pt-5 sm:px-6 lg:px-8">
        {/* Dark Category Hero Banner */}
        <section className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-xl bg-[#1F2323] px-6 py-7 text-white md:flex-row md:items-center lg:px-10">
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl lg:text-[26px]">
              {searchQuery ? (
                <>
                  Search results for{' '}
                  <span className="text-[#98F6FB]">&ldquo;{searchQuery}&rdquo;</span>
                </>
              ) : (
                <>
                  {meta.titlePrefix}{' '}
                  <span className="text-[#98F6FB]">{meta.titleHighlight}</span>
                </>
              )}
            </h1>
            <p className="mt-2 text-xs font-medium text-gray-200 sm:text-sm">{meta.subtitle}</p>
          </div>

          <div className="flex items-center gap-5 self-end md:self-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <span>Excellent on</span>
              <TrustpilotLogo compact light />
              <TrustpilotStars boxSize="sm" />
            </div>
            <div className="hidden h-20 w-40 sm:block">
              <DeviceVisual
                shape="iphone-modern"
                imageUrl="https://edge.reebelo.com/images/homepage/banner/v2/smartphones-desktop.png"
                angle="hero-phones"
                blendMultiply={false}
                lazy={false}
              />
            </div>
          </div>
        </section>

        {/* Main Content: Filters + Product Grid */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[260px_1fr]">
          {/* Desktop Sidebar */}
          <aside className="hidden rounded-lg border border-gray-200 bg-white p-4 lg:block">
            {filterSidebarContent}
          </aside>

          {/* Right Results Area */}
          <div>
            {/* Controls Bar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((o) => !o)}
                  className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1F2323] lg:hidden"
                >
                  <SlidersHorizontal size={14} />
                  Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </button>
                <span className="text-xs font-medium text-gray-600">
                  Showing <strong className="text-[#1F2323]">{filteredProducts.length}</strong>{' '}
                  models
                </span>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={sortOpen}
                  onClick={() => setSortOpen((o) => !o)}
                  className="flex min-w-[200px] items-center justify-between rounded-md border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1F2323]"
                >
                  <span>{sortLabels[sortBy]}</span>
                  <ChevronDown size={15} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-[calc(100%+4px)] z-30 w-56 rounded-lg border border-gray-200 bg-white py-2 shadow-xl">
                    {(Object.keys(sortLabels) as SortOption[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSortBy(opt);
                          setSortOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-medium text-[#1F2323] hover:bg-gray-50"
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            sortBy === opt ? 'border-[#1F2323]' : 'border-gray-300'
                          }`}
                        >
                          {sortBy === opt && <span className="h-2 w-2 rounded-full bg-[#1F2323]" />}
                        </span>
                        <span>{sortLabels[opt]}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Filter Drawer Inline */}
            {mobileFiltersOpen && (
              <div className="mb-4 rounded-lg border border-gray-200 bg-white p-4 lg:hidden">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-bold">Filter Results</span>
                  <button
                    type="button"
                    aria-label="Close mobile filters"
                    onClick={() => setMobileFiltersOpen(false)}
                  >
                    <X size={18} />
                  </button>
                </div>
                {filterSidebarContent}
              </div>
            )}

            {/* Product Model Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                <p className="text-base font-bold text-[#1F2323]">No matching devices found</p>
                <p className="mt-1 text-sm text-gray-500">
                  Try clearing some filters or adjusting your price range.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-4 rounded-full bg-[#1F2323] px-5 py-2 text-xs font-bold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-[#DCDCE6] bg-white sm:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product: ProductCatalogItem) => {
                  const split = formatSplitPrice(product.price);
                  const isPhone =
                    product.shape === 'iphone-modern' ||
                    product.shape === 'iphone-pro' ||
                    product.shape === 'samsung-s';

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onNavigate({ page: 'product', id: product.id })}
                      className="group flex flex-col items-center justify-between border-b border-r border-[#DCDCE6] p-5 text-center transition hover:bg-[#FAFAFA]"
                    >
                      <div className="flex h-[142px] w-full items-center justify-center">
                        <div className="h-[132px] w-[176px] transition-transform duration-300 group-hover:scale-105">
                          <DeviceVisual
                            shape={product.shape}
                            imageUrl={product.collectionImageUrl || product.imageUrl}
                            colorHex={product.colors[0]?.hex ?? '#1F2323'}
                            secondaryHex={product.colors[0]?.secondaryHex}
                            paletteColors={product.colors}
                            angle={isPhone ? 'group' : 'front-back'}
                            alt={product.modelName}
                          />
                        </div>
                      </div>

                      <div className="mt-3">
                        <h3 className="text-sm font-bold text-[#1F2323]">{product.modelName}</h3>
                        <p className="mt-1 text-xs font-medium text-gray-700">
                          From ${split.whole}
                          <sup className="text-[9px] font-semibold" style={{ top: '-0.35em' }}>
                            .{split.cents}
                          </sup>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trust Card */}
      <div className="mt-8">
        <TrustBannerCard />
      </div>

      {/* Category SEO Info Block */}
      <section className="mx-auto mt-4 max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#1F2323]">{meta.seoHeading}</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-gray-600">{meta.seoBody}</p>
        </div>
      </section>
    </div>
  );
}

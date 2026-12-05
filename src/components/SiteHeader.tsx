import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingCart,
  UserCircle2,
  X,
} from 'lucide-react';
import { primaryNavLinks } from '@/data/categories';
import { formatSplitPrice, productsCatalog } from '@/data/catalog';
import { DeviceVisual } from '@/components/DeviceVisual';
import { GridtechLogo, UsFlagIcon } from '@/components/ReebeloMarks';
import { RouteState } from '@/types/store';

interface SiteHeaderProps {
  route: RouteState;
  cartCount: number;
  searchQuery: string;
  regionLabel: string;
  userEmail: string | null;
  megaMenuOpen: boolean;
  onChangeRegion: (region: string) => void;
  onSearchChange: (value: string) => void;
  onNavigate: (route: RouteState) => void;
  onOpenMegaMenu: () => void;
  onOpenLogin: () => void;
}

const REGIONS = [
  { code: 'US', label: 'United States • EN' },
  { code: 'AU', label: 'Australia • EN' },
  { code: 'SG', label: 'Singapore • EN' },
  { code: 'NZ', label: 'New Zealand • EN' },
  { code: 'CA', label: 'Canada • EN' },
];

export function SiteHeader({
  route,
  cartCount,
  searchQuery,
  regionLabel,
  userEmail,
  megaMenuOpen,
  onChangeRegion,
  onSearchChange,
  onNavigate,
  onOpenMegaMenu,
  onOpenLogin,
}: SiteHeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const regionBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocPointer = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
      if (regionBoxRef.current && !regionBoxRef.current.contains(event.target as Node)) {
        setRegionOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchFocused(false);
        setRegionOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocPointer);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocPointer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const suggestions = searchQuery.trim()
    ? productsCatalog
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            p.modelName.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.categorySlug.toLowerCase().includes(q) ||
            p.colors.some((c) => c.name.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
    : productsCatalog.slice(0, 5);

  const handleSubmitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setSearchFocused(false);
    onNavigate({
      page: 'collection',
      slug: 'electronics',
      searchQuery: searchQuery.trim(),
    });
  };

  const activeCollectionSlug = route.page === 'collection' ? route.slug : '';

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-black text-white">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'collection', slug: 'hot-deals' })}
          className="flex w-full items-center justify-center px-4 py-2 text-center text-[13px] leading-[18px] transition hover:opacity-90 lg:text-sm"
        >
          <span>
            Cyber Week Sale: <strong className="font-bold">up to 70% off now</strong> across the store
          </span>
        </button>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={onOpenMegaMenu}
            aria-label="Open all categories menu"
            aria-expanded={megaMenuOpen}
            aria-controls="all-items-drawer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#1F2323] hover:bg-gray-100 lg:hidden"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            aria-label="Gridtech Homepage"
            className="shrink-0"
          >
            <GridtechLogo size="md" />
          </a>

          {/* Search Pill (Desktop & Tablet) */}
          <div ref={searchBoxRef} className="relative hidden flex-1 md:block">
            <search>
              <form onSubmit={handleSubmitSearch} className="relative">
                <label htmlFor="header-search-input" className="visually-hidden">
                  Search refurbished devices
                </label>
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#1F2323]/70"
                  aria-hidden="true"
                />
                <input
                  id="header-search-input"
                  type="search"
                  name="q"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search by model, brand, color..."
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="h-10 w-full rounded-full bg-[#F3F4F6] pl-11 pr-9 text-sm text-[#1F2323] outline-none ring-1 ring-transparent transition placeholder:text-[#1F2323]/55 focus:bg-white focus:ring-[#1F2323]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-500 hover:bg-gray-200 hover:text-[#1F2323]"
                  >
                    <X size={14} />
                  </button>
                )}
              </form>
            </search>

            {/* Instant Autocomplete Popover */}
            {searchFocused && (
              <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  <span>{searchQuery.trim() ? 'Matching Products' : 'Popular Searches'}</span>
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onNavigate({
                          page: 'collection',
                          slug: 'electronics',
                          searchQuery: searchQuery.trim(),
                        });
                      }}
                      className="text-[#1F2323] underline"
                    >
                      View all results
                    </button>
                  )}
                </div>
                {suggestions.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-gray-500">
                    No matching devices found for &ldquo;{searchQuery}&rdquo;. Try iPhone, MacBook, iPad, or PlayStation.
                  </div>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {suggestions.map((item) => {
                      const split = formatSplitPrice(item.price);
                      const defaultHex = item.colors[0]?.hex ?? '#1F2323';
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              onNavigate({ page: 'product', id: item.id });
                            }}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-[#F9F9F9]"
                          >
                            <div className="h-11 w-11 shrink-0 rounded-lg bg-white p-1 border border-gray-100">
                              <DeviceVisual
                                shape={item.shape}
                                imageUrl={item.imageUrl}
                                colorHex={defaultHex}
                                lazy={false}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-[#1F2323]">{item.modelName}</p>
                              <p className="truncate text-xs text-gray-500">
                                {item.brand} • From ${split.whole}.{split.cents}
                              </p>
                            </div>
                            <span className="rounded-full bg-[#FEF0F1] px-2 py-0.5 text-[11px] font-bold text-[#E20A45]">
                              -{item.discountPercent}%
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right Utility Controls */}
          <div className="ml-auto flex items-center gap-3 text-sm font-medium text-[#1F2323] sm:gap-5">
            {/* Country/Lang Selector */}
            <div ref={regionBoxRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setRegionOpen((prev) => !prev)}
                aria-expanded={regionOpen}
                aria-label="Select region and language"
                className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-semibold hover:bg-gray-100"
              >
                <UsFlagIcon className="h-4 w-6" />
                <span>{regionLabel}</span>
                <ChevronDown size={13} aria-hidden="true" />
              </button>
              {regionOpen && (
                <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-48 rounded-xl border border-gray-200 bg-white py-1.5 shadow-lg">
                  {REGIONS.map((reg) => (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => {
                        onChangeRegion(reg.code === 'US' ? 'EN' : `${reg.code}`);
                        setRegionOpen(false);
                      }}
                      className="flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-medium text-[#1F2323] hover:bg-gray-50"
                    >
                      <span>{reg.label}</span>
                      {(regionLabel === 'EN' ? reg.code === 'US' : regionLabel === reg.code) && (
                        <span className="h-2 w-2 rounded-full bg-[#00B67A]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'help' })}
              className="hidden whitespace-nowrap text-[13px] font-medium hover:underline sm:inline-block"
            >
              Need help?
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'business' })}
              className="hidden whitespace-nowrap text-[13px] font-medium hover:underline lg:inline-block"
            >
              For business
            </button>

            <button
              type="button"
              onClick={onOpenLogin}
              aria-label={userEmail ? `Account signed in as ${userEmail}` : 'Sign in to your account'}
              className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100"
            >
              <UserCircle2 size={22} strokeWidth={1.7} />
              {userEmail && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#00B67A] ring-2 ring-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'cart' })}
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100"
            >
              <ShoppingCart size={21} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#98F6FB] px-1 text-[10px] font-extrabold text-[#1F2323] ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Row */}
        <div className="border-t border-gray-100 px-4 py-2 md:hidden">
          <form onSubmit={handleSubmitSearch} className="relative">
            <label htmlFor="mobile-search-input" className="visually-hidden">
              Search refurbished devices
            </label>
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
              aria-hidden="true"
            />
            <input
              id="mobile-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by model, brand, color..."
              className="h-9 w-full rounded-full bg-[#F3F4F6] pl-10 pr-4 text-xs text-[#1F2323] outline-none focus:bg-white focus:ring-1 focus:ring-[#1F2323]"
            />
          </form>
        </div>

        {/* Secondary Category Nav Row */}
        <nav
          aria-label="Primary categories"
          className="hidden border-t border-gray-100 bg-white lg:block"
        >
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-8">
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={onOpenMegaMenu}
                aria-expanded={megaMenuOpen}
                aria-controls="all-items-drawer"
                className="flex shrink-0 items-center gap-1.5 py-2.5 text-[13px] font-semibold text-[#1F2323] hover:opacity-75"
              >
                <Menu size={16} aria-hidden="true" />
                <span>All Items</span>
              </button>

              {primaryNavLinks.map((link) => {
                const isActive = activeCollectionSlug === link.slug;
                return (
                  <button
                    key={link.slug}
                    type="button"
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => onNavigate({ page: 'collection', slug: link.slug })}
                    className="fancy-underline shrink-0 py-2.5 text-[13px] font-medium text-[#1F2323]"
                  >
                    {link.label}
                    {link.badge ? <span className="ml-1">{link.badge}</span> : null}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'buyback' })}
              className="ml-4 shrink-0 rounded-full border border-[#1F2323] px-3.5 py-1 text-xs font-medium text-[#1F2323] transition hover:bg-[#1F2323] hover:text-white"
            >
              Sell Your Device
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}

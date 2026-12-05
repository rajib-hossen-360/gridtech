import React, { useEffect, useRef, useState } from 'react';
import {
  Building2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Info,
  UserCircle2,
  X,
  Zap,
} from 'lucide-react';
import { megaMenuDepartments } from '@/data/categories';
import { GridtechLogo, UsFlagIcon } from '@/components/ReebeloMarks';
import { RouteState } from '@/types/store';

interface MegaMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteState) => void;
  onOpenLogin: () => void;
}

export function MegaMenuDrawer({
  open,
  onClose,
  onNavigate,
  onOpenLogin,
}: MegaMenuDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const hasBeenVisibleRef = useRef(false);
  const closingRequestedRef = useRef(false);
  const [showAllDepts, setShowAllDepts] = useState(false);

  const handleCloseScroll = () => {
    const scroller = scrollerRef.current;
    const dialog = dialogRef.current;
    if (!scroller || !dialog || !dialog.open) {
      onClose();
      return;
    }
    closingRequestedRef.current = true;
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
    window.setTimeout(() => {
      if (dialog.open && closingRequestedRef.current) {
        dialog.close();
        onClose();
      }
    }, 380);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio >= 0.4) {
          hasBeenVisibleRef.current = true;
        }
        if (
          (hasBeenVisibleRef.current || closingRequestedRef.current) &&
          entry.intersectionRatio < visibleThreshold &&
          dialog.open
        ) {
          dialog.close();
          onClose();
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.4, 1] }
    );
    observer.observe(sheet);

    const supportsTimeline = CSS.supports('animation-timeline: scroll()');
    const onScrollFallback = () => {
      if (sheet.offsetWidth > 0) {
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
        dialog.style.setProperty('--drawer-backdrop', String(ratio));
      }
    };
    if (!supportsTimeline) {
      scroller.addEventListener('scroll', onScrollFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (!supportsTimeline) {
        scroller.removeEventListener('scroll', onScrollFallback);
      }
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    let cancelled = false;

    const runOpen = async () => {
      if (open && !dialog.open) {
        hasBeenVisibleRef.current = false;
        closingRequestedRef.current = false;
        dialog.showModal();
        if (!CSS.supports('scroll-initial-target', 'nearest')) {
          scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'instant' as ScrollBehavior });
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
          );
        }
        if (!cancelled) {
          scroller.scrollTo({ left: 0, behavior: 'auto' });
          if (!CSS.supports('animation-timeline: scroll()')) {
            dialog.style.setProperty('--drawer-backdrop', '1');
          }
        }
      } else if (!open && dialog.open) {
        closingRequestedRef.current = true;
        scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
      }
    };

    void runOpen();

    return () => {
      cancelled = true;
    };
  }, [open]);

  const navigateAndClose = (route: RouteState) => {
    handleCloseScroll();
    onNavigate(route);
  };

  return (
    <dialog
      ref={dialogRef}
      id="all-items-drawer"
      className="Drawer"
      aria-label="Browse categories and account menu"
      onCancel={(event) => {
        if (event.cancelable) {
          event.preventDefault();
          handleCloseScroll();
        }
      }}
      onClick={(event) => {
        if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
          handleCloseScroll();
        }
      }}
    >
      <div ref={scrollerRef} className="Drawer-scroller">
        <nav ref={sheetRef} className="Drawer-sheet border-r border-gray-200" aria-label="All departments">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'home' })}
              className="text-left"
              aria-label="Gridtech Home"
            >
              <GridtechLogo size="md" />
            </button>
            <button
              type="button"
              onClick={handleCloseScroll}
              autoFocus
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#1F2323] transition hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="divide-y divide-gray-100 overflow-y-auto px-5 pb-8 pt-4">
            {/* Cyber Week Promo Card */}
            <div className="pb-5">
              <div className="relative flex items-center justify-between overflow-hidden rounded-xl bg-[#1F2323] px-4 py-4 text-white">
                <div className="relative z-10">
                  <p className="text-sm font-bold">Cyber Week Deals</p>
                  <p className="text-[11px] text-[#98F6FB]">Up to 70% off storewide</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateAndClose({ page: 'collection', slug: 'hot-deals' })}
                  className="relative z-10 rounded-full bg-[#98F6FB] px-4 py-1.5 text-xs font-bold text-[#1F2323] transition hover:bg-[#92FAD5]"
                >
                  Shop Now
                </button>
                <Zap
                  size={36}
                  className="pointer-events-none absolute -right-2 -top-2 text-[#98F6FB]/15"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Trending */}
            <div className="py-4">
              <h2 className="mb-2.5 text-sm font-bold text-[#1F2323]">Trending</h2>
              <ul className="space-y-1">
                {[
                  { label: 'Smartphones', slug: 'smartphones' },
                  { label: 'Laptops', slug: 'laptops' },
                  { label: 'Tablets', slug: 'tablets' },
                  { label: 'Smartwatches', slug: 'smartwatches' },
                ].map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => navigateAndClose({ page: 'collection', slug: item.slug })}
                      className="flex w-full items-center justify-between rounded-lg py-2 text-left text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2 transition-all"
                    >
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shop By Department */}
            <div className="py-4">
              <h2 className="mb-2.5 text-sm font-bold text-[#1F2323]">Shop By Department</h2>
              <div className="space-y-1">
                {megaMenuDepartments.map((dept) => (
                  <details key={dept.name} className="reebelo-details group">
                    <summary className="flex w-full items-center justify-between rounded-lg py-2 text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2 transition-all">
                      <span>{dept.name}</span>
                      <ChevronRight
                        size={16}
                        className="text-gray-500 transition-transform duration-200 group-open:rotate-90"
                        aria-hidden="true"
                      />
                    </summary>
                    <ul className="mb-2 ml-3 space-y-1 border-l border-gray-200 pl-3">
                      {dept.subcategories.map((sub) => (
                        <li key={sub.label}>
                          <button
                            type="button"
                            onClick={() => navigateAndClose({ page: 'collection', slug: sub.slug })}
                            className="w-full py-1.5 text-left text-xs font-medium text-gray-600 hover:text-[#1F2323]"
                          >
                            {sub.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}

                {showAllDepts && (
                  <div className="space-y-1 pt-1">
                    {[
                      { label: 'Sports & Fitness', slug: 'sports' },
                      { label: 'Fashion & Accessories', slug: 'fashion' },
                      { label: 'Vacuum Cleaners', slug: 'vacuum-cleaners' },
                      { label: 'Golf', slug: 'golf' },
                      { label: 'Skiing', slug: 'skiing' },
                      { label: 'Baby', slug: 'baby' },
                    ].map((extra) => (
                      <button
                        key={extra.slug}
                        type="button"
                        onClick={() => navigateAndClose({ page: 'collection', slug: extra.slug })}
                        className="flex w-full items-center justify-between rounded-lg py-2 text-left text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2"
                      >
                        <span>{extra.label}</span>
                        <ChevronRight size={15} className="text-gray-400" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowAllDepts((prev) => !prev)}
                  className="mt-1 flex items-center gap-1.5 py-2 text-[13px] font-medium text-[#1F2323] hover:underline"
                >
                  <span>{showAllDepts ? 'Show Less' : 'See All'}</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${showAllDepts ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Help & Settings */}
            <div className="pt-4">
              <h2 className="mb-2.5 text-sm font-bold text-[#1F2323]">Help &amp; Settings</h2>
              <ul className="space-y-1">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'help' })}
                    className="flex w-full items-center gap-2.5 rounded-lg py-2 text-left text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2"
                  >
                    <HelpCircle size={17} className="text-gray-600" aria-hidden="true" />
                    <span>Help</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'about' })}
                    className="flex w-full items-center gap-2.5 rounded-lg py-2 text-left text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2"
                  >
                    <Info size={17} className="text-gray-600" aria-hidden="true" />
                    <span>About</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'business' })}
                    className="flex w-full items-center gap-2.5 rounded-lg py-2 text-left text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2"
                  >
                    <Building2 size={17} className="text-gray-600" aria-hidden="true" />
                    <span>For business</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseScroll();
                      onOpenLogin();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg py-2 text-left text-[13px] font-medium text-[#1F2323] hover:bg-gray-50 hover:px-2"
                  >
                    <UserCircle2 size={17} className="text-gray-600" aria-hidden="true" />
                    <span>Sign In</span>
                  </button>
                </li>
                <li>
                  <div className="flex w-full items-center justify-between rounded-lg py-2 text-[13px] font-medium text-[#1F2323]">
                    <span className="flex items-center gap-2.5">
                      <UsFlagIcon className="h-3.5 w-5" />
                      <span>English</span>
                    </span>
                    <ChevronRight size={15} className="text-gray-500" aria-hidden="true" />
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </dialog>
  );
}

import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Flame, Tag } from 'lucide-react';
import { formatSplitPrice } from '@/data/catalog';
import { DeviceVisual } from '@/components/DeviceVisual';
import { ProductCatalogItem, RouteState } from '@/types/store';

interface ProductCarouselProps {
  title: string;
  products: ProductCatalogItem[];
  seeAllSlug: string;
  onNavigate: (route: RouteState) => void;
  headerExtra?: React.ReactNode;
  hideTitleRow?: boolean;
}

export function ProductCarousel({
  title,
  products,
  seeAllSlug,
  onNavigate,
  headerExtra,
  hideTitleRow = false,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const scrollTrack = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.78, 260);
    const delta = direction === 'next' ? step : -step;
    track.scrollBy({ left: delta, behavior: 'auto' });
    setStatusMessage(`Scrolled ${title} ${direction === 'next' ? 'forward' : 'backward'}`);
  };

  return (
    <section
      className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8"
      aria-roledescription="carousel"
      aria-label={title}
    >
      {!hideTitleRow && (
        <div className="mb-3.5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold tracking-[-0.015em] text-[#1F2323] md:text-xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collection', slug: seeAllSlug })}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2323] hover:underline"
          >
            <span>See all</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {headerExtra}

      <div className="relative overflow-hidden rounded-lg border border-[#DCDCE6] bg-white">
        {/* Carousel Previous / Next Buttons */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 hidden items-center justify-between px-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label={`Previous ${title} products`}
            style={{ touchAction: 'manipulation' }}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#1F2323] shadow-md transition hover:bg-gray-100"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label={`Next ${title} products`}
            style={{ touchAction: 'manipulation' }}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#1F2323] shadow-md transition hover:bg-gray-100"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label={`${title} slides`}
          className="carousel-track divide-x divide-[#DCDCE6]"
        >
          {products.map((product, index) => {
            const split = formatSplitPrice(product.price);
            const defaultHex = product.colors[0]?.hex ?? '#1F2323';
            const secondaryHex = product.colors[0]?.secondaryHex;
            const cardTitle =
              product.shortTitle ||
              `${product.modelName} - ${product.defaultStorage} - ${product.defaultColor} - ${product.defaultCondition}`;

            return (
              <article
                key={`${product.id}-${index}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${products.length}`}
                className="w-[230px] shrink-0 snap-start bg-white sm:w-[275px] lg:w-[305px]"
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'product', id: product.id })}
                  className="group flex h-full w-full flex-col justify-between p-4 text-left transition hover:bg-[#FAFAFA]"
                >
                  {/* Top Badge + Image */}
                  <div>
                    <div className="mb-2 min-h-[24px]">
                      {product.badge === 'Flash Sale' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF0F1] px-2.5 py-0.5 text-[11px] font-bold text-[#E20A45]">
                          <Flame size={12} className="fill-[#E20A45]" aria-hidden="true" />
                          Flash Sale
                        </span>
                      )}
                      {product.badge === '5% EXTRA OFF' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF0F1] px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#E20A45]">
                          <Tag size={11} className="fill-[#E20A45]" aria-hidden="true" />
                          5% EXTRA OFF
                        </span>
                      )}
                    </div>

                    <div className="mx-auto flex h-[140px] w-full items-center justify-center overflow-hidden">
                      <div className="h-[132px] w-[180px] transition-transform duration-300 group-hover:scale-105">
                        <DeviceVisual
                          shape={product.shape}
                          imageUrl={product.imageUrl}
                          colorHex={defaultHex}
                          secondaryHex={secondaryHex}
                          alt={cardTitle}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Title & Pricing */}
                  <div className="mt-4">
                    <h3 className="line-clamp-2 min-h-[38px] text-[13px] font-medium leading-[1.4] text-[#1F2323]">
                      {cardTitle}
                    </h3>

                    <div className="mt-5">
                      {product.newPrice > product.price && product.badge ? (
                        <p className="text-[11px] text-gray-400">
                          new{' '}
                          <span className="line-through">
                            ${product.newPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                        </p>
                      ) : (
                        <div className="h-[16px]" aria-hidden="true" />
                      )}

                      <div className="mt-0.5 flex items-center gap-2">
                        <span className="text-base font-bold tracking-tight text-[#1F2323]">
                          ${split.whole}
                          <sup className="text-[10px] font-bold" style={{ top: '-0.38em' }}>
                            .{split.cents}
                          </sup>
                        </span>
                        {product.discountPercent > 0 && product.badge && (
                          <span className="inline-flex h-5 items-center rounded bg-[#FEF0F1] px-1.5 text-[11px] font-bold text-[#E20A45]">
                            -{product.discountPercent}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {statusMessage}
        </p>
      </div>
    </section>
  );
}

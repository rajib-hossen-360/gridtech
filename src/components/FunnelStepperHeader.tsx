import React from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { DeviceVisual } from '@/components/DeviceVisual';
import { GridtechLogo } from '@/components/ReebeloMarks';
import { CartItem, RouteState } from '@/types/store';

interface FunnelStepperHeaderProps {
  activeStep: 1 | 2 | 3;
  lastAddedItem?: CartItem;
  onNavigate: (route: RouteState) => void;
  onBack?: () => void;
}

export function FunnelStepperHeader({
  activeStep,
  lastAddedItem,
  onNavigate,
  onBack,
}: FunnelStepperHeaderProps) {
  const steps = [
    { num: 1, label: 'Accessories', route: { page: 'accessories' } as RouteState },
    { num: 2, label: 'Cart', route: { page: 'cart' } as RouteState },
    { num: 3, label: 'Checkout', route: { page: 'checkout' } as RouteState },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {activeStep === 1 && lastAddedItem ? (
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to product"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#1F2323] hover:bg-gray-100"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="relative h-10 w-10 shrink-0 rounded-md border border-gray-200 bg-white p-1">
              <DeviceVisual
                shape={lastAddedItem.shape}
                imageUrl={lastAddedItem.imageUrl}
                colorHex={lastAddedItem.colorHex}
                lazy={false}
              />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#00B67A] text-white">
                <Check size={10} strokeWidth={3} />
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#008A5E]">Added to cart</p>
              <p className="truncate text-xs text-gray-600">
                <strong className="font-bold text-[#1F2323]">{lastAddedItem.title}</strong>
                {lastAddedItem.subtitle ? ` • ${lastAddedItem.subtitle}` : ''}
              </p>
            </div>
          </div>
        ) : (
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            aria-label="Back to Gridtech home"
          >
            <GridtechLogo size="md" />
          </a>
        )}

        {/* Stepper */}
        <nav aria-label="Checkout progress">
          <ol className="flex items-center gap-3 text-xs sm:gap-5">
            {steps.map((step, idx) => {
              const isCurrent = activeStep === step.num;
              const isCompleted = activeStep > step.num;
              return (
                <li
                  key={step.num}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate(step.route)}
                    className={`flex items-center gap-2 font-semibold transition ${
                      isCurrent
                        ? 'text-[#1F2323]'
                        : isCompleted
                        ? 'text-[#1F2323] hover:underline'
                        : 'text-gray-400'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                        isCurrent
                          ? 'bg-[#1F2323] text-white'
                          : isCompleted
                          ? 'bg-[#00B67A] text-white'
                          : 'border border-gray-300 bg-white text-gray-400'
                      }`}
                    >
                      {isCompleted ? <Check size={12} strokeWidth={3} /> : step.num}
                    </span>
                    <span>{step.label}</span>
                  </button>
                  {idx < steps.length - 1 && (
                    <span className="hidden h-px w-8 bg-gray-200 sm:inline-block" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </header>
  );
}

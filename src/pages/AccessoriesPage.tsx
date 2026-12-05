import React from 'react';
import { Check } from 'lucide-react';
import { accessoriesCatalog, formatSplitPrice } from '@/data/catalog';
import { DeviceVisual } from '@/components/DeviceVisual';
import { FunnelStepperHeader } from '@/components/FunnelStepperHeader';
import { AccessoryItem, CartItem, RouteState } from '@/types/store';

interface AccessoriesPageProps {
  cart: CartItem[];
  lastAddedItem?: CartItem;
  onAddAccessory: (acc: AccessoryItem) => void;
  onNavigate: (route: RouteState) => void;
}

export function AccessoriesPage({
  cart,
  lastAddedItem,
  onAddAccessory,
  onNavigate,
}: AccessoriesPageProps) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + (item.price + (item.protectionAdded ? item.protectionPrice : 0)) * item.quantity,
    0
  );
  const splitTotal = formatSplitPrice(subtotal);

  const isAdded = (accId: string) => cart.some((item) => item.productId === accId);

  const renderAccessoryCard = (acc: AccessoryItem) => {
    const split = formatSplitPrice(acc.price);
    const added = isAdded(acc.id);
    return (
      <div
        key={acc.id}
        className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4"
      >
        <div className="mx-auto flex h-32 w-full items-center justify-center">
          <div className="h-28 w-28">
            <DeviceVisual shape={acc.shape} imageUrl={acc.imageUrl} alt={acc.title} />
          </div>
        </div>
        <h3 className="mt-3 line-clamp-2 min-h-[38px] text-xs font-medium text-[#1F2323]">
          {acc.title}
        </h3>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#1F2323]">
            ${split.whole}
            <sup className="text-[9px]">.{split.cents}</sup>
          </span>
          <button
            type="button"
            onClick={() => onAddAccessory(acc)}
            className={`inline-flex items-center gap-1 rounded-md border px-5 py-1.5 text-xs font-bold transition ${
              added
                ? 'border-[#008A5E] bg-[#E6F8F1] text-[#008A5E]'
                : 'border-gray-300 bg-white text-[#1F2323] hover:border-[#1F2323] hover:bg-[#1F2323] hover:text-white'
            }`}
          >
            {added ? (
              <>
                <Check size={12} /> Added
              </>
            ) : (
              'Add'
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] pb-28">
      <FunnelStepperHeader
        activeStep={1}
        lastAddedItem={lastAddedItem ?? cart[0]}
        onNavigate={onNavigate}
        onBack={() =>
          lastAddedItem
            ? onNavigate({ page: 'product', id: lastAddedItem.productId })
            : onNavigate({ page: 'home' })
        }
      />

      <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
        {/* Complete your setup */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm">
          <h1 className="mb-4 text-base font-bold text-[#1F2323] sm:text-lg">
            Complete your setup
          </h1>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {accessoriesCatalog.slice(0, 4).map(renderAccessoryCard)}
          </div>
        </section>

        {/* More accessories */}
        <section className="mt-8">
          <h2 className="mb-4 text-base font-bold text-[#1F2323] sm:text-lg">More accessories</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {accessoriesCatalog.slice(4).map(renderAccessoryCard)}
          </div>
        </section>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() =>
              lastAddedItem
                ? onNavigate({ page: 'product', id: lastAddedItem.productId })
                : onNavigate({ page: 'home' })
            }
            className="text-xs font-medium text-[#1F2323] underline sm:text-sm"
          >
            Back to product
          </button>

          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-[11px] text-gray-500">
                Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </p>
              <p className="text-base font-extrabold text-[#1F2323] sm:text-lg">
                ${splitTotal.whole}
                <sup className="text-[10px]">.{splitTotal.cents}</sup>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'cart' })}
              className="rounded-md bg-[#1F2323] px-7 py-3 text-sm font-bold text-white transition hover:bg-black"
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

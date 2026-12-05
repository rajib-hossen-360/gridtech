import React from 'react';
import { Check, RefreshCw, ShoppingBag, X } from 'lucide-react';
import { accessoriesCatalog, formatSplitPrice } from '@/data/catalog';
import { DeviceVisual } from '@/components/DeviceVisual';
import { FunnelStepperHeader } from '@/components/FunnelStepperHeader';
import { PaymentBadgesStrip } from '@/components/ReebeloMarks';
import { AccessoryItem, CartItem, RouteState } from '@/types/store';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQty: (skuKey: string, qty: number) => void;
  onToggleProtection: (skuKey: string, enabled: boolean) => void;
  onRemoveItem: (skuKey: string) => void;
  onAddAccessory: (acc: AccessoryItem) => void;
  onNavigate: (route: RouteState) => void;
}

export function CartPage({
  cart,
  onUpdateQty,
  onToggleProtection,
  onRemoveItem,
  onAddAccessory,
  onNavigate,
}: CartPageProps) {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + (item.price + (item.protectionAdded ? item.protectionPrice : 0)) * item.quantity,
    0
  );
  const splitSubtotal = formatSplitPrice(subtotal);

  return (
    <div className="min-h-screen bg-[#F9F9F9] pb-16">
      <FunnelStepperHeader activeStep={2} onNavigate={onNavigate} />

      <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
        <h1 className="mb-5 text-lg font-bold text-[#1F2323] sm:text-xl">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <ShoppingBag size={40} className="mx-auto text-gray-300" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#1F2323]">Your cart is empty</h2>
            <p className="mt-1 text-sm text-gray-500">
              Explore Cyber Week deals and certified refurbished tech up to 70% off.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collection', slug: 'hot-deals' })}
              className="mt-6 rounded-md bg-[#1F2323] px-7 py-3 text-sm font-bold text-white hover:bg-black"
            >
              Shop Cyber Week Deals
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-6 md:grid-cols-[1.55fr_0.9fr]">
            {/* Left Column: Line Items */}
            <div className="min-w-0 space-y-4">
              {cart.map((item) => {
                const lineTotal = item.price * item.quantity;
                const splitItem = formatSplitPrice(lineTotal);
                const savings = Math.max(0, (item.newPrice - item.price) * item.quantity);

                return (
                  <div
                    key={item.skuKey}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 sm:flex-nowrap">
                      <div className="flex min-w-0 flex-1 items-start gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            !item.isAccessory && onNavigate({ page: 'product', id: item.productId })
                          }
                          className="h-20 w-20 shrink-0 rounded-lg border border-gray-100 bg-white p-1"
                        >
                          <DeviceVisual
                            shape={item.shape}
                            imageUrl={item.imageUrl}
                            colorHex={item.colorHex}
                            lazy={false}
                          />
                        </button>
                        <div>
                          <h2 className="text-sm font-bold text-[#1F2323] sm:text-base">
                            {item.title}
                          </h2>
                          <p className="mt-0.5 text-xs text-gray-600">{item.subtitle}</p>
                          <span className="mt-2.5 inline-block rounded-full border border-gray-200 bg-[#F9F9F9] px-3 py-1 text-[11px] font-medium text-[#1F2323]">
                            <strong className="font-bold">FREE</strong> Delivery
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <p className="text-base font-bold text-[#1F2323] sm:text-lg">
                          ${splitItem.whole}
                          <sup className="text-[10px]">.{splitItem.cents}</sup>
                        </p>
                        {savings > 0 && (
                          <div className="mt-1 flex items-center gap-2 text-xs">
                            <span className="rounded bg-[#E6F8F1] px-2 py-0.5 font-bold text-[#008A5E]">
                              Save ${savings.toFixed(2)}
                            </span>
                            <span className="text-gray-400 line-through">
                              ${(item.newPrice * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        )}
                        <div className="mt-3 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.skuKey)}
                            className="text-xs font-medium text-gray-500 hover:text-[#E20A45] hover:underline"
                          >
                            Remove
                          </button>
                          <label htmlFor={`qty-${item.skuKey}`} className="visually-hidden">
                            Quantity for {item.title}
                          </label>
                          <select
                            id={`qty-${item.skuKey}`}
                            value={item.quantity}
                            onChange={(e) => onUpdateQty(item.skuKey, Number(e.target.value))}
                            className="h-8 rounded-md border border-gray-300 bg-white px-2 text-xs font-semibold text-[#1F2323]"
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n} value={n}>
                                Qty {n}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* ReebeloCare Protection Radio Cards for devices */}
                    {!item.isAccessory && item.protectionPrice > 0 && (
                      <div className="mt-5 border-t border-gray-100 pt-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#1F2323]">
                          <span className="uppercase tracking-wider text-gray-500">
                            PROTECT YOUR DEVICE WITH
                          </span>
                          <span>
                            Reebelo<span className="text-[#008A5E]">Care</span>
                          </span>
                        </div>

                        <div className="grid gap-3 md:grid-cols-2">
                          {/* Standard Warranty */}
                          <button
                            type="button"
                            onClick={() => onToggleProtection(item.skuKey, false)}
                            className={`rounded-xl border p-4 text-left transition ${
                              !item.protectionAdded
                                ? 'border-[#1F2323] ring-1 ring-[#1F2323]'
                                : 'border-gray-200 hover:border-gray-400'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-2 text-xs font-bold text-[#1F2323]">
                                <span
                                  className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                    !item.protectionAdded ? 'border-[#1F2323]' : 'border-gray-300'
                                  }`}
                                >
                                  {!item.protectionAdded && (
                                    <span className="h-2 w-2 rounded-full bg-[#1F2323]" />
                                  )}
                                </span>
                                Standard Warranty
                              </span>
                              <span className="text-xs font-bold">Free</span>
                            </div>
                            <ul className="mt-3 space-y-1.5 text-[11px] text-gray-700">
                              <li className="flex items-center gap-1.5">
                                <Check size={13} className="text-[#008A5E]" />
                                30-Day Free Returns
                              </li>
                              <li className="flex items-center gap-1.5">
                                <Check size={13} className="text-[#008A5E]" />
                                12 Months Essential Care
                              </li>
                              <li className="flex items-center gap-1.5 text-gray-400">
                                <X size={13} />
                                Accidental damage not included
                              </li>
                            </ul>
                          </button>

                          {/* 24-Month Protection */}
                          <button
                            type="button"
                            onClick={() => onToggleProtection(item.skuKey, true)}
                            className={`relative rounded-xl border p-4 text-left transition ${
                              item.protectionAdded
                                ? 'border-[#008A5E] bg-[#E6F8F1]/25 ring-1 ring-[#008A5E]'
                                : 'border-gray-200 hover:border-gray-400'
                            }`}
                          >
                            <span className="absolute -top-2.5 right-4 rounded bg-[#C7F5E4] px-2 py-0.5 text-[10px] font-bold text-[#00704B]">
                              Recommended
                            </span>
                            <div className="flex items-start justify-between gap-2">
                              <span className="flex items-center gap-2 text-xs font-bold text-[#1F2323]">
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                    item.protectionAdded ? 'border-[#008A5E]' : 'border-gray-300'
                                  }`}
                                >
                                  {item.protectionAdded && (
                                    <span className="h-2 w-2 rounded-full bg-[#008A5E]" />
                                  )}
                                </span>
                                Add 24-Month Protection
                              </span>
                              <span className="text-right text-xs">
                                <strong className="block font-bold text-[#1F2323]">
                                  ${item.protectionPrice.toFixed(2)}
                                </strong>
                                <span className="text-[10px] text-gray-500">
                                  only ${(item.protectionPrice / 24).toFixed(2)}/mth
                                </span>
                              </span>
                            </div>
                            <ul className="mt-3 space-y-1.5 text-[11px] text-gray-700">
                              <li className="flex items-center gap-1.5">
                                <Check size={13} className="text-[#008A5E]" />
                                30-Day Free Returns
                              </li>
                              <li className="flex items-center gap-1.5">
                                <Check size={13} className="text-[#008A5E]" />
                                24 Months Comprehensive Care
                              </li>
                              <li className="flex items-center gap-1.5">
                                <Check size={13} className="text-[#008A5E]" />
                                Covers cracked screens, drops, water damage and battery faults
                              </li>
                            </ul>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ page: 'accessories', lastAddedSkuId: item.skuKey })
                          }
                          className="mt-4 inline-block text-xs font-medium text-[#1F2323] underline"
                        >
                          + Add accessories for your {item.title}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Summary Box */}
            <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-[#1F2323]">Summary</h2>

              <div className="mt-4 space-y-2.5 border-b border-gray-100 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Items ({totalCount})
                  </span>
                  <span className="font-semibold text-[#1F2323]">
                    ${splitSubtotal.whole}.{splitSubtotal.cents}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="rounded bg-[#E6F8F1] px-2 py-0.5 text-[11px] font-bold text-[#008A5E]">
                    FREE
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-base font-bold text-[#1F2323]">Total</span>
                <span className="text-xl font-bold text-[#1F2323]">
                  ${splitSubtotal.whole}
                  <sup className="text-[11px]">.{splitSubtotal.cents}</sup>
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg bg-[#F5F6F7] px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-2 font-medium text-[#1F2323]">
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Trade in and get $30-$800</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'buyback' })}
                  className="font-bold text-[#1F2323] underline"
                >
                  Add
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'checkout' })}
                className="mt-4 min-h-[50px] w-full rounded-md bg-[#1F2323] text-sm font-bold text-white transition hover:bg-black"
              >
                Checkout
              </button>

              <div className="mt-5">
                <PaymentBadgesStrip />
              </div>
            </aside>
          </div>
        )}

        {/* Recommended accessories below cart */}
        <section className="mt-10 border-t border-gray-200 pt-8">
          <h2 className="mb-4 text-base font-bold text-[#1F2323] sm:text-lg">
            Recommended accessories
          </h2>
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
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1F2323]">
                      ${split.whole}
                      <sup className="text-[9px]">.{split.cents}</sup>
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddAccessory(acc)}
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
    </div>
  );
}

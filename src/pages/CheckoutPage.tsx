import React, { useState } from 'react';
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { formatSplitPrice } from '@/data/catalog';
import { DeviceVisual } from '@/components/DeviceVisual';
import { FunnelStepperHeader } from '@/components/FunnelStepperHeader';
import { PaymentBadgesStrip } from '@/components/ReebeloMarks';
import { CartItem, RouteState } from '@/types/store';

interface CheckoutPageProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (route: RouteState) => void;
}

export function CheckoutPage({ cart, onClearCart, onNavigate }: CheckoutPageProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber] = useState(`RB-${Math.floor(100000 + Math.random() * 899999)}`);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'klarna'>('card');

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + (item.price + (item.protectionAdded ? item.protectionPrice : 0)) * item.quantity,
    0
  );
  const splitSubtotal = formatSplitPrice(subtotal);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setOrderPlaced(true);
    onClearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] pb-16">
        <FunnelStepperHeader activeStep={3} onNavigate={onNavigate} />
        <div className="mx-auto max-w-[680px] px-4 pt-12">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F8F1] text-[#008A5E]">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-[#1F2323]">
              Thank you for your order!
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Order <strong className="text-[#1F2323]">{orderNumber}</strong> is confirmed and
              being prepared by our certified technicians.
            </p>
            <div className="mt-6 rounded-xl bg-[#98F6FB]/25 p-4 text-xs text-[#1F2323]">
              Confirmation sent to <strong>{email || 'your email'}</strong> • Includes 12-Month
              Warranty &amp; 30-Day Risk-Free Trial.
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="mt-6 rounded-md bg-[#1F2323] px-8 py-3 text-sm font-bold text-white hover:bg-black"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] pb-16">
      <FunnelStepperHeader activeStep={3} onNavigate={onNavigate} />

      <div className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 md:grid-cols-[1.35fr_0.95fr]">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            aria-label="Checkout shipping and payment form"
          >
            <div>
              <h1 className="text-lg font-bold text-[#1F2323]">Express Checkout</h1>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-black py-2.5 text-xs font-bold text-white"
                >
                  <svg width="11" height="13" viewBox="0 0 14 17" fill="#FFFFFF" aria-hidden="true">
                    <path d="M11.6 9.1c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 .9 7.9.7.9 1.4 2 2.5 1.9 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1 0 1.8-1 2.4-1.9.8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-2-2.9zM9.6 3.1c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.8-.5 2.3-1.2z" />
                  </svg>
                  <span>Pay</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className="rounded-lg bg-[#FFC439] py-2.5 text-xs font-extrabold italic text-[#003087]"
                >
                  PayPal
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('klarna')}
                  className="rounded-lg bg-[#FFB3C7] py-2.5 text-xs font-extrabold text-[#1F2323]"
                >
                  Klarna.
                </button>
              </div>
            </div>

            <fieldset className="space-y-4 border-t border-gray-100 pt-5">
              <legend className="text-sm font-bold text-[#1F2323]">Contact &amp; Shipping</legend>

              <div>
                <label htmlFor="checkout-email" className="mb-1 block text-xs font-semibold">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#1F2323]"
                />
              </div>

              <div>
                <label htmlFor="checkout-fullname" className="mb-1 block text-xs font-semibold">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkout-fullname"
                  name="full_name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Example"
                  className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#1F2323]"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="mb-1 block text-xs font-semibold">
                  Street address <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  name="address"
                  required
                  rows={2}
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="1234 Demo Street, Apt 101, Sample City, US"
                  className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-[#1F2323]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-zip" className="mb-1 block text-xs font-semibold">
                    ZIP or postal code
                  </label>
                  <input
                    id="checkout-zip"
                    name="postal-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="00000"
                    className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#1F2323]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="mb-1 block text-xs font-semibold">
                    Phone for delivery updates
                  </label>
                  <input
                    id="checkout-phone"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 010-2026"
                    className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#1F2323]"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="space-y-3 border-t border-gray-100 pt-5">
              <legend className="text-sm font-bold text-[#1F2323]">Payment Method</legend>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gray-200 p-3 text-xs font-semibold">
                <input
                  type="radio"
                  name="payMethod"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="accent-[#1F2323]"
                />
                <span>Credit or Debit Card</span>
              </label>

              {paymentMethod === 'card' && (
                <div className="grid gap-3 rounded-lg bg-[#F9F9F9] p-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="cc-num" className="mb-1 block text-[11px] font-semibold">
                      Card number
                    </label>
                    <input
                      id="cc-num"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      required
                      placeholder="4242 4242 4242 4242"
                      className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cc-exp" className="mb-1 block text-[11px] font-semibold">
                      Expiration (MM/YY)
                    </label>
                    <input
                      id="cc-exp"
                      type="text"
                      autoComplete="cc-exp"
                      required
                      placeholder="08/29"
                      className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cc-csc" className="mb-1 block text-[11px] font-semibold">
                      Security code
                    </label>
                    <input
                      id="cc-csc"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      required
                      placeholder="123"
                      className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-xs outline-none"
                    />
                  </div>
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gray-200 p-3 text-xs font-semibold">
                <input
                  type="radio"
                  name="payMethod"
                  checked={paymentMethod === 'paypal'}
                  onChange={() => setPaymentMethod('paypal')}
                  className="accent-[#1F2323]"
                />
                <span>PayPal / Pay in 4</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gray-200 p-3 text-xs font-semibold">
                <input
                  type="radio"
                  name="payMethod"
                  checked={paymentMethod === 'klarna'}
                  onChange={() => setPaymentMethod('klarna')}
                  className="accent-[#1F2323]"
                />
                <span>Klarna 4 Interest-Free Payments</span>
              </label>
            </fieldset>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md bg-[#1F2323] text-sm font-bold text-white transition hover:bg-black disabled:opacity-50"
            >
              <Lock size={15} aria-hidden="true" />
              <span>
                Place Order (${splitSubtotal.whole}.{splitSubtotal.cents})
              </span>
            </button>
          </form>

          {/* Right Order Summary */}
          <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#1F2323]">Order Summary</h2>
            <ul className="mt-4 divide-y divide-gray-100">
              {cart.map((item) => (
                <li key={item.skuKey} className="flex items-center gap-3 py-3">
                  <div className="h-12 w-12 shrink-0 rounded border border-gray-100 p-1">
                    <DeviceVisual
                      shape={item.shape}
                      imageUrl={item.imageUrl}
                      colorHex={item.colorHex}
                      lazy={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="truncate font-bold text-[#1F2323]">{item.title}</p>
                    <p className="truncate text-gray-500">
                      Qty {item.quantity} {item.protectionAdded ? '• +24m ReebeloCare' : ''}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#1F2323]">
                    $
                    {(
                      (item.price + (item.protectionAdded ? item.protectionPrice : 0)) *
                      item.quantity
                    ).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="font-bold text-[#008A5E]">FREE</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#1F2323]">
                <span>Total</span>
                <span>
                  ${splitSubtotal.whole}.{splitSubtotal.cents}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-lg bg-[#98F6FB]/25 p-3 text-[11px] font-medium text-[#1F2323]">
              <ShieldCheck size={16} className="shrink-0" />
              <span>Covered by 12-Month Reebelo Warranty &amp; 30-Day Returns.</span>
            </div>

            <div className="mt-5">
              <PaymentBadgesStrip />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

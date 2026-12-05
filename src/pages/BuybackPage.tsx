import React, { useState } from 'react';
import { CheckCircle2, DollarSign, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { DeviceVisual } from '@/components/DeviceVisual';
import { TrustBannerCard } from '@/components/TrustBannerCard';
import { RouteState } from '@/types/store';

interface BuybackPageProps {
  onNavigate: (route: RouteState) => void;
  onShowToast: (msg: string) => void;
}

const BUYBACK_DEVICES = [
  {
    id: 'bb-15pro',
    label: 'iPhone 15 Pro Max',
    baseValue: 640,
    color: '#B9B5AC',
    imageUrl: 'https://cdn.reebelo.com/pim/products/P-IPHONE15PROMAX/NAT-image-0.jpg',
  },
  {
    id: 'bb-15',
    label: 'iPhone 15',
    baseValue: 410,
    color: '#F7D0DA',
    imageUrl: 'https://cdn.reebelo.com/pim/products/P-IPHONE15/PIN-image-0.jpg',
  },
  {
    id: 'bb-14pro',
    label: 'iPhone 14 Pro Max',
    baseValue: 390,
    color: '#584B68',
    imageUrl: 'https://cdn.reebelo.com/pim/products/P-IPHONE14PROMAX/DPR-image-0.jpg',
  },
  {
    id: 'bb-13',
    label: 'iPhone 13',
    baseValue: 235,
    color: '#1B2028',
    imageUrl: 'https://cdn.reebelo.com/pim/products/P-IPHONE13/MID-image-0.jpg',
  },
  {
    id: 'bb-s24u',
    label: 'Samsung Galaxy S24 Ultra',
    baseValue: 520,
    color: '#8A8985',
    imageUrl: 'https://cdn.reebelo.com/pim/products/P-SAMSUNGGALAXYS24ULTRA/GRY-image-0.jpg',
  },
  {
    id: 'bb-mba',
    label: 'MacBook Air M1 (2020)',
    baseValue: 540,
    color: '#63666A',
    imageUrl: 'https://cdn.reebelo.com/pim/products/P-APPLEMACBOOKAIR2020/GRY-image-0.jpg',
  },
];

export function BuybackPage({ onNavigate, onShowToast }: BuybackPageProps) {
  const [selectedDevice, setSelectedDevice] = useState(BUYBACK_DEVICES[0]);
  const [storage, setStorage] = useState<'128GB' | '256GB' | '512GB'>('256GB');
  const [condition, setCondition] = useState<'Flawless' | 'Good' | 'Cracked'>('Good');
  const [carrier, setCarrier] = useState<'Unlocked' | 'Carrier Locked'>('Unlocked');
  const [submitted, setSubmitted] = useState(false);

  const storageBonus = storage === '512GB' ? 65 : storage === '256GB' ? 30 : 0;
  const conditionFactor = condition === 'Flawless' ? 1.12 : condition === 'Good' ? 1 : 0.45;
  const carrierFactor = carrier === 'Unlocked' ? 1 : 0.85;
  const quote = Math.round((selectedDevice.baseValue + storageBonus) * conditionFactor * carrierFactor);

  return (
    <div className="pb-14">
      {/* Dark Hero */}
      <section className="bg-[#1F2323] px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-[#98F6FB] px-3 py-1 text-xs font-bold text-[#1F2323]">
              Reebelo BuyBack
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Sell Your Device for <span className="text-[#98F6FB]">Instant Cash</span>
            </h1>
            <p className="mt-3 text-sm text-gray-300">
              Lock in a 14-day quote, print your free insured UPS label, and get paid within 48 hours of inspection.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-xs font-medium text-gray-200">
              <span className="inline-flex items-center gap-1.5">
                <Truck size={15} className="text-[#98F6FB]" /> Free Prepaid Shipping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-[#98F6FB]" /> Certified Data Wipe
              </span>
              <span className="inline-flex items-center gap-1.5">
                <DollarSign size={15} className="text-[#98F6FB]" /> Fast Payouts
              </span>
            </div>
          </div>

          <div className="mx-auto flex h-56 w-72 items-center justify-center rounded-2xl bg-white p-4 shadow-md">
            <DeviceVisual
              shape={selectedDevice.id === 'bb-mba' ? 'macbook' : 'iphone-pro'}
              imageUrl={selectedDevice.imageUrl}
              colorHex={selectedDevice.color}
              lazy={false}
              alt={selectedDevice.label}
            />
          </div>
        </div>
      </section>

      {/* Quote Calculator */}
      <section className="mx-auto -mt-6 max-w-[1000px] px-4 sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md sm:p-8">
          <h2 className="text-lg font-bold text-[#1F2323]">1. Choose your device</h2>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {BUYBACK_DEVICES.map((dev) => {
              const active = dev.id === selectedDevice.id;
              return (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => {
                    setSelectedDevice(dev);
                    setSubmitted(false);
                  }}
                  className={`rounded-lg border px-3 py-3 text-left text-xs font-bold transition ${
                    active
                      ? 'border-[#1F2323] bg-[#98F6FB]/25 ring-1 ring-[#1F2323]'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {dev.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider">Storage</p>
              <div className="flex gap-2">
                {(['128GB', '256GB', '512GB'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStorage(st)}
                    className={`flex-1 rounded-md border py-2 text-xs font-semibold ${
                      storage === st ? 'border-[#1F2323] bg-[#1F2323] text-white' : 'border-gray-300'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider">Condition</p>
              <div className="flex gap-2">
                {(['Flawless', 'Good', 'Cracked'] as const).map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setCondition(cond)}
                    className={`flex-1 rounded-md border py-2 text-xs font-semibold ${
                      condition === cond
                        ? 'border-[#1F2323] bg-[#1F2323] text-white'
                        : 'border-gray-300'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider">Carrier</p>
              <div className="flex gap-2">
                {(['Unlocked', 'Carrier Locked'] as const).map((car) => (
                  <button
                    key={car}
                    type="button"
                    onClick={() => setCarrier(car)}
                    className={`flex-1 rounded-md border py-2 text-xs font-semibold ${
                      carrier === car
                        ? 'border-[#1F2323] bg-[#1F2323] text-white'
                        : 'border-gray-300'
                    }`}
                  >
                    {car}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Payout Summary Box */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#98F6FB]/30 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                Your Estimated Payout
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#1F2323]">${quote}.00</p>
              <p className="mt-1 text-xs text-gray-600">
                {selectedDevice.label} • {storage} • {condition} • {carrier}
              </p>
            </div>

            {submitted ? (
              <div className="flex items-center gap-2 rounded-lg bg-[#E6F8F1] px-4 py-3 text-xs font-bold text-[#008A5E]">
                <CheckCircle2 size={18} />
                <span>Free Shipping Label Locked! Check your email for drop-off instructions.</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(true);
                    onShowToast(`Locked in $${quote}.00 trade-in offer for ${selectedDevice.label}`);
                  }}
                  className="rounded-md bg-[#1F2323] px-7 py-3.5 text-sm font-bold text-white hover:bg-black"
                >
                  Lock In ${quote}.00 Offer
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'collection', slug: 'apple-iphone' })}
                  className="rounded-md border border-[#1F2323] bg-white px-5 py-3.5 text-sm font-bold text-[#1F2323] hover:bg-gray-50"
                >
                  Trade-In &amp; Upgrade
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-[1000px] px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: <PackageCheck size={20} />, title: '1. Get Instant Quote', desc: 'Answer 3 quick questions to see your guaranteed 14-day valuation.' },
            { icon: <Truck size={20} />, title: '2. Ship for Free', desc: 'Drop off with our insured prepaid shipping label at any UPS location.' },
            { icon: <DollarSign size={20} />, title: '3. Get Paid Fast', desc: 'Receive PayPal, Venmo, or Direct Bank transfer within 48 hours.' },
          ].map((step) => (
            <div key={step.title} className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#98F6FB]/50 text-[#1F2323]">
                {step.icon}
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#1F2323]">{step.title}</h3>
              <p className="mt-1 text-xs text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6">
        <TrustBannerCard />
      </div>
    </div>
  );
}

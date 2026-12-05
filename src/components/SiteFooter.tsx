import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { DUMMY_CONTACT } from '@/data/contactInfo';
import { GridtechLogo, PaymentBadgesStrip, UsFlagIcon } from '@/components/ReebeloMarks';
import { RouteState } from '@/types/store';

interface SiteFooterProps {
  onNavigate: (route: RouteState) => void;
  onShowToast: (msg: string) => void;
}

export function SiteFooter({ onNavigate, onShowToast }: SiteFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    onShowToast('Subscribed! Watch your inbox for Reebelo Cyber Week offers.');
    setEmail('');
  };

  return (
    <footer className="bg-[#1F2323] text-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        {/* Brand Logo in Footer */}
        <div className="mb-8 flex items-center justify-between border-b border-white/15 pb-6">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            aria-label="Gridtech Home"
          >
            <GridtechLogo dark size="md" />
          </button>
          <span className="text-xs text-gray-300">Certified Refurbished Tech</span>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr]">
          {/* Column 1: ABOUT */}
          <div>
            <h4 className="mb-4 text-left text-xs font-black uppercase tracking-wider text-white">
              ABOUT
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:underline"
                >
                  About Reebelo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:underline"
                >
                  Our Blog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'product', id: 'iphone-15' })}
                  className="hover:underline"
                >
                  Customer Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: TERMS */}
          <div>
            <h4 className="mb-4 text-left text-xs font-black uppercase tracking-wider text-white">
              TERMS
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-200">
              {[
                'Warranty & Refunds',
                'Shipping Policy',
                'Terms of Service',
                'Privacy Policy',
                'DMCA Policy',
                'Do Not Sell or Share My Personal Information',
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'help' })}
                    className="text-left hover:underline"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: HELP */}
          <div>
            <h4 className="mb-4 text-left text-xs font-black uppercase tracking-wider text-white">
              HELP
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'help' })}
                  className="hover:underline"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'help' })}
                  className="hover:underline"
                >
                  Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'buyback' })}
                  className="hover:underline"
                >
                  Sell on Reebelo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'business' })}
                  className="hover:underline"
                >
                  Reebelo for business
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'business' })}
                  className="hover:underline"
                >
                  Sales tax exemption
                </button>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'help' })}
              className="mt-5 inline-flex items-center justify-between gap-4 rounded-md bg-white px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#1F2323] transition hover:bg-[#98F6FB]"
            >
              <span>CONTACT US</span>
              <Mail size={15} aria-hidden="true" />
            </button>

            <ul className="mt-4 space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <Phone size={13} className="shrink-0 text-[#98F6FB]" aria-hidden="true" />
                <a href={DUMMY_CONTACT.phoneHref} className="hover:text-white hover:underline">
                  {DUMMY_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="shrink-0 text-[#98F6FB]" aria-hidden="true" />
                <a href={`mailto:${DUMMY_CONTACT.email}`} className="hover:text-white hover:underline">
                  {DUMMY_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={13} className="mt-0.5 shrink-0 text-[#98F6FB]" aria-hidden="true" />
                <span>
                  {DUMMY_CONTACT.address} ({DUMMY_CONTACT.location})
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section matching Reebelo left/bottom layout */}
        <div className="mt-10 max-w-[360px]">
          <p className="mb-3 text-[13px] font-medium text-gray-200">
            Unlock exclusive discounts, new arrivals, and daily deals.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2.5" aria-label="Newsletter subscription">
            <div>
              <label htmlFor="footer-newsletter-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 w-full rounded-md border border-transparent bg-white px-4 text-sm text-[#1F2323] outline-none placeholder:text-gray-500 focus:border-[#98F6FB]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#98F6FB] p-3 text-sm font-bold text-[#1F2323] transition hover:bg-[#92FAD5]"
            >
              {subscribed ? 'Subscribed!' : 'Subscribe'}
            </button>
          </form>
          <p className="mt-3 text-center text-[11px] text-gray-300">
            By subscribing, you accept our{' '}
            <button
              type="button"
              onClick={() => onNavigate({ page: 'help' })}
              className="underline hover:text-white"
            >
              Privacy Policy
            </button>
          </p>
          <p className="mt-2 text-center text-[10px] leading-relaxed text-gray-400">
            This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
          </p>
        </div>

        {/* Country + Social Icons Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <button
            type="button"
            onClick={() => onShowToast('United States storefront active (USD $)')}
            className="inline-flex h-10 items-center gap-3 rounded-md border border-white/25 bg-[#2B3030] px-4 text-xs font-medium text-white hover:border-white/50"
          >
            <UsFlagIcon className="h-3.5 w-5" />
            <span>English</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-4 text-white/90">
            {DUMMY_CONTACT.socials.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                title={`${soc.name}: ${soc.handle}`}
                aria-label={`Follow on ${soc.name} (${soc.handle})`}
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast(`${soc.name}: ${soc.handle} (${soc.url})`);
                }}
                className="flex h-8 w-8 items-center justify-center rounded border border-white/25 text-xs font-bold transition hover:border-[#98F6FB] hover:text-[#98F6FB]"
              >
                {soc.symbol}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom White Trust & Payment Bar */}
      <div className="bg-white py-5 text-center text-[#1F2323]">
        <div className="mx-auto max-w-[1320px] px-4">
          <p className="mb-2 text-xs font-medium text-gray-600">100% Secure Payments</p>
          <PaymentBadgesStrip />
          <p className="mt-3 text-xs text-gray-700">
            © Gridtech Demo Store | EIN: {DUMMY_CONTACT.ein} | {DUMMY_CONTACT.address}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-gray-600">
            <span className="rounded border border-gray-200 px-2.5 py-1">
              Free Shipping to United States
            </span>
            <span className="rounded border border-gray-200 px-2.5 py-1">
              30-Day Returns in United States
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

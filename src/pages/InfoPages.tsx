import React, { useState } from 'react';
import { Building2, CheckCircle2, ChevronRight, HelpCircle, Leaf, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { DUMMY_CONTACT } from '@/data/contactInfo';
import { TrustBannerCard } from '@/components/TrustBannerCard';
import { RouteState } from '@/types/store';

export function HelpCenterPage({
  onShowToast,
  onNavigate,
}: {
  onShowToast: (msg: string) => void;
  onNavigate: (route: RouteState) => void;
}) {
  const [sent, setSent] = useState(false);

  const faqs = [
    {
      q: 'What does Reebelo’s 12-Month Warranty cover?',
      a: 'Every refurbished device purchased on Reebelo is backed by a complimentary 12-month warranty covering hardware failures, battery defects, and display malfunctions.',
    },
    {
      q: 'How does the 30-Day Risk-Free Trial work?',
      a: 'If you are not 100% happy with your device within 30 calendar days of delivery, request a prepaid return label from your account for a full refund.',
    },
    {
      q: 'Are phones unlocked for all carriers?',
      a: 'Devices labeled Unlocked work with AT&T, T-Mobile, Verizon, Mint, Visible, and international GSM/5G networks.',
    },
    {
      q: 'How fast is shipping?',
      a: 'Standard eco delivery across the continental United States is 100% free and typically arrives within 2–4 business days.',
    },
  ];

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-[#1F2323] p-8 text-white">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#98F6FB]">
          <HelpCircle size={15} />
          <span>Reebelo Help Center</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">How can we help you today?</h1>
        <p className="mt-2 max-w-2xl text-sm text-gray-300">
          Get instant answers about orders, 12-month warranty coverage, returns, and certified inspection standards.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#1F2323]">Frequently Asked Questions</h2>
          <div className="divide-y divide-gray-100">
            {faqs.map((faq) => (
              <details key={faq.q} className="reebelo-details group py-4">
                <summary className="flex items-center justify-between text-sm font-bold text-[#1F2323]">
                  <span>{faq.q}</span>
                  <ChevronRight size={16} className="transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            onShowToast('Support ticket received! Our team replies within 2 business hours.');
          }}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6"
        >
          <h2 className="text-base font-bold text-[#1F2323]">Contact Customer Care</h2>
          <div className="space-y-2 rounded-xl bg-[#F9F9F9] p-3.5 text-xs text-gray-700">
            <p className="flex items-center gap-2">
              <Phone size={14} className="shrink-0 text-[#1F2323]" aria-hidden="true" />
              <a href={DUMMY_CONTACT.phoneHref} className="font-semibold text-[#1F2323] hover:underline">
                {DUMMY_CONTACT.phone}
              </a>
              <span className="text-gray-500">• {DUMMY_CONTACT.hours}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail size={14} className="shrink-0 text-[#1F2323]" aria-hidden="true" />
              <a href={`mailto:${DUMMY_CONTACT.email}`} className="font-semibold text-[#1F2323] hover:underline">
                {DUMMY_CONTACT.email}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#1F2323]" aria-hidden="true" />
              <span>
                {DUMMY_CONTACT.address} — {DUMMY_CONTACT.location}
              </span>
            </p>
          </div>
          {sent ? (
            <div className="rounded-xl bg-[#E6F8F1] p-4 text-xs font-semibold text-[#008A5E]">
              <CheckCircle2 className="mb-2" size={20} />
              Message sent! A specialist will follow up shortly.
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="help-email" className="mb-1 block text-xs font-semibold">
                  Your Email
                </label>
                <input
                  id="help-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-10 w-full rounded-lg border border-gray-300 px-3 text-xs outline-none focus:border-[#1F2323]"
                />
              </div>
              <div>
                <label htmlFor="help-order" className="mb-1 block text-xs font-semibold">
                  Order Number (optional)
                </label>
                <input
                  id="help-order"
                  type="text"
                  placeholder="DEMO-000000"
                  className="h-10 w-full rounded-lg border border-gray-300 px-3 text-xs outline-none focus:border-[#1F2323]"
                />
              </div>
              <div>
                <label htmlFor="help-msg" className="mb-1 block text-xs font-semibold">
                  Message
                </label>
                <textarea
                  id="help-msg"
                  rows={3}
                  required
                  placeholder="Tell us how we can assist..."
                  className="w-full rounded-lg border border-gray-300 p-3 text-xs outline-none focus:border-[#1F2323]"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-[#1F2323] py-3 text-xs font-bold text-white hover:bg-black"
              >
                Send Message
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collection', slug: 'hot-deals' })}
            className="block w-full text-center text-xs font-semibold underline"
          >
            Browse Today&apos;s Top Deals
          </button>
        </form>
      </div>
    </div>
  );
}

export function BusinessPage({ onShowToast }: { onShowToast: (msg: string) => void }) {
  return (
    <div className="pb-12">
      <section className="reebelo-hero-mint px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1100px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F2323] px-3 py-1 text-xs font-bold text-white">
            <Building2 size={14} /> Reebelo for Business
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold text-[#1F2323] sm:text-4xl">
            Equip Your Team for Up to 60% Less — Sustainably.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-[#1F2323]/80">
            Bulk corporate fleets of Apple MacBooks, iPads, ThinkPads, and iPhones with dedicated account managers, NET-30 terms, and tax exemption support.
          </p>
          <button
            type="button"
            onClick={() =>
              onShowToast(
                `Enterprise demo contact: ${DUMMY_CONTACT.businessEmail} | ${DUMMY_CONTACT.phone}`
              )
            }
            className="mt-6 rounded-full bg-[#1F2323] px-6 py-3 text-sm font-bold text-white hover:bg-black"
          >
            Request Bulk Fleet Quote
          </button>
          <p className="mt-4 text-xs font-medium text-[#1F2323]/80">
            Business Desk: {DUMMY_CONTACT.businessEmail} • {DUMMY_CONTACT.phone} • {DUMMY_CONTACT.address}
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-[1100px] gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {[
          { icon: <ShieldCheck size={22} />, title: 'Enterprise 24-Month Care', desc: 'Rapid replacement SLA and MDM-ready wiped hardware.' },
          { icon: <Building2 size={22} />, title: 'Tax-Exempt Purchasing', desc: 'Instant sales tax exemption certificate onboarding.' },
          { icon: <Leaf size={22} />, title: 'ESG Impact Reporting', desc: 'Verified CO₂ savings certificate for every fleet order.' },
        ].map((card) => (
          <div key={card.title} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#98F6FB]/50">
              {card.icon}
            </div>
            <h2 className="mt-3 text-base font-bold text-[#1F2323]">{card.title}</h2>
            <p className="mt-1 text-xs text-gray-600">{card.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <TrustBannerCard />
      </div>
    </div>
  );
}

export function AboutPage({ onNavigate }: { onNavigate: (route: RouteState) => void }) {
  return (
    <div className="pb-12">
      <section className="bg-[#1F2323] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1000px] text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Our Mission: <span className="text-[#98F6FB]">Better Tech for a Better Future</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300">
            Reebelo is the fastest-growing marketplace for certified refurbished electronics across the US, Australia, and Asia-Pacific. Over 500,000 customers trust us to deliver flagship tech for up to 70% less while reducing global e-waste.
          </p>
          <p className="mx-auto mt-3 text-xs text-gray-400">
            Headquarters (Demo): {DUMMY_CONTACT.address} • {DUMMY_CONTACT.location} • {DUMMY_CONTACT.email}
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collection', slug: 'apple-iphone' })}
            className="mt-6 rounded-full bg-[#98F6FB] px-7 py-3 text-sm font-bold text-[#1F2323] hover:bg-[#92FAD5]"
          >
            Explore Refurbished Tech
          </button>
        </div>
      </section>
      <div className="mt-6">
        <TrustBannerCard />
      </div>
    </div>
  );
}

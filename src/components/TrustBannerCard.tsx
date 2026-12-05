import React from 'react';
import {
  BadgeCheck,
  CircleDollarSign,
  Leaf,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { GridtechMark, TrustpilotLogo, TrustpilotStars } from '@/components/ReebeloMarks';

export function TrustBannerCard() {
  const trustRows = [
    { icon: <CircleDollarSign size={18} className="text-[#1F2323]" />, text: 'Save up to 70%' },
    { icon: <ShieldCheck size={18} className="text-[#1F2323]" />, text: '12 Months Warranty' },
    { icon: <BadgeCheck size={18} className="text-[#1F2323]" />, text: 'Quality Tested by Experts' },
    { icon: <RefreshCw size={18} className="text-[#1F2323]" />, text: 'Risk-free 30-Day Trial' },
    {
      icon: <Leaf size={18} className="text-[#1F2323]" />,
      text: (
        <>
          Save up to 90% CO<sub>2</sub> vs new
        </>
      ),
    },
  ];

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8" aria-label="Gridtech Quality Promise">
      <div className="reebelo-trust-gradient relative rounded-2xl px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
        <div className="grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] text-[#1F2323] lg:text-[32px]">
              Premium Refurbished.
              <br />
              Trusted Quality.
            </h2>
            <p className="mt-4 text-sm text-[#1F2323]">
              <strong className="font-bold">4.7</strong> out of 5 based on{' '}
              <strong className="font-bold">101,544 reviews</strong>
            </p>
            <div className="mt-2.5 flex items-center gap-2.5">
              <TrustpilotStars boxSize="md" />
              <TrustpilotLogo />
            </div>
          </div>

          <div className="relative rounded-2xl bg-white px-6 py-2 shadow-sm">
            {/* Overlapping black Gridtech circle emblem */}
            <div
              className="absolute -right-3 -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#1F2323] shadow-md"
              aria-hidden="true"
            >
              <GridtechMark size={32} contained={false} color="#FFFFFF" />
            </div>

            <ul className="divide-y divide-gray-100">
              {trustRows.map((row, idx) => (
                <li key={idx} className="flex items-center gap-3.5 py-3.5 text-sm font-medium text-[#1F2323]">
                  <span className="shrink-0" aria-hidden="true">
                    {row.icon}
                  </span>
                  <span>{row.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

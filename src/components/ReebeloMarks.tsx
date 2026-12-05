import React, { useId } from 'react';

export function GridtechMark({
  size = 28,
  color = '#FFFFFF',
  accentColor,
  contained = true,
  dark = false,
  className = '',
}: {
  size?: number;
  color?: string;
  accentColor?: string;
  contained?: boolean;
  dark?: boolean;
  className?: string;
}) {
  const gradId = useId();
  const tileAccent = accentColor ?? `url(#${gradId})`;
  const primaryFill = contained ? '#FFFFFF' : color;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#98F6FB" />
          <stop offset="100%" stopColor="#92FAD5" />
        </linearGradient>
      </defs>
      {contained && (
        <>
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="9.5"
            fill={dark ? '#2B3030' : '#1F2323'}
          />
          <rect
            x="2.25"
            y="2.25"
            width="35.5"
            height="35.5"
            rx="8.75"
            stroke="#98F6FB"
            strokeOpacity={dark ? 0.35 : 0.2}
            strokeWidth="1.2"
          />
        </>
      )}
      {/* 4x4 Modular Grid "G" */}
      <rect x="8" y="8" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="14.4" y="8" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="20.8" y="8" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="27.2" y="8" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="8" y="14.4" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="8" y="20.8" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="20.8" y="20.8" width="4.8" height="4.8" rx="1.2" fill={tileAccent} />
      <rect x="27.2" y="20.8" width="4.8" height="4.8" rx="1.2" fill={tileAccent} />
      <rect x="8" y="27.2" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="14.4" y="27.2" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="20.8" y="27.2" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
      <rect x="27.2" y="27.2" width="4.8" height="4.8" rx="1.2" fill={primaryFill} />
    </svg>
  );
}

export function GridtechLogo({
  dark = false,
  size = 'md',
}: {
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 34 : 30;
  const textSize = size === 'sm' ? 'text-[19px]' : size === 'lg' ? 'text-[26px]' : 'text-[22px]';
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <GridtechMark size={iconSize} dark={dark} />
      <span
        className={`${textSize} font-extrabold tracking-[-0.03em] leading-none ${
          dark ? 'text-white' : 'text-[#1F2323]'
        }`}
      >
        Grid<span className={dark ? 'text-[#98F6FB]' : 'text-[#008A5E]'}>tech</span>
      </span>
    </span>
  );
}

export const ReebeloAperture = GridtechMark;
export const ReebeloLogo = GridtechLogo;

export function TrustpilotStars({
  boxSize = 'sm',
}: {
  boxSize?: 'sm' | 'md';
}) {
  const dim = boxSize === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const starSize = boxSize === 'sm' ? 10 : 12;
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label="4.7 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <span
          key={idx}
          style={
            idx === 4
              ? { background: 'linear-gradient(90deg, #00B67A 70%, #DCDCE6 70%)' }
              : { backgroundColor: '#00B67A' }
          }
          className={`inline-flex ${dim} items-center justify-center rounded-[1px]`}
        >
          <svg
            width={starSize}
            height={starSize}
            viewBox="0 0 24 24"
            fill="#FFFFFF"
            aria-hidden="true"
          >
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
          </svg>
        </span>
      ))}
    </span>
  );
}

export function TrustpilotLogo({
  compact = false,
  light = false,
}: {
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-bold ${
        light ? 'text-white' : 'text-[#1F2323]'
      }`}
    >
      <svg
        width={compact ? 14 : 16}
        height={compact ? 14 : 16}
        viewBox="0 0 24 24"
        fill="#00B67A"
        aria-hidden="true"
      >
        <path d="M12 1.5l3.09 6.67 7.36.92-5.41 5.09 1.4 7.32L12 17.92l-6.44 3.58 1.4-7.32-5.41-5.09 7.36-.92L12 1.5z" />
      </svg>
      <span className={compact ? 'text-xs' : 'text-[13px]'}>Trustpilot</span>
    </span>
  );
}

export function GridtechCertifiedBadge({ className = '' }: { className?: string }) {
  const certGradId = useId();
  return (
    <div
      className={`relative flex h-[62px] w-[62px] flex-col items-center justify-center select-none ${className}`}
      aria-label="Gridtech Certified"
    >
      <svg viewBox="0 0 80 86" className="h-full w-full drop-shadow-sm" aria-hidden="true">
        <defs>
          <linearGradient id={certGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9DF7FA" />
            <stop offset="100%" stopColor="#5BE2DF" />
          </linearGradient>
        </defs>
        <polygon
          points="40,3 74,22 74,64 40,83 6,64 6,22"
          fill={`url(#${certGradId})`}
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        <polygon
          points="40,9 68,25 68,61 40,77 12,61 12,25"
          fill="none"
          stroke="#1F2323"
          strokeWidth="1.2"
          strokeOpacity="0.25"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-[#1F2323]">
        <span className="text-[6.5px] font-extrabold tracking-[0.1em] leading-none">GRIDTECH</span>
        <GridtechMark size={18} contained={false} color="#1F2323" accentColor="#FFFFFF" className="my-0.5" />
        <span className="text-[6.5px] font-extrabold tracking-[0.1em] leading-none">CERTIFIED</span>
      </div>
    </div>
  );
}

export const ReebeloCertifiedBadge = GridtechCertifiedBadge;

export function UsFlagIcon({ className = 'h-4 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={`rounded-[2px] border border-black/10 ${className}`} aria-hidden="true">
      <rect width="28" height="20" fill="#FFFFFF" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * (20 / 13)} width="28" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12.5" height="10.8" fill="#3C3B6E" />
      {[2, 4.5, 7, 9].map((y, rIdx) =>
        [2, 5, 8, 10.5].map((x, cIdx) => (
          <circle key={`${rIdx}-${cIdx}`} cx={x} cy={y} r="0.55" fill="#FFFFFF" />
        ))
      )}
    </svg>
  );
}

export function PressLogosStrip() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8" aria-label="Featured in press">
      <div className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 opacity-90 sm:grid-cols-3 lg:grid-cols-6">
        {/* WSJ */}
        <div className="font-serif text-[34px] font-bold tracking-[-0.09em] text-[#1F2323] select-none">
          WSJ
        </div>
        {/* TechCrunch */}
        <div className="flex items-center gap-2 text-[#1F2323] select-none">
          <svg width="26" height="16" viewBox="0 0 36 20" fill="#1F2323" aria-hidden="true">
            <rect x="0" y="0" width="16" height="5.5" />
            <rect x="5.2" y="5.5" width="5.5" height="14.5" />
            <rect x="20" y="0" width="16" height="5.5" />
            <rect x="14.5" y="14.5" width="21.5" height="5.5" />
          </svg>
          <span className="text-[15px] font-extrabold tracking-[-0.03em]">TechCrunch</span>
        </div>
        {/* built in */}
        <div className="inline-flex items-center border-2 border-[#1F2323] px-2.5 py-0.5 text-[22px] font-extrabold tracking-[-0.04em] text-[#1F2323] select-none">
          <span>built</span>
          <span className="ml-1 bg-[#1F2323] px-1 text-white">in</span>
        </div>
        {/* RetailWire */}
        <div className="text-[24px] font-black tracking-[-0.06em] text-[#1F2323] select-none">
          Retail<span className="font-extrabold italic">Wire</span>
        </div>
        {/* THE BUSINESS TIMES */}
        <div className="font-serif text-[13px] font-bold uppercase tracking-[0.06em] text-[#1F2323]/75 select-none text-center">
          THE BUSINESS TIMES
        </div>
        {/* Macworld */}
        <div className="text-[22px] font-extrabold tracking-[-0.04em] text-[#1F2323] select-none">
          Macworld
        </div>
      </div>
    </section>
  );
}

export function PaymentBadgesStrip() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      <span className="inline-flex h-6 min-w-[38px] items-center justify-center rounded border border-gray-200 bg-white px-1.5 text-[10px] font-black italic text-[#1A1F71]">
        VISA
      </span>
      <span
        className="inline-flex h-6 min-w-[38px] items-center justify-center rounded border border-gray-200 bg-white px-1.5"
        aria-label="Mastercard"
      >
        <span className="h-3 w-3 rounded-full bg-[#EB001B]" />
        <span className="-ml-1.5 h-3 w-3 rounded-full bg-[#F79E1B]/90" />
      </span>
      <span className="inline-flex h-6 min-w-[38px] items-center justify-center rounded bg-[#006FCF] px-1.5 text-[8px] font-extrabold tracking-tight text-white">
        AMEX
      </span>
      <span className="inline-flex h-6 min-w-[38px] items-center justify-center rounded border border-gray-200 bg-white px-1.5 text-[9px] font-extrabold italic text-[#003087]">
        Pay<span className="text-[#0079C1]">Pal</span>
      </span>
      <span className="inline-flex h-6 min-w-[46px] items-center justify-center gap-0.5 rounded border border-gray-200 bg-white px-1.5 text-[9px] font-bold text-[#1F2323]">
        <svg width="9" height="11" viewBox="0 0 14 17" fill="#1F2323" aria-hidden="true">
          <path d="M11.6 9.1c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 .9 7.9.7.9 1.4 2 2.5 1.9 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1 0 1.8-1 2.4-1.9.8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-2-2.9zM9.6 3.1c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.8-.5 2.3-1.2z" />
        </svg>
        <span>Pay</span>
      </span>
      <span className="inline-flex h-6 min-w-[42px] items-center justify-center rounded border border-gray-200 bg-white px-1.5 text-[9px] font-extrabold text-[#1F2323]">
        affirm
      </span>
      <span className="inline-flex h-6 min-w-[42px] items-center justify-center rounded bg-[#FFB3C7] px-1.5 text-[9px] font-extrabold text-[#1F2323]">
        Klarna.
      </span>
    </div>
  );
}

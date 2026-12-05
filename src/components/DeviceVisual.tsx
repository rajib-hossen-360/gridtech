import React, { useEffect, useId, useState } from 'react';
import { DeviceShape, ProductColorOption } from '@/types/store';

export type VisualAngle =
  | 'front-back'
  | 'front'
  | 'side'
  | 'edge'
  | 'camera'
  | 'group'
  | 'hero-phones'
  | 'hero-laptops'
  | 'hero-ipads'
  | 'hero-watches'
  | 'hero-home';

interface DeviceVisualProps {
  shape: DeviceShape;
  imageUrl?: string;
  colorHex?: string;
  secondaryHex?: string;
  paletteColors?: ProductColorOption[];
  angle?: VisualAngle;
  className?: string;
  alt?: string;
  lazy?: boolean;
  highPriority?: boolean;
  blendMultiply?: boolean;
}

function adjustShade(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 130;
}

export function DeviceVisual({
  shape,
  imageUrl,
  colorHex = '#F7D0DA',
  secondaryHex,
  paletteColors,
  angle = 'front-back',
  className = 'h-full w-full',
  alt = '',
  lazy = true,
  highPriority = false,
  blendMultiply,
}: DeviceVisualProps) {
  const uid = useId().replace(/:/g, '');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (imageUrl && !imgFailed) {
    const isJpg = imageUrl.toLowerCase().includes('.jpg');
    const shouldMultiply = blendMultiply ?? isJpg;
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading={highPriority ? undefined : lazy ? 'lazy' : undefined}
        {...(highPriority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
        onError={() => setImgFailed(true)}
        className={`${className} object-contain select-none ${
          shouldMultiply ? 'mix-blend-multiply' : ''
        }`}
      />
    );
  }

  const dark = isDarkHex(colorHex);
  const frameLight = adjustShade(colorHex, 24);
  const frameDark = adjustShade(colorHex, -28);

  if (angle === 'hero-phones') {
    return (
      <svg viewBox="0 0 420 260" className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}>
        <defs>
          <linearGradient id={`hp-scr-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A9B9F9" />
            <stop offset="50%" stopColor="#E6EDF8" />
            <stop offset="100%" stopColor="#94A8E8" />
          </linearGradient>
          <linearGradient id={`hp-fold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD2CB" />
            <stop offset="60%" stopColor="#FFEFE8" />
            <stop offset="100%" stopColor="#F5B2BB" />
          </linearGradient>
        </defs>
        <ellipse cx="210" cy="242" rx="168" ry="10" fill="#000000" fillOpacity="0.12" />
        {/* Folded Samsung left */}
        <g transform="translate(36, 30)">
          <rect x="0" y="0" width="70" height="202" rx="8" fill="#F2DDE2" stroke="#D5B8C0" strokeWidth="2" />
          <rect x="8" y="12" width="18" height="46" rx="9" fill="#232528" />
          {[21, 35, 49].map((cy) => (
            <circle key={cy} cx="17" cy={cy} r="5.5" fill="#121417" stroke="#6E7278" strokeWidth="1.2" />
          ))}
          <rect x="70" y="0" width="76" height="202" rx="8" fill="#181A1D" />
          <rect x="74" y="4" width="68" height="194" rx="5" fill={`url(#hp-fold-${uid})`} />
        </g>
        {/* Pixel Coral */}
        <g transform="translate(154, 34)">
          <rect x="0" y="0" width="84" height="198" rx="14" fill="#F0B19F" stroke="#D18E7B" strokeWidth="2" />
          <rect x="0" y="24" width="84" height="22" fill="#232528" />
          <circle cx="22" cy="35" r="6" fill="#0B0C0E" stroke="#5E6268" strokeWidth="1.2" />
          <circle cx="40" cy="35" r="6" fill="#0B0C0E" stroke="#5E6268" strokeWidth="1.2" />
          <text x="42" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill="#A96B59" opacity="0.65">G</text>
        </g>
        {/* iPhone Natural Titanium back right */}
        <g transform="translate(274, 38)">
          <rect x="0" y="0" width="90" height="194" rx="18" fill="#CBB8A6" stroke="#A69381" strokeWidth="2" />
          <rect x="10" y="10" width="38" height="40" rx="10" fill="#BFB09F" stroke="#A69381" />
          <circle cx="20" cy="21" r="6.5" fill="#1C1E22" stroke="#7A7671" strokeWidth="1.5" />
          <circle cx="20" cy="39" r="6.5" fill="#1C1E22" stroke="#7A7671" strokeWidth="1.5" />
          <circle cx="37" cy="30" r="6.5" fill="#1C1E22" stroke="#7A7671" strokeWidth="1.5" />
        </g>
        {/* Flagship Front Screen Foreground */}
        <g transform="translate(204, 16)">
          <rect x="0" y="0" width="108" height="220" rx="22" fill="#1A1C1F" stroke="#5A5D63" strokeWidth="2" />
          <rect x="5" y="5" width="98" height="210" rx="18" fill={`url(#hp-scr-${uid})`} />
          <path d="M5,115 Q55,70 103,125 L103,215 L5,215 Z" fill="#FFFFFF" fillOpacity="0.38" />
          <rect x="37" y="12" width="34" height="9" rx="4.5" fill="#111214" />
        </g>
      </svg>
    );
  }

  if (angle === 'hero-laptops') {
    return (
      <svg viewBox="0 0 420 260" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`hl-scr-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="45%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <ellipse cx="210" cy="236" rx="170" ry="12" fill="#000000" fillOpacity="0.14" />
        <g transform="translate(55, 26)">
          <rect x="28" y="0" width="254" height="168" rx="12" fill="#1C1E22" stroke="#D1D5DB" strokeWidth="2" />
          <rect x="36" y="8" width="238" height="150" rx="6" fill={`url(#hl-scr-${uid})`} />
          <path d="M36 90 Q150 28 274 108 L274 158 L36 158 Z" fill="#0F172A" fillOpacity="0.35" />
          <polygon points="28,168 282,168 310,206 0,206" fill="#E2E5E9" stroke="#C5C9CE" strokeWidth="1.5" />
          <rect x="44" y="174" width="222" height="16" rx="2" fill="#2A2D33" fillOpacity="0.82" />
          <rect x="118" y="193" width="74" height="10" rx="2" fill="#CFD3D8" />
          <rect x="0" y="206" width="310" height="5" rx="2.5" fill="#B6BAC0" />
        </g>
      </svg>
    );
  }

  if (angle === 'hero-ipads') {
    return (
      <svg viewBox="0 0 420 260" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`hi-scr-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
        </defs>
        <ellipse cx="210" cy="236" rx="160" ry="10" fill="#000" fillOpacity="0.12" />
        <rect x="74" y="34" width="136" height="190" rx="14" fill="#9BB3C7" stroke="#7A94AA" strokeWidth="2" />
        <circle cx="94" cy="54" r="9" fill="#1F2328" />
        <rect x="164" y="20" width="160" height="214" rx="16" fill="#1A1C1F" stroke="#5A5D63" strokeWidth="2" />
        <rect x="172" y="28" width="144" height="198" rx="10" fill={`url(#hi-scr-${uid})`} />
        <circle cx="244" cy="128" r="46" fill="#FFFFFF" fillOpacity="0.22" />
      </svg>
    );
  }

  if (angle === 'hero-watches') {
    return (
      <svg viewBox="0 0 420 260" className={className} aria-hidden="true">
        <ellipse cx="210" cy="238" rx="140" ry="10" fill="#000" fillOpacity="0.12" />
        {/* Watch 1 */}
        <g transform="translate(106, 22)">
          <rect x="26" y="0" width="44" height="210" rx="16" fill="#E8DEC8" />
          <rect x="10" y="52" width="76" height="104" rx="24" fill="#C4BEB4" stroke="#9C9589" strokeWidth="2" />
          <rect x="16" y="58" width="64" height="92" rx="18" fill="#141619" />
          <text x="48" y="102" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFFFFF">10</text>
          <text x="48" y="124" textAnchor="middle" fontSize="20" fontWeight="800" fill="#98F6FB">09</text>
        </g>
        {/* Watch 2 */}
        <g transform="translate(226, 36)">
          <rect x="26" y="0" width="44" height="192" rx="16" fill="#232831" />
          <rect x="10" y="44" width="76" height="104" rx="24" fill="#1F242C" stroke="#4D535E" strokeWidth="2" />
          <rect x="16" y="50" width="64" height="92" rx="18" fill="#0D1117" />
          <circle cx="48" cy="96" r="24" fill="none" stroke="#00B67A" strokeWidth="4" strokeDasharray="115 40" />
          <circle cx="48" cy="96" r="16" fill="none" stroke="#98F6FB" strokeWidth="4" strokeDasharray="80 30" />
        </g>
      </svg>
    );
  }

  if (angle === 'hero-home') {
    return (
      <svg viewBox="0 0 420 260" className={className} aria-hidden="true">
        <ellipse cx="210" cy="236" rx="160" ry="10" fill="#000" fillOpacity="0.14" />
        {/* Espresso machine */}
        <g transform="translate(80, 40)">
          <rect x="0" y="0" width="118" height="184" rx="12" fill="#232426" stroke="#4B4E54" strokeWidth="2" />
          <rect x="14" y="14" width="90" height="36" rx="6" fill="#141517" />
          <circle cx="59" cy="32" r="11" fill="#374151" stroke="#98F6FB" strokeWidth="2" />
          <rect x="22" y="148" width="74" height="22" rx="4" fill="#D1D5DB" />
          <rect x="44" y="96" width="30" height="44" rx="5" fill="#F3F4F6" />
        </g>
        {/* Robot Vacuum + Dock */}
        <g transform="translate(230, 32)">
          <rect x="22" y="0" width="84" height="148" rx="12" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="2" />
          <rect x="30" y="12" width="68" height="44" rx="6" fill="#E5DFD3" />
          <ellipse cx="64" cy="166" rx="58" ry="24" fill="#1F2323" stroke="#52525B" strokeWidth="2" />
          <ellipse cx="64" cy="158" rx="58" ry="22" fill="#F9FAFB" stroke="#D4D4D8" strokeWidth="2" />
          <circle cx="64" cy="158" r="12" fill="#27272A" />
        </g>
      </svg>
    );
  }

  // Group multi-color view for Category grid (4 stacked colors + 1 front screen)
  if (angle === 'group' && (shape === 'iphone-modern' || shape === 'iphone-pro' || shape === 'samsung-s')) {
    const swatches = (paletteColors && paletteColors.length > 0
      ? paletteColors
      : [{ name: 'Black', hex: colorHex }, { name: 'Blue', hex: '#7FA3C2' }, { name: 'Pink', hex: '#F7D0DA' }, { name: 'White', hex: '#F2F2F0' }]
    ).slice(0, 4);

    const isPro = shape === 'iphone-pro';
    return (
      <svg viewBox="0 0 220 150" className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}>
        <defs>
          <linearGradient id={`grp-scr-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isPro ? '#18181B' : '#94F5F8'} />
            <stop offset="48%" stopColor={isPro ? '#3F3F46' : '#F6B8C8'} />
            <stop offset="100%" stopColor={isPro ? '#09090B' : '#4C6EF5'} />
          </linearGradient>
        </defs>
        {swatches.map((c, idx) => (
          <g key={c.name} transform={`translate(${18 + idx * 24}, ${18})`}>
            <rect
              x="0"
              y="0"
              width="58"
              height="114"
              rx="10"
              fill={c.hex}
              stroke={adjustShade(c.hex, -28)}
              strokeWidth="1.5"
            />
            <rect x="6" y="7" width="22" height="23" rx="6" fill={adjustShade(c.hex, -14)} stroke={adjustShade(c.hex, -30)} strokeWidth="0.8" />
            <circle cx="12" cy="13" r="3.4" fill="#18191C" stroke="#6B7280" strokeWidth="0.9" />
            <circle cx="12" cy="23" r="3.4" fill="#18191C" stroke="#6B7280" strokeWidth="0.9" />
            {isPro && <circle cx="22" cy="18" r="3.4" fill="#18191C" stroke="#6B7280" strokeWidth="0.9" />}
          </g>
        ))}
        {/* Front screen phone */}
        <g transform="translate(122, 14)">
          <rect x="0" y="0" width="66" height="122" rx="12" fill="#1A1C1F" stroke="#52555B" strokeWidth="1.5" />
          <rect x="3.5" y="3.5" width="59" height="115" rx="9" fill={`url(#grp-scr-${uid})`} />
          <path d="M3.5 64 Q34 38 62.5 72 L62.5 118.5 L3.5 118.5 Z" fill="#FFFFFF" fillOpacity="0.22" />
          <rect x="22" y="8" width="22" height="6" rx="3" fill="#0F1012" />
          <text x="33" y="27" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF" fillOpacity="0.9">12:47</text>
        </g>
      </svg>
    );
  }

  // Phone Angles on PDP ('front', 'side', 'edge', 'camera')
  if (shape === 'iphone-modern' || shape === 'iphone-pro' || shape === 'samsung-s') {
    const isPro = shape === 'iphone-pro';
    const isSamsung = shape === 'samsung-s';

    if (angle === 'front') {
      return (
        <svg viewBox="0 0 200 180" className={className} aria-hidden={!alt}>
          <defs>
            <linearGradient id={`ph-f-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colorHex} />
              <stop offset="55%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor={adjustShade(colorHex, -35)} />
            </linearGradient>
          </defs>
          <rect x="58" y="10" width="84" height="160" rx="16" fill="#18191C" stroke={frameDark} strokeWidth="2.5" />
          <rect x="63" y="15" width="74" height="150" rx="12" fill={`url(#ph-f-${uid})`} />
          <ellipse cx="100" cy="90" rx="28" ry="44" fill={colorHex} fillOpacity="0.65" />
          {isSamsung ? (
            <circle cx="100" cy="22" r="2.2" fill="#111214" />
          ) : (
            <rect x="85" y="20" width="30" height="8" rx="4" fill="#111214" />
          )}
        </svg>
      );
    }

    if (angle === 'side') {
      return (
        <svg viewBox="0 0 200 180" className={className} aria-hidden={!alt}>
          <rect x="92" y="10" width="14" height="160" rx="5" fill={colorHex} stroke={frameDark} strokeWidth="1.5" />
          <rect x="88" y="22" width="4" height="22" rx="2" fill={frameDark} />
          <rect x="106" y="48" width="2.5" height="18" rx="1" fill={frameDark} />
          <rect x="106" y="72" width="2.5" height="18" rx="1" fill={frameDark} />
        </svg>
      );
    }

    if (angle === 'edge') {
      return (
        <svg viewBox="0 0 200 180" className={className} aria-hidden={!alt}>
          <rect x="24" y="64" width="152" height="52" rx="14" fill={colorHex} stroke={frameDark} strokeWidth="2" />
          <rect x="84" y="84" width="32" height="12" rx="6" fill="#1E2023" />
          {[54, 62, 70, 130, 138, 146].map((cx) => (
            <circle key={cx} cx={cx} cy="90" r="2.2" fill="#1E2023" />
          ))}
        </svg>
      );
    }

    if (angle === 'camera') {
      return (
        <svg viewBox="0 0 200 180" className={className} aria-hidden={!alt}>
          <rect x="34" y="14" width="132" height="152" rx="24" fill={colorHex} stroke={frameDark} strokeWidth="2" />
          <rect x="46" y="26" width="84" height="84" rx="20" fill={frameLight} stroke={frameDark} strokeWidth="1.5" />
          <circle cx="70" cy="50" r="16" fill="#16181C" stroke="#52565E" strokeWidth="3" />
          <circle cx="70" cy="50" r="7" fill="#0F172A" />
          <circle cx="72" cy="48" r="2" fill="#93C5FD" />
          <circle cx="106" cy="86" r="16" fill="#16181C" stroke="#52565E" strokeWidth="3" />
          <circle cx="106" cy="86" r="7" fill="#0F172A" />
          {isPro && (
            <>
              <circle cx="70" cy="86" r="16" fill="#16181C" stroke="#52565E" strokeWidth="3" />
              <circle cx="70" cy="86" r="7" fill="#0F172A" />
            </>
          )}
          <circle cx="106" cy="48" r="6" fill="#FDE68A" stroke="#D1D5DB" strokeWidth="1.5" />
        </svg>
      );
    }

    // Default 'front-back' studio pairing matching Reebelo PDP & Homepage cards
    return (
      <svg viewBox="0 0 220 176" className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}>
        <defs>
          <linearGradient id={`ph-fb-s-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isPro ? '#18181B' : colorHex} />
            <stop offset="50%" stopColor={isPro ? '#334155' : '#FFFFFF'} />
            <stop offset="100%" stopColor={isPro ? '#0F172A' : adjustShade(colorHex, -42)} />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="166" rx="70" ry="5" fill="#000000" fillOpacity="0.06" />
        {/* Back of phone */}
        <g transform="translate(36, 12)">
          <rect
            x="0"
            y="0"
            width="78"
            height="148"
            rx={isSamsung ? 8 : 16}
            fill={colorHex}
            stroke={frameDark}
            strokeWidth="1.8"
          />
          {isSamsung ? (
            <g>
              {[18, 34, 50].map((cy) => (
                <circle key={cy} cx="16" cy={cy} r="5.5" fill="#18191C" stroke="#71717A" strokeWidth="1.2" />
              ))}
              <circle cx="28" cy="26" r="2.5" fill="#FDE68A" />
            </g>
          ) : (
            <g>
              <rect x="8" y="8" width="32" height="34" rx="9" fill={frameLight} stroke={frameDark} strokeWidth="1" />
              <circle cx="17" cy="17" r="5.6" fill="#17191C" stroke="#52565E" strokeWidth="1.4" />
              <circle cx="17" cy="17" r="2.2" fill="#2563EB" fillOpacity="0.6" />
              <circle cx="31" cy="33" r="5.6" fill="#17191C" stroke="#52565E" strokeWidth="1.4" />
              {isPro ? (
                <circle cx="17" cy="33" r="5.6" fill="#17191C" stroke="#52565E" strokeWidth="1.4" />
              ) : null}
              <circle cx="31" cy="17" r="2.5" fill="#FEF08A" />
            </g>
          )}
          {/* Subtle back emblem */}
          <circle cx="39" cy="74" r="6" fill={dark ? '#FFFFFF' : '#1F2323'} fillOpacity="0.16" />
        </g>

        {/* Front screen */}
        <g transform="translate(96, 12)">
          <rect
            x="0"
            y="0"
            width="82"
            height="152"
            rx={isSamsung ? 8 : 16}
            fill="#17191C"
            stroke="#52555B"
            strokeWidth="1.6"
          />
          <rect x="4" y="4" width="74" height="144" rx={isSamsung ? 6 : 13} fill={`url(#ph-fb-s-${uid})`} />
          <ellipse cx="41" cy="84" rx="26" ry="42" fill={isPro ? '#60A5FA' : colorHex} fillOpacity="0.55" />
          <path d="M4 90 Q42 52 78 96 L78 148 L4 148 Z" fill="#FFFFFF" fillOpacity="0.22" />
          {isSamsung ? (
            <circle cx="41" cy="11" r="2.2" fill="#0D0E10" />
          ) : (
            <rect x="27" y="9" width="28" height="7" rx="3.5" fill="#0D0E10" />
          )}
        </g>
      </svg>
    );
  }

  if (shape === 'samsung-fold') {
    return (
      <svg viewBox="0 0 220 170" className={className} aria-hidden={!alt}>
        <defs>
          <linearGradient id={`fold-s-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colorHex} />
            <stop offset="55%" stopColor="#FCE7F3" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
        </defs>
        <rect x="24" y="16" width="52" height="136" rx="7" fill={colorHex} stroke={frameDark} strokeWidth="1.5" />
        {[28, 40, 52].map((cy) => (
          <circle key={cy} cx="35" cy={cy} r="4" fill="#18191C" />
        ))}
        <rect x="78" y="16" width="114" height="136" rx="8" fill="#1A1C1F" stroke="#52555B" strokeWidth="1.6" />
        <rect x="83" y="21" width="104" height="126" rx="5" fill={`url(#fold-s-${uid})`} />
        <line x1="135" y1="21" x2="135" y2="147" stroke="#000000" strokeOpacity="0.12" strokeWidth="2" />
      </svg>
    );
  }

  if (shape === 'macbook' || shape === 'laptop-win') {
    const isWin = shape === 'laptop-win';
    return (
      <svg viewBox="0 0 220 150" className={className} aria-hidden={!alt}>
        <defs>
          <linearGradient id={`mb-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isWin ? '#0284C7' : '#2563EB'} />
            <stop offset="50%" stopColor={isWin ? '#38BDF8' : '#EC4899'} />
            <stop offset="100%" stopColor={isWin ? '#1E3A8A' : '#F59E0B'} />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="134" rx="86" ry="5" fill="#000" fillOpacity="0.08" />
        <rect x="34" y="16" width="152" height="98" rx="7" fill="#18191C" stroke={frameDark} strokeWidth="1.6" />
        <rect x="39" y="21" width="142" height="87" rx="3" fill={`url(#mb-${uid})`} />
        <path d="M39 74 Q112 34 181 80 L181 108 L39 108 Z" fill="#0F172A" fillOpacity="0.32" />
        <polygon points="32,114 188,114 204,129 16,129" fill={colorHex} stroke={frameDark} strokeWidth="1.2" />
        <rect x="44" y="117" width="132" height="6" rx="1" fill="#1F2323" fillOpacity="0.8" />
        <rect x="16" y="129" width="188" height="4" rx="2" fill={frameDark} />
      </svg>
    );
  }

  if (shape === 'ipad') {
    return (
      <svg viewBox="0 0 220 160" className={className} aria-hidden={!alt}>
        <defs>
          <linearGradient id={`ipd-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
        </defs>
        <rect x="36" y="22" width="76" height="114" rx="9" fill={colorHex} stroke={frameDark} strokeWidth="1.5" />
        <circle cx="49" cy="34" r="5" fill="#1A1C1F" />
        <rect x="92" y="14" width="90" height="130" rx="10" fill="#1A1C1F" stroke="#52555B" strokeWidth="1.6" />
        <rect x="98" y="20" width="78" height="118" rx="6" fill={`url(#ipd-${uid})`} />
        <circle cx="137" cy="79" r="24" fill="#FFFFFF" fillOpacity="0.22" />
      </svg>
    );
  }

  if (shape === 'watch') {
    return (
      <svg viewBox="0 0 200 160" className={className} aria-hidden={!alt}>
        <rect x="78" y="10" width="44" height="140" rx="14" fill={adjustShade(colorHex, -12)} stroke={frameDark} strokeWidth="1" />
        <rect x="64" y="40" width="72" height="80" rx="20" fill={colorHex} stroke={frameDark} strokeWidth="2" />
        <rect x="70" y="46" width="60" height="68" rx="15" fill="#111316" />
        <circle cx="100" cy="80" r="22" fill="none" stroke="#98F6FB" strokeWidth="3.5" strokeDasharray="105 35" />
        <text x="100" y="85" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">10:09</text>
        <rect x="136" y="64" width="5" height="16" rx="2" fill={frameDark} />
      </svg>
    );
  }

  if (shape === 'audio-buds') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <rect x="54" y="42" width="92" height="72" rx="26" fill={colorHex} stroke="#D1D5DB" strokeWidth="2" />
        <path d="M54 68 H146" stroke="#D1D5DB" strokeWidth="1.5" />
        <circle cx="100" cy="86" r="3" fill="#00B67A" />
        <circle cx="80" cy="54" r="10" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
        <rect x="76" y="62" width="6" height="18" rx="3" fill="#FFFFFF" stroke="#D1D5DB" />
        <circle cx="120" cy="54" r="10" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
        <rect x="118" y="62" width="6" height="18" rx="3" fill="#FFFFFF" stroke="#D1D5DB" />
      </svg>
    );
  }

  if (shape === 'headphones') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <path d="M50 86 V70 C50 38 72 22 100 22 C128 22 150 38 150 70 V86" fill="none" stroke={colorHex} strokeWidth="10" strokeLinecap="round" />
        <rect x="38" y="72" width="26" height="48" rx="12" fill={colorHex} stroke={frameDark} strokeWidth="1.5" />
        <rect x="136" y="72" width="26" height="48" rx="12" fill={colorHex} stroke={frameDark} strokeWidth="1.5" />
      </svg>
    );
  }

  if (shape === 'vacuum-robot') {
    return (
      <svg viewBox="0 0 200 160" className={className} aria-hidden={!alt}>
        <rect x="58" y="14" width="84" height="106" rx="10" fill={colorHex} stroke="#D4D4D8" strokeWidth="1.8" />
        <rect x="66" y="24" width="68" height="40" rx="5" fill="#EFE8DA" />
        <ellipse cx="100" cy="128" rx="54" ry="18" fill="#27272A" />
        <ellipse cx="100" cy="122" rx="54" ry="17" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.8" />
        <circle cx="100" cy="122" r="10" fill="#27272A" />
      </svg>
    );
  }

  if (shape === 'vacuum-stick') {
    return (
      <svg viewBox="0 0 200 160" className={className} aria-hidden={!alt}>
        <rect x="92" y="16" width="16" height="40" rx="6" fill="#27272A" />
        <rect x="96" y="54" width="8" height="72" fill="#71717A" />
        <rect x="68" y="124" width="64" height="14" rx="5" fill="#1F2323" />
        <circle cx="118" cy="40" r="14" fill="#3F3F46" stroke="#98F6FB" strokeWidth="2" />
      </svg>
    );
  }

  if (shape === 'espresso') {
    return (
      <svg viewBox="0 0 200 160" className={className} aria-hidden={!alt}>
        <rect x="52" y="20" width="96" height="122" rx="10" fill={colorHex} stroke="#4B4E54" strokeWidth="1.8" />
        <rect x="64" y="30" width="72" height="24" rx="4" fill="#111316" />
        <circle cx="100" cy="42" r="7" fill="#98F6FB" />
        <rect x="78" y="92" width="44" height="30" rx="4" fill="#F3F4F6" />
        <rect x="62" y="124" width="76" height="10" rx="2" fill="#D1D5DB" />
      </svg>
    );
  }

  if (shape === 'console-ps5') {
    return (
      <svg viewBox="0 0 220 160" className={className} aria-hidden={!alt}>
        <path d="M90 16 L124 14 L132 140 L84 140 Z" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="1.6" />
        <rect x="103" y="20" width="12" height="118" fill="#18181B" />
        <line x1="101" y1="24" x2="101" y2="128" stroke="#3B82F6" strokeWidth="2" />
        {/* DualSense */}
        <path d="M46 112 Q66 96 86 112 L94 134 Q82 142 74 128 L58 128 Q50 142 38 134 Z" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
        <circle cx="57" cy="116" r="4" fill="#18181B" />
        <circle cx="75" cy="116" r="4" fill="#18181B" />
      </svg>
    );
  }

  if (shape === 'console-switch') {
    return (
      <svg viewBox="0 0 220 150" className={className} aria-hidden={!alt}>
        <rect x="26" y="42" width="32" height="72" rx="14" fill={colorHex} />
        <rect x="162" y="42" width="32" height="72" rx="14" fill={secondaryHex || '#FF4554'} />
        <rect x="54" y="42" width="112" height="72" rx="4" fill="#18191C" />
        <rect x="62" y="48" width="96" height="60" rx="2" fill="#3B82F6" />
        <circle cx="42" cy="64" r="5" fill="#18181B" />
        <circle cx="178" cy="84" r="5" fill="#18181B" />
      </svg>
    );
  }

  if (shape === 'vr-headset') {
    return (
      <svg viewBox="0 0 220 150" className={className} aria-hidden={!alt}>
        <ellipse cx="110" cy="68" rx="46" ry="28" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="2" />
        <ellipse cx="110" cy="70" rx="34" ry="18" fill="#1F2323" />
        <circle cx="52" cy="96" r="18" fill="none" stroke="#E4E4E7" strokeWidth="4" />
        <circle cx="168" cy="96" r="18" fill="none" stroke="#E4E4E7" strokeWidth="4" />
      </svg>
    );
  }

  if (shape === 'scooter') {
    return (
      <svg viewBox="0 0 200 160" className={className} aria-hidden={!alt}>
        <circle cx="54" cy="126" r="16" fill="#18191C" />
        <circle cx="54" cy="126" r="7" fill="#D4D4D8" />
        <circle cx="146" cy="126" r="16" fill="#18191C" />
        <circle cx="146" cy="126" r="7" fill="#D4D4D8" />
        <rect x="54" y="120" width="84" height="10" rx="4" fill="#27272A" />
        <line x1="138" y1="122" x2="118" y2="26" stroke={colorHex} strokeWidth="7" strokeLinecap="round" />
        <line x1="104" y1="26" x2="134" y2="26" stroke="#18191C" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  if (shape === 'drill') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <rect x="54" y="34" width="88" height="32" rx="8" fill={colorHex} stroke="#3F3F46" strokeWidth="1.5" />
        <rect x="142" y="42" width="22" height="16" rx="2" fill="#27272A" />
        <rect x="82" y="64" width="22" height="48" rx="5" fill="#27272A" />
        <rect x="68" y="110" width="50" height="22" rx="4" fill="#18181B" />
      </svg>
    );
  }

  if (shape === 'canopy') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <polygon points="100,24 168,58 32,58" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="2" />
        <rect x="34" y="58" width="132" height="14" fill="#E4E4E7" />
        <line x1="38" y1="72" x2="38" y2="132" stroke="#9CA3AF" strokeWidth="4" />
        <line x1="162" y1="72" x2="162" y2="132" stroke="#9CA3AF" strokeWidth="4" />
      </svg>
    );
  }

  if (shape === 'fashion-sandal') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <ellipse cx="100" cy="96" rx="64" ry="22" transform="rotate(-12 100 96)" fill="#9E7B56" stroke="#785B3C" strokeWidth="2" />
        <path d="M52 84 Q100 58 144 82 L134 98 Q96 76 58 96 Z" fill={colorHex} />
      </svg>
    );
  }

  if (shape === 'fashion-hoodie' || shape === 'fashion-top') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <path
          d="M72 28 Q100 18 128 28 L160 54 L144 74 L132 62 V132 H68 V62 L56 74 L40 54 Z"
          fill={colorHex}
          stroke="#D1D5DB"
          strokeWidth="1.8"
        />
        {shape === 'fashion-hoodie' && <rect x="78" y="96" width="44" height="24" rx="6" fill={adjustShade(colorHex, -16)} />}
      </svg>
    );
  }

  if (shape === 'fashion-glasses') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <path d="M24 58 H176" stroke="#52525B" strokeWidth="3" />
        <path d="M32 58 Q36 100 66 96 Q92 94 94 62 Z" fill="#52525B" fillOpacity="0.6" stroke="#27272A" strokeWidth="2.5" />
        <path d="M168 58 Q164 100 134 96 Q108 94 106 62 Z" fill="#52525B" fillOpacity="0.6" stroke="#27272A" strokeWidth="2.5" />
      </svg>
    );
  }

  if (shape === 'fashion-bag') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        <path d="M74 42 C74 22 126 22 126 42" fill="none" stroke="#27272A" strokeWidth="6" />
        <rect x="54" y="40" width="92" height="90" rx="16" fill="#27272A" />
        <rect x="66" y="76" width="68" height="40" rx="8" fill="#3F3F46" />
      </svg>
    );
  }

  if (shape === 'cat-home-kitchen') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        {/* Food processor left */}
        <rect x="34" y="54" width="56" height="72" rx="10" fill="#52525B" />
        <rect x="38" y="34" width="48" height="44" rx="6" fill="#E4E4E7" stroke="#71717A" strokeWidth="1.5" />
        <rect x="56" y="20" width="12" height="16" rx="3" fill="#27272A" />
        {/* Espresso machine right */}
        <rect x="98" y="32" width="68" height="94" rx="8" fill="#1F2323" />
        <rect x="108" y="42" width="48" height="18" rx="3" fill="#3F3F46" />
        <rect x="118" y="84" width="28" height="28" rx="4" fill="#F3F4F6" />
      </svg>
    );
  }

  if (shape === 'cat-fashion-acc') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        {/* Backpack */}
        <path d="M62 40 C62 22 104 22 104 40" fill="none" stroke="#1F2323" strokeWidth="5" />
        <rect x="44" y="38" width="78" height="86" rx="16" fill="#27272A" />
        <rect x="54" y="74" width="58" height="36" rx="8" fill="#3F3F46" />
        {/* Wristwatch overlapping right */}
        <rect x="128" y="44" width="18" height="78" rx="6" fill="#334155" />
        <circle cx="137" cy="83" r="19" fill="#0F172A" stroke="#94A3B8" strokeWidth="2.5" />
        <line x1="137" y1="83" x2="137" y2="73" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <line x1="137" y1="83" x2="145" y2="87" stroke="#98F6FB" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (shape === 'cat-golf') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        {/* Golf club shaft & iron head */}
        <line x1="128" y1="18" x2="88" y2="96" stroke="#3F3F46" strokeWidth="5" strokeLinecap="round" />
        <path d="M64 114 Q62 84 96 82 L134 94 Q142 118 112 122 Z" fill="#D4D4D8" stroke="#52525B" strokeWidth="2.2" />
        <line x1="78" y1="98" x2="112" y2="104" stroke="#71717A" strokeWidth="2" />
        <line x1="76" y1="106" x2="110" y2="112" stroke="#71717A" strokeWidth="2" />
        {/* Golf ball */}
        <circle cx="64" cy="112" r="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        <circle cx="59" cy="106" r="1.5" fill="#CBD5E1" />
        <circle cx="67" cy="108" r="1.5" fill="#CBD5E1" />
        <circle cx="63" cy="115" r="1.5" fill="#CBD5E1" />
      </svg>
    );
  }

  if (shape === 'cat-skiing') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        {/* Snowboard */}
        <rect x="44" y="20" width="44" height="110" rx="22" fill="#18181B" stroke="#3F3F46" strokeWidth="2" />
        <rect x="52" y="54" width="28" height="12" rx="3" fill="#98F6FB" />
        {/* Pair of red skis */}
        <rect x="104" y="22" width="16" height="108" rx="8" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
        <rect x="128" y="22" width="16" height="108" rx="8" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
        <rect x="104" y="64" width="16" height="18" fill="#18181B" />
        <rect x="128" y="64" width="16" height="18" fill="#18181B" />
      </svg>
    );
  }

  if (shape === 'cat-baby') {
    return (
      <svg viewBox="0 0 200 150" className={className} aria-hidden={!alt}>
        {/* Stroller frame */}
        <path d="M46 28 L66 76 H130 L114 42 H60" fill="none" stroke="#1F2323" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M74 42 Q108 18 128 52 L74 62 Z" fill="#27272A" />
        <rect x="64" y="62" width="60" height="22" rx="6" fill="#3F3F46" />
        <line x1="74" y1="84" x2="62" y2="116" stroke="#27272A" strokeWidth="4" />
        <line x1="120" y1="84" x2="132" y2="116" stroke="#27272A" strokeWidth="4" />
        <circle cx="60" cy="120" r="11" fill="#18181B" stroke="#9CA3AF" strokeWidth="2" />
        <circle cx="134" cy="120" r="11" fill="#18181B" stroke="#9CA3AF" strokeWidth="2" />
      </svg>
    );
  }

  if (shape === 'accessory-glass') {
    return (
      <svg viewBox="0 0 180 140" className={className} aria-hidden={!alt}>
        <rect x="62" y="16" width="56" height="108" rx="10" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <rect x="70" y="22" width="56" height="108" rx="10" fill="#1E293B" fillOpacity="0.35" stroke="#64748B" strokeWidth="1.5" />
      </svg>
    );
  }

  if (shape === 'accessory-case') {
    return (
      <svg viewBox="0 0 180 140" className={className} aria-hidden={!alt}>
        <rect x="60" y="14" width="60" height="112" rx="14" fill="#27272A" stroke="#52525B" strokeWidth="2" />
        <rect x="68" y="22" width="22" height="22" rx="6" fill="#FFFFFF" />
        <circle cx="90" cy="70" r="14" fill="none" stroke="#52525B" strokeWidth="2.5" />
      </svg>
    );
  }

  if (shape === 'accessory-powerbank') {
    return (
      <svg viewBox="0 0 180 140" className={className} aria-hidden={!alt}>
        <rect x="54" y="20" width="72" height="100" rx="10" fill="#1F2323" stroke="#52525B" strokeWidth="2" />
        <circle cx="90" cy="40" r="4" fill="#98F6FB" />
      </svg>
    );
  }

  // accessory-charger fallback
  return (
    <svg viewBox="0 0 180 140" className={className} aria-hidden={!alt}>
      <rect x="66" y="34" width="48" height="68" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
      <rect x="78" y="16" width="6" height="18" rx="1" fill="#94A3B8" />
      <rect x="96" y="16" width="6" height="18" rx="1" fill="#94A3B8" />
      <rect x="84" y="84" width="12" height="5" rx="2" fill="#475569" />
    </svg>
  );
}

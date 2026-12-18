import React from 'react';

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 600 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-sm"
      aria-label="Students learning with laptops and digital technology"
    >
      <defs>
        <linearGradient id="heroBgGrad" x1="60" y1="40" x2="540" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="50%" stopColor="#EEF2FF" />
          <stop offset="100%" stopColor="#F5F3FF" />
        </linearGradient>
        <linearGradient id="primaryGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="softBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>

      {/* Soft organic backdrop */}
      <rect x="40" y="36" width="520" height="408" rx="36" fill="url(#heroBgGrad)" />
      <circle cx="490" cy="100" r="56" fill="#DBEAFE" opacity="0.6" />
      <circle cx="110" cy="380" r="44" fill="#EDE9FE" opacity="0.7" />

      {/* Background grid dots */}
      <g fill="#94A3B8" opacity="0.25">
        <circle cx="90" cy="80" r="2.5" />
        <circle cx="110" cy="80" r="2.5" />
        <circle cx="130" cy="80" r="2.5" />
        <circle cx="90" cy="100" r="2.5" />
        <circle cx="110" cy="100" r="2.5" />
        <circle cx="130" cy="100" r="2.5" />
      </g>

      {/* Central Digital Workspace / Monitor */}
      <rect x="135" y="92" width="330" height="218" rx="18" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      <rect x="151" y="108" width="298" height="174" rx="10" fill="url(#screenGrad)" />

      {/* Code / UI lines inside screen */}
      <circle cx="170" cy="124" r="4" fill="#F87171" />
      <circle cx="184" cy="124" r="4" fill="#FBBF24" />
      <circle cx="198" cy="124" r="4" fill="#34D399" />

      <rect x="170" y="144" width="110" height="10" rx="5" fill="#60A5FA" opacity="0.9" />
      <rect x="170" y="164" width="165" height="8" rx="4" fill="#A5B4FC" opacity="0.65" />
      <rect x="186" y="182" width="130" height="8" rx="4" fill="#C4B5FD" opacity="0.6" />
      <rect x="186" y="200" width="145" height="8" rx="4" fill="#93C5FD" opacity="0.55" />
      <rect x="170" y="218" width="90" height="8" rx="4" fill="#34D399" opacity="0.8" />

      {/* Right side mini analytics card inside screen */}
      <rect x="348" y="142" width="84" height="114" rx="10" fill="#FFFFFF" fillOpacity="0.1" stroke="#818CF8" strokeOpacity="0.35" />
      <rect x="360" y="156" width="44" height="6" rx="3" fill="#E0E7FF" />
      <rect x="360" y="220" width="12" height="22" rx="3" fill="#60A5FA" />
      <rect x="378" y="206" width="12" height="36" rx="3" fill="#818CF8" />
      <rect x="396" y="192" width="12" height="50" rx="3" fill="#A78BFA" />
      <rect x="414" y="178" width="12" height="64" rx="3" fill="#34D399" />

      {/* Desk surface */}
      <rect x="92" y="348" width="416" height="16" rx="8" fill="#CBD5E1" />

      {/* Student 1 (Left) */}
      <circle cx="205" cy="272" r="24" fill="#FDBA74" />
      <path d="M181 268C181 253 192 244 205 244C218 244 229 253 229 268C222 260 214 257 205 257C196 257 188 260 181 268Z" fill="#1E293B" />
      <path d="M168 348C168 318 184 302 205 302C226 302 242 318 242 348H168Z" fill="url(#softBlue)" />
      {/* Laptop 1 */}
      <path d="M182 322H248L256 348H174L182 322Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <rect x="195" y="344" width="40" height="4" rx="2" fill="#64748B" />

      {/* Student 2 (Right) */}
      <circle cx="395" cy="272" r="24" fill="#FED7AA" />
      <path d="M371 269C371 253 382 244 395 244C408 244 419 253 419 269C412 259 403 256 395 256C387 256 378 259 371 269Z" fill="#312E81" />
      <path d="M358 348C358 318 374 302 395 302C416 302 432 318 432 348H358Z" fill="url(#primaryGrad)" />
      {/* Laptop 2 */}
      <path d="M352 322H418L426 348H344L352 322Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <rect x="365" y="344" width="40" height="4" rx="2" fill="#64748B" />

      {/* Decorative AI / Sparkle Node */}
      <circle cx="300" cy="64" r="22" fill="url(#primaryGrad)" />
      <path
        d="M300 52L303 61L312 64L303 67L300 76L297 67L288 64L297 61L300 52Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function AboutIllustration() {
  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      aria-label="Accessible education and career growth illustration"
    >
      <defs>
        <linearGradient id="aboutCardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#F3E8FF" />
        </linearGradient>
        <linearGradient id="aboutAccent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      <rect x="24" y="24" width="512" height="392" rx="32" fill="url(#aboutCardGrad)" />

      {/* Connecting path */}
      <path
        d="M120 310C180 310 190 220 260 220C330 220 350 130 430 130"
        stroke="url(#aboutAccent)"
        strokeWidth="4"
        strokeDasharray="8 8"
        strokeLinecap="round"
      />

      {/* Milestone Card 1: Learn */}
      <rect x="64" y="256" width="148" height="96" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="82" y="274" width="36" height="36" rx="10" fill="#DBEAFE" />
      <path d="M93 292H107M100 285V299" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="82" y="320" width="90" height="8" rx="4" fill="#1E293B" />
      <rect x="82" y="334" width="64" height="6" rx="3" fill="#94A3B8" />

      {/* Milestone Card 2: Build */}
      <rect x="206" y="168" width="152" height="96" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="224" y="186" width="36" height="36" rx="10" fill="#E0E7FF" />
      <path d="M236 204L241 209L249 199" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="224" y="232" width="96" height="8" rx="4" fill="#1E293B" />
      <rect x="224" y="246" width="72" height="6" rx="3" fill="#94A3B8" />

      {/* Milestone Card 3: Career Ready */}
      <rect x="348" y="76" width="152" height="96" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="366" y="94" width="36" height="36" rx="10" fill="#F3E8FF" />
      <path d="M384 103L387 109L394 110L389 115L390 122L384 118L378 122L379 115L374 110L381 109L384 103Z" fill="#7C3AED" />
      <rect x="366" y="140" width="98" height="8" rx="4" fill="#1E293B" />
      <rect x="366" y="154" width="68" height="6" rx="3" fill="#94A3B8" />

      {/* Floating decorative pills */}
      <rect x="78" y="92" width="118" height="36" rx="18" fill="#FFFFFF" stroke="#E2E8F0" />
      <circle cx="98" cy="110" r="6" fill="#2563EB" />
      <rect x="112" y="106" width="66" height="8" rx="4" fill="#475569" />

      <rect x="340" y="318" width="144" height="36" rx="18" fill="#FFFFFF" stroke="#E2E8F0" />
      <circle cx="360" cy="336" r="6" fill="#7C3AED" />
      <rect x="374" y="332" width="90" height="8" rx="4" fill="#475569" />
    </svg>
  );
}

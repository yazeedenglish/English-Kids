import type { SceneChildHelpers } from './SceneStage';

export function renderGardenContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Sky & Rolling Green Grass */}
      <defs>
        <linearGradient id="gdSky" x1="0" y1="0" x2="0" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1000" height="390" fill="url(#gdSky)" />
      <path d="M0 360 Q250 320 500 355 Q750 385 1000 340 V580 H0 Z" fill="#4ADE80" />
      <rect x="0" y="390" width="1000" height="190" fill="#22C55E" />
      {/* Walking Path */}
      <path d="M0 490 Q350 455 680 495 Q850 515 1000 480 V540 Q840 570 660 545 Q340 505 0 540 Z" fill="#FDE68A" opacity="0.85" />

      {/* 1. SUN */}
      <g {...bindObjectProps('sun')}>
        <circle cx="96" cy="84" r="40" fill="#FDE047" stroke="#F59E0B" strokeWidth="4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="96"
            y1="26"
            x2="96"
            y2="38"
            stroke="#F59E0B"
            strokeWidth="5"
            strokeLinecap="round"
            transform={`rotate(${deg} 96 84)`}
          />
        ))}
      </g>

      {/* 2. CLOUD */}
      <g {...bindObjectProps('cloud')}>
        <ellipse cx="315" cy="96" rx="56" ry="24" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
        <circle cx="292" cy="82" r="24" fill="#FFFFFF" />
        <circle cx="328" cy="78" r="28" fill="#FFFFFF" />
      </g>

      {/* 3. BIRD */}
      <g {...bindObjectProps('bird')}>
        <ellipse cx="534" cy="110" rx="22" ry="15" fill="#F43F5E" stroke="#9F1239" strokeWidth="2.5" />
        <circle cx="552" cy="100" r="11" fill="#F43F5E" stroke="#9F1239" strokeWidth="2.5" />
        <path d="M562 98 L574 102 L562 106 Z" fill="#FBBF24" />
        <path d="M522 104 Q534 86 544 106" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
        <circle cx="555" cy="98" r="2.5" fill="#1E293B" />
      </g>

      {/* 4. TREE */}
      <g {...bindObjectProps('tree')}>
        <rect x="108" y="266" width="36" height="142" rx="10" fill="#92400E" stroke="#78350F" strokeWidth="3" />
        <circle cx="126" cy="218" r="64" fill="#16A34A" stroke="#15803D" strokeWidth="3.5" />
        <circle cx="82" cy="242" r="42" fill="#22C55E" />
        <circle cx="168" cy="242" r="42" fill="#22C55E" />
        <circle cx="110" cy="204" r="8" fill="#EF4444" />
        <circle cx="152" cy="226" r="8" fill="#EF4444" />
      </g>

      {/* 5. SWING */}
      <g {...bindObjectProps('swing')}>
        <path d="M236 392 L268 206 H368 L400 392" stroke="#B45309" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="296" y1="206" x2="296" y2="334" stroke="#475569" strokeWidth="3.5" />
        <line x1="340" y1="206" x2="340" y2="334" stroke="#475569" strokeWidth="3.5" />
        <rect x="284" y="332" width="68" height="14" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
      </g>

      {/* 6. SLIDE */}
      <g {...bindObjectProps('slide')}>
        <line x1="478" y1="234" x2="478" y2="394" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
        <line x1="504" y1="234" x2="504" y2="394" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
        {[264, 296, 328, 360].map((y) => (
          <line key={y} x1="478" y1={y} x2="504" y2={y} stroke="#0369A1" strokeWidth="5" />
        ))}
        <path d="M504 238 C545 242 565 348 616 376" stroke="#EF4444" strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M504 238 C545 242 565 348 616 376" stroke="#FDE047" strokeWidth="10" strokeLinecap="round" fill="none" />
      </g>

      {/* 7. FOUNTAIN */}
      <g {...bindObjectProps('fountain')}>
        <ellipse cx="736" cy="364" rx="62" ry="20" fill="#CBD5E1" stroke="#64748B" strokeWidth="3.5" />
        <ellipse cx="736" cy="360" rx="50" ry="13" fill="#38BDF8" />
        <rect x="724" y="294" width="24" height="66" rx="6" fill="#94A3B8" stroke="#64748B" strokeWidth="3" />
        <path d="M736 294 Q706 248 696 346" stroke="#7DD3FC" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M736 294 Q766 248 776 346" stroke="#7DD3FC" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>

      {/* 8. BENCH */}
      <g {...bindObjectProps('bench')}>
        <rect x="832" y="324" width="128" height="22" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="3" />
        <rect x="826" y="352" width="140" height="18" rx="6" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
        <rect x="842" y="370" width="12" height="36" rx="4" fill="#475569" />
        <rect x="938" y="370" width="12" height="36" rx="4" fill="#475569" />
      </g>

      {/* 9. FLOWER */}
      <g {...bindObjectProps('flower')}>
        <line x1="94" y1="478" x2="94" y2="536" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
        <circle cx="94" cy="456" r="14" fill="#F472B6" />
        <circle cx="114" cy="472" r="14" fill="#F472B6" />
        <circle cx="106" cy="494" r="14" fill="#F472B6" />
        <circle cx="82" cy="494" r="14" fill="#F472B6" />
        <circle cx="74" cy="472" r="14" fill="#F472B6" />
        <circle cx="94" cy="476" r="13" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
      </g>

      {/* 10. BUTTERFLY */}
      <g {...bindObjectProps('butterfly')}>
        <ellipse cx="196" cy="392" rx="18" ry="14" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
        <ellipse cx="228" cy="392" rx="18" ry="14" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
        <ellipse cx="200" cy="410" rx="13" ry="10" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" />
        <ellipse cx="224" cy="410" rx="13" ry="10" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" />
        <rect x="209" y="384" width="6" height="34" rx="3" fill="#1E293B" />
      </g>

      {/* 11. BICYCLE */}
      <g {...bindObjectProps('bicycle')}>
        <circle cx="312" cy="512" r="28" fill="none" stroke="#1E293B" strokeWidth="6" />
        <circle cx="404" cy="512" r="28" fill="none" stroke="#1E293B" strokeWidth="6" />
        <path d="M312 512 L348 476 H392 L404 512 M348 476 L356 512 H312" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="386" y1="464" x2="404" y2="464" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        <line x1="336" y1="470" x2="358" y2="470" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* 12. BALL */}
      <g {...bindObjectProps('ball')}>
        <circle cx="696" cy="516" r="28" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
        <path d="M696 488 V544 M668 516 H724" stroke="#38BDF8" strokeWidth="5" />
        <circle cx="696" cy="516" r="10" fill="#F43F5E" />
      </g>
    </>
  );
}

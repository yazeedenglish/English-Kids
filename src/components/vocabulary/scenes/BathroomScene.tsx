import type { SceneChildHelpers } from './SceneStage';

export function renderBathroomContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Tiled Bathroom Wall & Floor */}
      <rect x="0" y="0" width="1000" height="390" fill="#E0F2FE" />
      <g stroke="#BAE6FD" strokeWidth="2">
        {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="390" />
        ))}
        {[80, 160, 240, 320].map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} />
        ))}
      </g>
      <rect x="0" y="390" width="1000" height="190" fill="#7DD3FC" />

      {/* Decorative Mirror & Vanity Counter */}
      <rect x="590" y="70" width="180" height="130" rx="22" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="6" />
      <rect x="602" y="82" width="156" height="106" rx="14" fill="#E0F2FE" />
      <rect x="556" y="280" width="260" height="130" rx="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
      <rect x="548" y="270" width="276" height="18" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />

      {/* 1. SHOWER */}
      <g {...bindObjectProps('shower')}>
        <path d="M58 310 V142 C58 118 112 118 112 142" stroke="#64748B" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M90 144 H140 L128 164 H102 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
        <g stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 8">
          <line x1="104" y1="172" x2="96" y2="235" />
          <line x1="115" y1="172" x2="115" y2="242" />
          <line x1="126" y1="172" x2="134" y2="235" />
        </g>
      </g>

      {/* 2. BATHTUB */}
      <g {...bindObjectProps('bathtub')}>
        <path d="M54 322 H374 L356 410 C350 426 334 432 316 432 H112 C94 432 78 426 72 410 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
        <rect x="44" y="310" width="340" height="18" rx="9" fill="#F8FAFC" stroke="#0284C7" strokeWidth="3.5" />
        {/* Bubbles */}
        <circle cx="110" cy="306" r="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        <circle cx="136" cy="302" r="18" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        <circle cx="290" cy="306" r="15" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
      </g>

      {/* 3. RUBBER DUCK */}
      <g {...bindObjectProps('rubber-duck')}>
        <ellipse cx="204" cy="302" rx="26" ry="18" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
        <circle cx="220" cy="282" r="15" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
        <path d="M234 282 L248 286 L234 291 Z" fill="#F97316" />
        <circle cx="224" cy="279" r="3" fill="#1E293B" />
      </g>

      {/* 4. SHAMPOO */}
      <g {...bindObjectProps('shampoo')}>
        <rect x="336" y="256" width="34" height="54" rx="10" fill="#A855F7" stroke="#6B21A8" strokeWidth="3" />
        <rect x="346" y="242" width="14" height="14" rx="3" fill="#E9D5FF" stroke="#6B21A8" strokeWidth="2.5" />
        <circle cx="353" cy="282" r="8" fill="#FDE047" />
      </g>

      {/* 5. TOWEL */}
      <g {...bindObjectProps('towel')}>
        <rect x="430" y="182" width="94" height="10" rx="5" fill="#64748B" />
        <rect x="442" y="186" width="70" height="106" rx="8" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
        <rect x="442" y="264" width="70" height="12" fill="#FECDD3" />
      </g>

      {/* 6. SOAP */}
      <g {...bindObjectProps('soap')}>
        <ellipse cx="598" cy="264" rx="28" ry="15" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
        <circle cx="584" cy="246" r="6" fill="#FFFFFF" opacity="0.85" />
        <circle cx="600" cy="240" r="8" fill="#FFFFFF" opacity="0.85" />
      </g>

      {/* 7. TOOTHBRUSH */}
      <g {...bindObjectProps('toothbrush')}>
        <rect x="668" y="242" width="32" height="30" rx="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
        <rect x="678" y="206" width="9" height="44" rx="4" fill="#10B981" stroke="#047857" strokeWidth="2.5" transform="rotate(-12 682 228)" />
        <rect x="668" y="206" width="12" height="14" rx="3" fill="#FFFFFF" stroke="#047857" strokeWidth="2" transform="rotate(-12 674 213)" />
      </g>

      {/* 8. TOOTHPASTE */}
      <g {...bindObjectProps('toothpaste')}>
        <path d="M718 222 H748 L742 268 H724 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
        <rect x="727" y="268" width="12" height="8" rx="2" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
        <rect x="722" y="236" width="22" height="12" rx="3" fill="#FFFFFF" />
      </g>

      {/* 9. COMB */}
      <g {...bindObjectProps('comb')}>
        <rect x="766" y="250" width="44" height="12" rx="5" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        {[770, 778, 786, 794, 802].map((x) => (
          <line key={x} x1={x} y1="262" x2={x} y2="274" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
        ))}
      </g>

      {/* 10. TOILET */}
      <g {...bindObjectProps('toilet')}>
        <rect x="866" y="230" width="76" height="92" rx="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" />
        <rect x="886" y="220" width="36" height="10" rx="5" fill="#CBD5E1" />
        <path d="M858 322 H950 C950 366 930 384 904 384 C878 384 858 366 858 322 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" />
        <rect x="880" y="380" width="48" height="44" rx="8" fill="#F8FAFC" stroke="#64748B" strokeWidth="3.5" />
      </g>
    </>
  );
}

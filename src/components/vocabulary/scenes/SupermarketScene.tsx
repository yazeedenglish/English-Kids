import type { SceneChildHelpers } from './SceneStage';

export function renderSupermarketContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Bright Supermarket Wall, Awning & Tile Floor */}
      <rect x="0" y="0" width="1000" height="410" fill="#FFFBEB" />
      {/* Striped Market Awning */}
      {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((x, idx) => (
        <path
          key={x}
          d={`M${x} 0 H${x + 100} V48 Q${x + 50} 66 ${x} 48 Z`}
          fill={idx % 2 === 0 ? '#EF4444' : '#FFFFFF'}
          stroke="#FCA5A5"
          strokeWidth="1.5"
        />
      ))}

      {/* Supermarket Floor */}
      <rect x="0" y="410" width="1000" height="170" fill="#E0F2FE" />
      <g stroke="#BAE6FD" strokeWidth="2">
        <line x1="0" y1="452" x2="1000" y2="452" />
        <line x1="0" y1="498" x2="1000" y2="498" />
        <line x1="0" y1="544" x2="1000" y2="544" />
      </g>

      {/* Two Big Wooden Supermarket Shelves */}
      <rect x="34" y="106" width="932" height="304" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="5" />
      {/* Shelf 1 plank */}
      <rect x="34" y="230" width="932" height="18" fill="#D97706" />
      {/* Shelf 2 plank */}
      <rect x="34" y="382" width="932" height="22" fill="#B45309" />

      {/* ===== ROW 1: FRUITS & VEGETABLES (8 items) ===== */}

      {/* 1. APPLE */}
      <g {...bindObjectProps('apple')}>
        <circle cx="96" cy="196" r="28" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        <path d="M96 168 V154" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="108" cy="160" rx="11" ry="6" fill="#22C55E" transform="rotate(-20 108 160)" />
      </g>

      {/* 2. BANANA */}
      <g {...bindObjectProps('banana')}>
        <path d="M180 212 C192 228 232 224 244 178 C230 198 202 204 180 212 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M190 196 C204 208 236 200 242 166 C230 184 208 188 190 196 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* 3. ORANGE */}
      <g {...bindObjectProps('orange')}>
        <circle cx="324" cy="196" r="28" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
        <circle cx="314" cy="186" r="3" fill="#FDBA74" />
        <circle cx="332" cy="204" r="3" fill="#FDBA74" />
        <ellipse cx="332" cy="166" rx="10" ry="5" fill="#16A34A" transform="rotate(-15 332 166)" />
      </g>

      {/* 4. STRAWBERRY */}
      <g {...bindObjectProps('strawberry')}>
        <path d="M440 226 C418 212 414 176 440 176 C466 176 462 212 440 226 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="3" />
        <path d="M424 176 L440 166 L456 176 L440 184 Z" fill="#22C55E" />
        <circle cx="432" cy="196" r="2.2" fill="#FEF08A" />
        <circle cx="448" cy="196" r="2.2" fill="#FEF08A" />
        <circle cx="440" cy="210" r="2.2" fill="#FEF08A" />
      </g>

      {/* 5. GRAPES */}
      <g {...bindObjectProps('grapes')}>
        <path d="M556 164 V154" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        <circle cx="542" cy="182" r="12" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
        <circle cx="556" cy="182" r="12" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
        <circle cx="570" cy="182" r="12" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
        <circle cx="549" cy="198" r="12" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.5" />
        <circle cx="563" cy="198" r="12" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.5" />
        <circle cx="556" cy="214" r="12" fill="#7E22CE" stroke="#6B21A8" strokeWidth="2.5" />
      </g>

      {/* 6. WATERMELON */}
      <g {...bindObjectProps('watermelon')}>
        <path d="M636 202 A38 38 0 0 0 712 202 Z" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
        <path d="M644 202 A30 30 0 0 0 704 202 Z" fill="#FB7185" />
        <circle cx="664" cy="214" r="2.5" fill="#1E293B" />
        <circle cx="674" cy="220" r="2.5" fill="#1E293B" />
        <circle cx="684" cy="214" r="2.5" fill="#1E293B" />
      </g>

      {/* 7. CARROT */}
      <g {...bindObjectProps('carrot')}>
        <path d="M776 176 L802 184 L772 226 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
        <path d="M790 176 L798 158 M795 180 L810 166" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 8. TOMATO */}
      <g {...bindObjectProps('tomato')}>
        <ellipse cx="892" cy="198" rx="28" ry="24" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
        <path d="M878 176 L892 168 L906 176 L892 182 Z" fill="#16A34A" />
      </g>

      {/* ===== ROW 2: GROCERIES & TREATS (8 items) ===== */}

      {/* 9. BREAD */}
      <g {...bindObjectProps('bread')}>
        <path d="M64 352 C64 322 128 322 128 352 V378 H64 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" />
        <line x1="80" y1="336" x2="90" y2="352" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
        <line x1="102" y1="336" x2="112" y2="352" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 10. MILK */}
      <g {...bindObjectProps('milk')}>
        <rect x="190" y="314" width="46" height="66" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
        <path d="M190 314 L213 294 L236 314 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
        <rect x="190" y="336" width="46" height="22" fill="#38BDF8" />
      </g>

      {/* 11. CHEESE */}
      <g {...bindObjectProps('cheese')}>
        <path d="M294 378 L328 326 L360 352 V378 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="322" cy="364" r="5" fill="#CA8A04" />
        <circle cx="342" cy="366" r="4" fill="#CA8A04" />
        <circle cx="332" cy="348" r="4" fill="#CA8A04" />
      </g>

      {/* 12. EGG */}
      <g {...bindObjectProps('egg')}>
        <ellipse cx="440" cy="348" rx="22" ry="30" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
      </g>

      {/* 13. JUICE */}
      <g {...bindObjectProps('juice')}>
        <rect x="536" y="316" width="42" height="64" rx="6" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
        <circle cx="557" cy="348" r="12" fill="#FEF08A" />
        <path d="M557 316 V296 L572 292" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>

      {/* 14. CAKE */}
      <g {...bindObjectProps('cake')}>
        <rect x="642" y="340" width="66" height="40" rx="8" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
        <path d="M642 346 Q658 360 675 346 Q692 360 708 346 V336 H642 Z" fill="#FFFFFF" />
        <circle cx="675" cy="328" r="8" fill="#EF4444" />
      </g>

      {/* 15. ICE CREAM */}
      <g {...bindObjectProps('ice-cream')}>
        <path d="M770 342 H804 L787 382 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="787" cy="328" r="20" fill="#C084FC" stroke="#7E22CE" strokeWidth="3" />
        <circle cx="787" cy="306" r="6" fill="#EF4444" />
      </g>

      {/* 16. HONEY */}
      <g {...bindObjectProps('honey')}>
        <rect x="866" y="324" width="52" height="56" rx="14" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
        <rect x="872" y="312" width="40" height="14" rx="4" fill="#B45309" />
        <rect x="874" y="342" width="36" height="20" rx="4" fill="#FEF3C7" />
      </g>
    </>
  );
}

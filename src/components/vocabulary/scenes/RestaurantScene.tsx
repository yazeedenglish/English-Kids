import type { SceneChildHelpers } from './SceneStage';

export function renderRestaurantContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Warm Cozy Restaurant Wall & Floor */}
      <rect x="0" y="0" width="1000" height="400" fill="#FFF7ED" />
      <rect x="0" y="380" width="1000" height="20" fill="#FED7AA" />
      <rect x="0" y="400" width="1000" height="180" fill="#E6B88A" />

      {/* Warm Hanging Pendant Lamps */}
      {[280, 520, 760].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="64" stroke="#92400E" strokeWidth="4" />
          <path d={`M${x - 32} 84 Q${x} 54 ${x + 32} 84 Z`} fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <circle cx={x} cy="86" r="8" fill="#FEF08A" />
        </g>
      ))}

      {/* Back Serving Counter */}
      <rect x="195" y="294" width="705" height="98" rx="12" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
      <rect x="188" y="280" width="720" height="20" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />

      {/* 1. MENU BOARD */}
      <g {...bindObjectProps('menu')}>
        <rect x="44" y="102" width="124" height="162" rx="12" fill="#1E293B" stroke="#D97706" strokeWidth="5" />
        <text x="106" y="138" textAnchor="middle" fill="#FDE047" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22">
          MENU
        </text>
        <line x1="64" y1="158" x2="148" y2="158" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
        <line x1="64" y1="184" x2="136" y2="184" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
        <line x1="64" y1="210" x2="144" y2="210" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
        <line x1="64" y1="236" x2="128" y2="236" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 2. PIZZA */}
      <g {...bindObjectProps('pizza')}>
        <path d="M250 220 L282 280 H218 Z" fill="#FACC15" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
        <rect x="214" y="274" width="72" height="10" rx="5" fill="#D97706" />
        <circle cx="250" cy="246" r="5" fill="#EF4444" />
        <circle cx="240" cy="264" r="5" fill="#EF4444" />
        <circle cx="262" cy="262" r="5" fill="#EF4444" />
      </g>

      {/* 3. BURGER */}
      <g {...bindObjectProps('burger')}>
        <path d="M332 250 C332 224 396 224 396 250 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <rect x="330" y="250" width="68" height="8" rx="4" fill="#22C55E" />
        <rect x="332" y="258" width="64" height="11" rx="5" fill="#78350F" />
        <rect x="332" y="269" width="64" height="13" rx="6" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
      </g>

      {/* 4. SANDWICH */}
      <g {...bindObjectProps('sandwich')}>
        <path d="M446 280 L480 228 L514 280 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round" />
        <line x1="454" y1="268" x2="506" y2="268" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
        <line x1="460" y1="260" x2="500" y2="260" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 5. FRIES */}
      <g {...bindObjectProps('fries')}>
        <rect x="574" y="216" width="8" height="32" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        <rect x="586" y="210" width="8" height="38" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        <rect x="598" y="214" width="8" height="34" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        <rect x="610" y="220" width="8" height="28" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        <path d="M568 242 H624 L616 282 H576 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* 6. CHICKEN */}
      <g {...bindObjectProps('chicken')}>
        <ellipse cx="708" cy="276" rx="40" ry="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        <ellipse cx="702" cy="256" rx="28" ry="18" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <rect x="726" y="250" width="18" height="9" rx="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <circle cx="744" cy="250" r="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <circle cx="744" cy="258" r="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      </g>

      {/* 7. STEAK */}
      <g {...bindObjectProps('steak')}>
        <ellipse cx="830" cy="276" rx="42" ry="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        <path d="M796 266 C796 244 858 240 864 260 C868 274 844 278 824 276 C806 276 796 274 796 266 Z" fill="#9A3412" stroke="#7C2D12" strokeWidth="3" />
        <line x1="812" y1="254" x2="824" y2="270" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="830" y1="252" x2="842" y2="268" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Foreground Cozy Restaurant Dining Table */}
      <rect x="130" y="424" width="760" height="32" rx="14" fill="#FFFFFF" stroke="#EF4444" strokeWidth="4" />
      {/* Red tablecloth scallops */}
      <path d="M140 456 Q180 476 220 456 Q260 476 300 456 Q340 476 380 456 Q420 476 460 456 Q500 476 540 456 Q580 476 620 456 Q660 476 700 456 Q740 476 780 456 Q820 476 880 456" fill="#EF4444" />
      <rect x="172" y="468" width="18" height="58" rx="5" fill="#78350F" />
      <rect x="830" y="468" width="18" height="58" rx="5" fill="#78350F" />

      {/* 8. SOUP */}
      <g {...bindObjectProps('soup')}>
        <path d="M164 402 H228 C228 424 212 432 196 432 C180 432 164 424 164 402 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
        <ellipse cx="196" cy="402" rx="30" ry="8" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
        <path d="M188 386 Q184 378 188 372 M204 386 Q200 378 204 372" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>

      {/* 9. SALAD */}
      <g {...bindObjectProps('salad')}>
        <path d="M278 402 H346 C346 424 330 432 312 432 C294 432 278 424 278 402 Z" fill="#FDE68A" stroke="#CA8A04" strokeWidth="3" />
        <circle cx="298" cy="398" r="12" fill="#22C55E" />
        <circle cx="314" cy="394" r="14" fill="#16A34A" />
        <circle cx="328" cy="398" r="12" fill="#4ADE80" />
        <circle cx="308" cy="396" r="5" fill="#EF4444" />
        <circle cx="322" cy="400" r="5" fill="#EF4444" />
      </g>

      {/* 10. PASTA */}
      <g {...bindObjectProps('pasta')}>
        <ellipse cx="428" cy="422" rx="38" ry="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        <path d="M398 418 Q412 390 428 412 Q444 390 458 418 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
        <circle cx="420" cy="406" r="7" fill="#DC2626" />
        <circle cx="436" cy="408" r="7" fill="#DC2626" />
      </g>

      {/* 11. PANCAKE */}
      <g {...bindObjectProps('pancake')}>
        <ellipse cx="548" cy="420" rx="32" ry="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        <ellipse cx="548" cy="410" rx="30" ry="10" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
        <ellipse cx="548" cy="400" rx="28" ry="10" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
        <rect x="541" y="392" width="14" height="9" rx="3" fill="#FFFBEB" stroke="#CA8A04" strokeWidth="2" />
      </g>

      {/* 12. CUPCAKE */}
      <g {...bindObjectProps('cupcake')}>
        <path d="M642 404 H678 L672 428 H648 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M638 404 C638 384 682 384 682 404 Z" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
        <circle cx="660" cy="382" r="6" fill="#EF4444" />
      </g>

      {/* 13. TEA */}
      <g {...bindObjectProps('tea')}>
        <rect x="738" y="396" width="34" height="32" rx="8" fill="#10B981" stroke="#047857" strokeWidth="3" />
        <path d="M772 402 C784 402 784 420 772 420" stroke="#047857" strokeWidth="3.5" fill="none" />
        <path d="M750 388 Q746 380 750 374 M760 388 Q756 380 760 374" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* 14. NAPKIN */}
      <g {...bindObjectProps('napkin')}>
        <path d="M820 426 L846 392 L872 426 Z" fill="#FFFFFF" stroke="#6366F1" strokeWidth="3" strokeLinejoin="round" />
        <path d="M830 426 L846 404 L862 426 Z" fill="#E0E7FF" />
      </g>
    </>
  );
}

import type { SceneChildHelpers } from './SceneStage';

export function renderZooPart2Content({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Sunny Zoo Part 2: Sky, Oasis Hills & Lagoon */}
      <rect x="0" y="0" width="1000" height="270" fill="#E0F2FE" />
      <circle cx="910" cy="68" r="34" fill="#FDE047" />
      <rect x="0" y="250" width="1000" height="330" fill="#BEF264" />
      <path d="M0 360 Q260 330 520 365 Q780 390 1000 350 V580 H0 Z" fill="#86EFAC" />
      {/* Blue Lagoon for Crocodile, Dolphin, Whale */}
      <ellipse cx="660" cy="500" rx="185" ry="60" fill="#0EA5E9" stroke="#0369A1" strokeWidth="4" />

      {/* Branch for Parrot */}
      <path d="M490 175 Q565 154 630 164" stroke="#92400E" strokeWidth="13" strokeLinecap="round" fill="none" />

      {/* 1. CAMEL */}
      <g {...bindObjectProps('camel')}>
        <ellipse cx="94" cy="286" rx="38" ry="24" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <circle cx="94" cy="256" r="18" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <path d="M126 276 Q142 252 138 232" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" fill="none" />
        <ellipse cx="144" cy="230" rx="15" ry="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        <circle cx="148" cy="227" r="2.5" fill="#1E293B" />
      </g>

      {/* 2. PANDA */}
      <g {...bindObjectProps('panda')}>
        <circle cx="242" cy="252" r="10" fill="#1E293B" />
        <circle cx="278" cy="252" r="10" fill="#1E293B" />
        <circle cx="260" cy="272" r="25" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <ellipse cx="260" cy="316" rx="30" ry="26" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <ellipse cx="250" cy="270" rx="6" ry="8" fill="#1E293B" />
        <ellipse cx="270" cy="270" rx="6" ry="8" fill="#1E293B" />
        <circle cx="250" cy="269" r="2" fill="#FFFFFF" />
        <circle cx="270" cy="269" r="2" fill="#FFFFFF" />
        <circle cx="260" cy="278" r="3.5" fill="#1E293B" />
      </g>

      {/* 3. KANGAROO */}
      <g {...bindObjectProps('kangaroo')}>
        <ellipse cx="406" cy="296" rx="26" ry="34" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <ellipse cx="408" cy="306" rx="14" ry="18" fill="#FDE68A" />
        <circle cx="406" cy="254" r="18" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <ellipse cx="398" cy="232" rx="5" ry="12" fill="#D97706" stroke="#92400E" strokeWidth="2" />
        <ellipse cx="414" cy="232" rx="5" ry="12" fill="#D97706" stroke="#92400E" strokeWidth="2" />
        <circle cx="412" cy="250" r="2.5" fill="#1E293B" />
      </g>

      {/* 4. PARROT */}
      <g {...bindObjectProps('parrot')}>
        <ellipse cx="552" cy="144" rx="18" ry="26" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        <ellipse cx="546" cy="148" rx="10" ry="16" fill="#22C55E" />
        <circle cx="556" cy="122" r="14" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
        <path d="M568 120 Q580 124 570 132 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        <circle cx="560" cy="119" r="2.5" fill="#1E293B" />
      </g>

      {/* 5. BEE */}
      <g {...bindObjectProps('bee')}>
        <ellipse cx="654" cy="122" rx="12" ry="16" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" transform="rotate(-20 654 122)" />
        <ellipse cx="670" cy="122" rx="12" ry="16" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" transform="rotate(20 670 122)" />
        <ellipse cx="662" cy="144" rx="24" ry="16" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
        <line x1="652" y1="129" x2="652" y2="159" stroke="#1E293B" strokeWidth="5" />
        <line x1="666" y1="129" x2="666" y2="159" stroke="#1E293B" strokeWidth="5" />
        <circle cx="678" cy="141" r="2.5" fill="#1E293B" />
      </g>

      {/* 6. DEER */}
      <g {...bindObjectProps('deer')}>
        <ellipse cx="754" cy="290" rx="34" ry="22" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <circle cx="780" cy="256" r="18" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        {/* Antlers */}
        <path d="M772 240 L762 218 M788 240 L798 218" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="744" cy="284" r="4" fill="#FEF3C7" />
        <circle cx="758" cy="292" r="4" fill="#FEF3C7" />
        <circle cx="786" cy="252" r="2.5" fill="#1E293B" />
      </g>

      {/* 7. HIPPO */}
      <g {...bindObjectProps('hippo')}>
        <ellipse cx="892" cy="296" rx="44" ry="30" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="3.5" />
        <ellipse cx="854" cy="286" rx="28" ry="22" fill="#A78BFA" stroke="#5B21B6" strokeWidth="3" />
        <circle cx="844" cy="286" r="3" fill="#4C1D95" />
        <circle cx="860" cy="286" r="3" fill="#4C1D95" />
        <circle cx="856" cy="272" r="3" fill="#1E293B" />
      </g>

      {/* 8. FOX */}
      <g {...bindObjectProps('fox')}>
        <ellipse cx="100" cy="468" rx="34" ry="22" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
        <path d="M108 424 L126 456 L90 456 Z" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="104" cy="444" r="2.5" fill="#1E293B" />
        <circle cx="114" cy="444" r="2.5" fill="#1E293B" />
        <circle cx="109" cy="454" r="3.5" fill="#1E293B" />
      </g>

      {/* 9. PEACOCK */}
      <g {...bindObjectProps('peacock')}>
        <path d="M198 476 A46 46 0 0 1 290 476 Z" fill="#10B981" stroke="#047857" strokeWidth="3" />
        <circle cx="220" cy="452" r="6" fill="#38BDF8" />
        <circle cx="244" cy="444" r="6" fill="#FACC15" />
        <circle cx="268" cy="452" r="6" fill="#38BDF8" />
        <ellipse cx="244" cy="482" rx="18" ry="24" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
        <circle cx="244" cy="454" r="12" fill="#0284C7" />
        <circle cx="248" cy="452" r="2.5" fill="#FFFFFF" />
      </g>

      {/* 10. SNAKE */}
      <g {...bindObjectProps('snake')}>
        <path d="M332 518 Q356 486 382 514 Q404 536 420 502" stroke="#16A34A" strokeWidth="18" strokeLinecap="round" fill="none" />
        <circle cx="422" cy="496" r="12" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
        <circle cx="426" cy="493" r="2.5" fill="#1E293B" />
        <path d="M434 498 L444 494 M434 498 L444 502" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 11. CROCODILE */}
      <g {...bindObjectProps('crocodile')}>
        <ellipse cx="520" cy="502" rx="46" ry="16" fill="#15803D" stroke="#14532D" strokeWidth="3" />
        <rect x="546" y="492" width="36" height="16" rx="7" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
        <circle cx="552" cy="488" r="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="2" />
        <circle cx="552" cy="488" r="2.5" fill="#1E293B" />
      </g>

      {/* 12. DOLPHIN */}
      <g {...bindObjectProps('dolphin')}>
        <path d="M618 484 C624 446 668 446 678 484 C662 474 636 474 618 484 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
        <circle cx="660" cy="466" r="2.5" fill="#1E293B" />
      </g>

      {/* 13. WHALE */}
      <g {...bindObjectProps('whale')}>
        <path d="M718 518 C718 476 794 476 794 518 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3" />
        <path d="M756 476 V456 M756 456 Q742 444 736 456 M756 456 Q770 444 776 456" stroke="#7DD3FC" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="776" cy="504" r="3" fill="#FFFFFF" />
      </g>

      {/* 14. FLAMINGO */}
      <g {...bindObjectProps('flamingo')}>
        <line x1="892" y1="478" x2="892" y2="528" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="892" cy="466" rx="22" ry="15" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
        <path d="M908 460 Q916 422 898 418" stroke="#F472B6" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="896" cy="418" r="10" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
        <path d="M886 418 L874 424 L886 426 Z" fill="#1E293B" />
      </g>
    </>
  );
}

import type { SceneChildHelpers } from './SceneStage';

export function renderZooContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Sunny Safari Sky, Savanna Hills & Pond */}
      <rect x="0" y="0" width="1000" height="270" fill="#BAE6FD" />
      <circle cx="90" cy="68" r="34" fill="#FDE047" />
      <rect x="0" y="250" width="1000" height="330" fill="#86EFAC" />
      <path d="M0 365 Q280 340 520 370 Q760 395 1000 355 V580 H0 Z" fill="#4ADE80" />
      {/* Pond for Duck, Frog, Fish */}
      <ellipse cx="670" cy="500" rx="145" ry="56" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />

      {/* Tree branch for Monkey & Owl */}
      <path d="M510 170 Q595 152 695 162" stroke="#92400E" strokeWidth="14" strokeLinecap="round" fill="none" />

      {/* 1. LION */}
      <g {...bindObjectProps('lion')}>
        <circle cx="102" cy="272" r="34" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <circle cx="102" cy="272" r="24" fill="#FBBF24" />
        <ellipse cx="102" cy="316" rx="28" ry="20" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
        <circle cx="94" cy="268" r="3" fill="#1E293B" />
        <circle cx="110" cy="268" r="3" fill="#1E293B" />
        <path d="M97 278 Q102 283 107 278" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 2. ELEPHANT */}
      <g {...bindObjectProps('elephant')}>
        <ellipse cx="242" cy="274" rx="46" ry="34" fill="#94A3B8" stroke="#475569" strokeWidth="3.5" />
        <circle cx="282" cy="256" r="26" fill="#94A3B8" stroke="#475569" strokeWidth="3.5" />
        <ellipse cx="262" cy="256" rx="16" ry="22" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
        <path d="M304 260 Q320 282 308 298" stroke="#94A3B8" strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="288" cy="250" r="3" fill="#1E293B" />
      </g>

      {/* 3. GIRAFFE */}
      <g {...bindObjectProps('giraffe')}>
        <rect x="406" y="148" width="22" height="128" rx="10" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
        <ellipse cx="422" cy="284" rx="34" ry="24" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
        <ellipse cx="418" cy="140" rx="20" ry="15" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
        <circle cx="416" cy="186" r="5" fill="#B45309" />
        <circle cx="418" cy="222" r="6" fill="#B45309" />
        <circle cx="430" cy="282" r="7" fill="#B45309" />
        <circle cx="426" cy="138" r="2.5" fill="#1E293B" />
      </g>

      {/* 4. MONKEY */}
      <g {...bindObjectProps('monkey')}>
        <circle cx="556" cy="196" r="22" fill="#92400E" stroke="#78350F" strokeWidth="3" />
        <circle cx="534" cy="194" r="8" fill="#92400E" />
        <circle cx="578" cy="194" r="8" fill="#92400E" />
        <ellipse cx="556" cy="202" rx="15" ry="12" fill="#FDE68A" />
        <ellipse cx="556" cy="236" rx="18" ry="22" fill="#92400E" stroke="#78350F" strokeWidth="3" />
        <circle cx="550" cy="196" r="2.5" fill="#1E293B" />
        <circle cx="562" cy="196" r="2.5" fill="#1E293B" />
      </g>

      {/* 5. OWL */}
      <g {...bindObjectProps('owl')}>
        <ellipse cx="648" cy="136" rx="22" ry="26" fill="#A855F7" stroke="#6B21A8" strokeWidth="3" />
        <circle cx="640" cy="128" r="8" fill="#FFFFFF" />
        <circle cx="656" cy="128" r="8" fill="#FFFFFF" />
        <circle cx="640" cy="128" r="3.5" fill="#1E293B" />
        <circle cx="656" cy="128" r="3.5" fill="#1E293B" />
        <path d="M644 136 L648 144 L652 136 Z" fill="#FBBF24" />
      </g>

      {/* 6. ZEBRA */}
      <g {...bindObjectProps('zebra')}>
        <ellipse cx="754" cy="286" rx="38" ry="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
        <circle cx="786" cy="260" r="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
        <line x1="736" y1="264" x2="736" y2="308" stroke="#1E293B" strokeWidth="5" />
        <line x1="752" y1="262" x2="752" y2="310" stroke="#1E293B" strokeWidth="5" />
        <line x1="768" y1="264" x2="768" y2="308" stroke="#1E293B" strokeWidth="5" />
        <circle cx="792" cy="256" r="2.5" fill="#1E293B" />
      </g>

      {/* 7. BEAR */}
      <g {...bindObjectProps('bear')}>
        <circle cx="876" cy="248" r="10" fill="#78350F" />
        <circle cx="916" cy="248" r="10" fill="#78350F" />
        <circle cx="896" cy="268" r="26" fill="#92400E" stroke="#451A03" strokeWidth="3" />
        <ellipse cx="896" cy="316" rx="34" ry="30" fill="#92400E" stroke="#451A03" strokeWidth="3" />
        <ellipse cx="896" cy="276" rx="11" ry="8" fill="#FDE68A" />
        <circle cx="888" cy="264" r="3" fill="#1E293B" />
        <circle cx="904" cy="264" r="3" fill="#1E293B" />
      </g>

      {/* 8. TIGER */}
      <g {...bindObjectProps('tiger')}>
        <ellipse cx="96" cy="462" rx="38" ry="24" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
        <circle cx="128" cy="438" r="22" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
        <line x1="80" y1="442" x2="86" y2="466" stroke="#1E293B" strokeWidth="4" />
        <line x1="98" y1="440" x2="102" y2="466" stroke="#1E293B" strokeWidth="4" />
        <circle cx="134" cy="434" r="2.5" fill="#1E293B" />
      </g>

      {/* 9. RABBIT */}
      <g {...bindObjectProps('rabbit')}>
        <ellipse cx="222" cy="444" rx="7" ry="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        <ellipse cx="238" cy="444" rx="7" ry="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        <circle cx="230" cy="472" r="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
        <ellipse cx="230" cy="500" rx="20" ry="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="224" cy="470" r="2.5" fill="#1E293B" />
        <circle cx="236" cy="470" r="2.5" fill="#1E293B" />
        <circle cx="230" cy="476" r="3" fill="#FB7185" />
      </g>

      {/* 10. TURTLE */}
      <g {...bindObjectProps('turtle')}>
        <path d="M324 516 A32 28 0 0 1 388 516 Z" fill="#15803D" stroke="#14532D" strokeWidth="3" />
        <circle cx="396" cy="506" r="12" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
        <circle cx="400" cy="504" r="2.5" fill="#1E293B" />
      </g>

      {/* 11. FROG */}
      <g {...bindObjectProps('frog')}>
        <ellipse cx="496" cy="502" rx="24" ry="18" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
        <circle cx="484" cy="484" r="8" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.5" />
        <circle cx="508" cy="484" r="8" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.5" />
        <circle cx="484" cy="484" r="3" fill="#1E293B" />
        <circle cx="508" cy="484" r="3" fill="#1E293B" />
      </g>

      {/* 12. DUCK */}
      <g {...bindObjectProps('duck')}>
        <ellipse cx="622" cy="482" rx="24" ry="15" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
        <circle cx="638" cy="464" r="13" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
        <path d="M650 464 L662 468 L650 472 Z" fill="#F97316" />
        <circle cx="642" cy="462" r="2.5" fill="#1E293B" />
      </g>

      {/* 13. FISH */}
      <g {...bindObjectProps('fish')}>
        <ellipse cx="732" cy="516" rx="24" ry="14" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
        <path d="M708 516 L692 504 V528 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
        <circle cx="744" cy="512" r="3" fill="#1E293B" />
      </g>

      {/* 14. PENGUIN */}
      <g {...bindObjectProps('penguin')}>
        <ellipse cx="888" cy="472" rx="26" ry="38" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <ellipse cx="888" cy="480" rx="17" ry="26" fill="#FFFFFF" />
        <circle cx="880" cy="454" r="3" fill="#FFFFFF" />
        <circle cx="896" cy="454" r="3" fill="#FFFFFF" />
        <path d="M883 460 L888 468 L893 460 Z" fill="#F97316" />
      </g>
    </>
  );
}

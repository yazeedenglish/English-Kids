import type { SceneChildHelpers } from './SceneStage';

export function renderSupermarketPart2Content({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Bright Supermarket Part 2 — Indigo/Sky Striped Awning & Shelves */}
      <rect x="0" y="0" width="1000" height="410" fill="#F0F9FF" />
      {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((x, idx) => (
        <path
          key={x}
          d={`M${x} 0 H${x + 100} V48 Q${x + 50} 66 ${x} 48 Z`}
          fill={idx % 2 === 0 ? '#6366F1' : '#FFFFFF'}
          stroke="#A5B4FC"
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
      <rect x="34" y="230" width="932" height="18" fill="#D97706" />
      <rect x="34" y="382" width="932" height="22" fill="#B45309" />

      {/* ===== ROW 1 (8 items) ===== */}

      {/* 1. PEAR */}
      <g {...bindObjectProps('pear')}>
        <path d="M96 168 C108 168 112 184 118 198 C124 214 114 226 96 226 C78 226 68 214 74 198 C80 184 84 168 96 168 Z" fill="#84CC16" stroke="#4D7C0F" strokeWidth="3" />
        <path d="M96 168 V156" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* 2. PEACH */}
      <g {...bindObjectProps('peach')}>
        <circle cx="212" cy="198" r="27" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
        <path d="M212 172 Q220 198 212 224" stroke="#F97316" strokeWidth="3" fill="none" />
        <ellipse cx="222" cy="168" rx="10" ry="5" fill="#22C55E" transform="rotate(-20 222 168)" />
      </g>

      {/* 3. CHERRY */}
      <g {...bindObjectProps('cherry')}>
        <path d="M312 204 Q322 172 330 162 Q338 172 344 204" stroke="#15803D" strokeWidth="4" fill="none" />
        <circle cx="310" cy="210" r="15" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
        <circle cx="342" cy="210" r="15" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
      </g>

      {/* 4. PINEAPPLE */}
      <g {...bindObjectProps('pineapple')}>
        <path d="M426 174 L440 150 L454 174 M432 174 L440 156 L448 174" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="440" cy="200" rx="22" ry="28" fill="#EAB308" stroke="#A16207" strokeWidth="3" />
        <line x1="424" y1="188" x2="456" y2="212" stroke="#CA8A04" strokeWidth="2.5" />
        <line x1="456" y1="188" x2="424" y2="212" stroke="#CA8A04" strokeWidth="2.5" />
      </g>

      {/* 5. MANGO */}
      <g {...bindObjectProps('mango')}>
        <ellipse cx="556" cy="198" rx="28" ry="22" fill="#F59E0B" stroke="#B45309" strokeWidth="3" transform="rotate(-18 556 198)" />
        <ellipse cx="566" cy="170" rx="10" ry="5" fill="#22C55E" transform="rotate(-25 566 170)" />
      </g>

      {/* 6. LEMON */}
      <g {...bindObjectProps('lemon')}>
        <ellipse cx="674" cy="200" rx="30" ry="21" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
        <circle cx="642" cy="200" r="5" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
        <circle cx="706" cy="200" r="5" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
      </g>

      {/* 7. CUCUMBER */}
      <g {...bindObjectProps('cucumber')}>
        <rect x="760" y="188" width="60" height="24" rx="12" fill="#22C55E" stroke="#15803D" strokeWidth="3" transform="rotate(-16 790 200)" />
        <circle cx="780" cy="200" r="2.5" fill="#15803D" />
        <circle cx="798" cy="194" r="2.5" fill="#15803D" />
      </g>

      {/* 8. CORN */}
      <g {...bindObjectProps('corn')}>
        <ellipse cx="892" cy="194" rx="16" ry="30" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
        <path d="M874 202 Q892 232 910 202" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" fill="none" />
      </g>

      {/* ===== ROW 2 (8 items) ===== */}

      {/* 9. POTATO */}
      <g {...bindObjectProps('potato')}>
        <ellipse cx="96" cy="354" rx="30" ry="22" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <circle cx="84" cy="348" r="2.5" fill="#78350F" />
        <circle cx="106" cy="358" r="2.5" fill="#78350F" />
      </g>

      {/* 10. RICE */}
      <g {...bindObjectProps('rice')}>
        <rect x="188" y="318" width="52" height="62" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
        <rect x="188" y="336" width="52" height="22" fill="#38BDF8" />
        <circle cx="206" cy="347" r="3" fill="#FFFFFF" />
        <circle cx="214" cy="347" r="3" fill="#FFFFFF" />
        <circle cx="222" cy="347" r="3" fill="#FFFFFF" />
      </g>

      {/* 11. BUTTER */}
      <g {...bindObjectProps('butter')}>
        <rect x="296" y="346" width="62" height="32" rx="8" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
        <rect x="306" y="338" width="42" height="10" rx="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
      </g>

      {/* 12. YOGURT */}
      <g {...bindObjectProps('yogurt')}>
        <path d="M416 332 H464 L458 378 H422 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
        <rect x="412" y="324" width="56" height="10" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="440" cy="356" r="10" fill="#FB7185" />
      </g>

      {/* 13. COOKIE */}
      <g {...bindObjectProps('cookie')}>
        <circle cx="556" cy="350" r="28" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <circle cx="546" cy="342" r="4" fill="#451A03" />
        <circle cx="566" cy="344" r="4" fill="#451A03" />
        <circle cx="556" cy="360" r="4" fill="#451A03" />
        <circle cx="544" cy="358" r="3" fill="#451A03" />
      </g>

      {/* 14. CHOCOLATE */}
      <g {...bindObjectProps('chocolate')}>
        <rect x="648" y="318" width="52" height="62" rx="6" fill="#78350F" stroke="#451A03" strokeWidth="3" />
        <line x1="674" y1="318" x2="674" y2="356" stroke="#451A03" strokeWidth="2.5" />
        <line x1="648" y1="338" x2="700" y2="338" stroke="#451A03" strokeWidth="2.5" />
        <rect x="646" y="352" width="56" height="28" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
      </g>

      {/* 15. DONUT */}
      <g {...bindObjectProps('donut')}>
        <circle cx="788" cy="350" r="28" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <circle cx="788" cy="350" r="24" fill="#EC4899" />
        <circle cx="788" cy="350" r="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
        <circle cx="776" cy="336" r="2.5" fill="#FEF08A" />
        <circle cx="802" cy="340" r="2.5" fill="#38BDF8" />
        <circle cx="798" cy="364" r="2.5" fill="#4ADE80" />
      </g>

      {/* 16. WATER */}
      <g {...bindObjectProps('water')}>
        <rect x="874" y="320" width="36" height="60" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
        <rect x="883" y="306" width="18" height="14" rx="4" fill="#0284C7" />
        <rect x="874" y="340" width="36" height="18" fill="#38BDF8" />
      </g>
    </>
  );
}

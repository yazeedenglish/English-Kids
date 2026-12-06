import type { SceneChildHelpers } from './SceneStage';

export function renderClassroomContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Classroom Wall & Floor */}
      <rect x="0" y="0" width="1000" height="390" fill="#FEFCE8" />
      <rect x="0" y="390" width="1000" height="190" fill="#E2B98A" />

      {/* 1. BOARD */}
      <g {...bindObjectProps('board')}>
        <rect x="275" y="76" width="380" height="186" rx="10" fill="#15803D" stroke="#92400E" strokeWidth="10" />
        <text x="465" y="156" textAnchor="middle" fill="#FFFFFF" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="42">
          A B C 1 2 3
        </text>
        <rect x="275" y="256" width="380" height="14" rx="4" fill="#B45309" />
      </g>

      {/* 2. CHALK */}
      <g {...bindObjectProps('chalk')}>
        <rect x="328" y="246" width="44" height="12" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        <rect x="380" y="246" width="34" height="12" rx="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
      </g>

      {/* 3. MAP */}
      <g {...bindObjectProps('map')}>
        <rect x="46" y="106" width="142" height="114" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" />
        <path d="M64 134 Q90 122 108 144 Q98 172 72 166 Z" fill="#4ADE80" />
        <path d="M126 142 Q156 130 172 158 Q154 190 130 182 Z" fill="#22C55E" />
      </g>

      {/* 4. BELL */}
      <g {...bindObjectProps('bell')}>
        <path d="M694 128 C694 94 738 94 738 128 L746 146 H686 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="716" cy="150" r="8" fill="#D97706" />
      </g>

      {/* Teacher Desk holding Computer & Globe */}
      <rect x="676" y="330" width="248" height="84" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />

      {/* 5. COMPUTER */}
      <g {...bindObjectProps('computer')}>
        <rect x="694" y="246" width="102" height="68" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <rect x="702" y="254" width="86" height="52" rx="4" fill="#38BDF8" />
        <rect x="736" y="314" width="18" height="16" fill="#475569" />
        <rect x="718" y="324" width="54" height="8" rx="3" fill="#334155" />
      </g>

      {/* 6. GLOBE */}
      <g {...bindObjectProps('globe')}>
        <circle cx="854" cy="264" r="36" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
        <path d="M832 252 Q854 240 872 258 Q860 282 838 276 Z" fill="#34D399" />
        <path d="M824 234 A46 46 0 0 1 884 294" stroke="#B45309" strokeWidth="5" fill="none" />
        <rect x="836" y="314" width="36" height="16" rx="5" fill="#92400E" />
      </g>

      {/* Student Long Table in Foreground holding School Supplies */}
      <rect x="76" y="428" width="856" height="26" rx="10" fill="#F59E0B" stroke="#92400E" strokeWidth="3.5" />
      <rect x="104" y="454" width="18" height="62" rx="5" fill="#92400E" />
      <rect x="886" y="454" width="18" height="62" rx="5" fill="#92400E" />

      {/* 7. BOOK */}
      <g {...bindObjectProps('book')}>
        <rect x="108" y="388" width="66" height="44" rx="6" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        <rect x="118" y="396" width="46" height="12" rx="3" fill="#FEF08A" />
      </g>

      {/* 8. NOTEBOOK */}
      <g {...bindObjectProps('notebook')}>
        <rect x="200" y="386" width="60" height="46" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
        {[394, 404, 414, 424].map((y) => (
          <circle key={y} cx="200" cy={y} r="3.5" fill="#E2E8F0" />
        ))}
        <rect x="214" y="398" width="34" height="10" rx="3" fill="#FFFFFF" />
      </g>

      {/* 9. PENCIL (clean classic yellow pencil with pink eraser & sharp tip) */}
      <g {...bindObjectProps('pencil')}>
        <g transform="rotate(14 316 402)">
          {/* Pink eraser */}
          <rect x="307" y="416" width="16" height="12" rx="4" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
          {/* Silver ferrule */}
          <rect x="307" y="409" width="16" height="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          {/* Yellow wooden body */}
          <rect x="307" y="371" width="16" height="39" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <line x1="312" y1="371" x2="312" y2="409" stroke="#EAB308" strokeWidth="2" />
          <line x1="318" y1="371" x2="318" y2="409" stroke="#EAB308" strokeWidth="2" />
          {/* Sharpened wood cone */}
          <path d="M307 371 L315 352 L323 371 Z" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          {/* Graphite lead tip */}
          <path d="M312.5 358 L315 352 L317.5 358 Z" fill="#1E293B" />
        </g>
      </g>

      {/* 10. PEN (clean sleek indigo ballpoint pen with pocket clip & tapered nib) */}
      <g {...bindObjectProps('pen')}>
        <g transform="rotate(-10 374 402)">
          {/* Clicker top */}
          <rect x="370" y="355" width="8" height="7" rx="2.5" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
          {/* Main barrel */}
          <rect x="367" y="361" width="14" height="47" rx="5" fill="#6366F1" stroke="#3730A3" strokeWidth="2" />
          {/* Grip band */}
          <rect x="367" y="392" width="14" height="14" fill="#4338CA" />
          {/* Metallic pocket clip */}
          <path d="M381 366 H386 V386" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Tapered metallic nib */}
          <path d="M367 408 L374 426 L381 408 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
          {/* Ink ball tip */}
          <circle cx="374" cy="426" r="2.2" fill="#1E293B" />
        </g>
      </g>

      {/* 11. ERASER */}
      <g {...bindObjectProps('eraser')}>
        <rect x="422" y="406" width="42" height="24" rx="6" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" />
        <rect x="444" y="406" width="20" height="24" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
      </g>

      {/* 12. RULER */}
      <g {...bindObjectProps('ruler')}>
        <rect x="488" y="408" width="76" height="22" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
        {[500, 512, 524, 536, 548].map((x) => (
          <line key={x} x1={x} y1="408" x2={x} y2="418" stroke="#92400E" strokeWidth="2" />
        ))}
      </g>

      {/* 13. SCISSORS */}
      <g {...bindObjectProps('scissors')}>
        <line x1="590" y1="382" x2="616" y2="420" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
        <line x1="616" y1="382" x2="590" y2="420" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
        <circle cx="588" cy="422" r="10" fill="none" stroke="#EF4444" strokeWidth="5" />
        <circle cx="618" cy="422" r="10" fill="none" stroke="#EF4444" strokeWidth="5" />
      </g>

      {/* 14. CRAYON */}
      <g {...bindObjectProps('crayon')}>
        <rect x="866" y="388" width="22" height="44" rx="4" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" />
        <path d="M866 388 L877 368 L888 388 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
        <rect x="866" y="404" width="22" height="8" fill="#FCE7F3" />
      </g>
    </>
  );
}

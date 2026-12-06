import type { SceneChildHelpers } from './SceneStage';

export function renderBedroomContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Cozy Lavender/Sky Bedroom Wall & Wooden Floor */}
      <rect x="0" y="0" width="1000" height="390" fill="#F5F3FF" />
      <rect x="0" y="372" width="1000" height="18" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
      <rect x="0" y="390" width="1000" height="190" fill="#E9C49B" />

      {/* Decorative Window & Curtain */}
      <rect x="305" y="70" width="140" height="130" rx="10" fill="#312E81" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M352 104 A16 16 0 1 0 370 124 A12 12 0 1 1 352 104 Z" fill="#FDE047" />
      <circle cx="404" cy="108" r="3.5" fill="#FEF08A" />
      <circle cx="422" cy="134" r="2.5" fill="#FEF08A" />

      {/* 1. CURTAIN */}
      <g {...bindObjectProps('curtain')}>
        <rect x="285" y="58" width="180" height="10" rx="5" fill="#92400E" />
        <path d="M294 68 H332 C324 128 320 185 304 220 H290 Z" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="3" />
        <path d="M456 68 H418 C426 128 430 185 446 220 H460 Z" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="3" />
      </g>

      {/* 2. WARDROBE */}
      <g {...bindObjectProps('wardrobe')}>
        <rect x="42" y="122" width="150" height="278" rx="12" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
        <line x1="117" y1="122" x2="117" y2="400" stroke="#92400E" strokeWidth="3.5" />
        <circle cx="105" cy="260" r="6" fill="#FEF08A" />
        <circle cx="129" cy="260" r="6" fill="#FEF08A" />
      </g>

      {/* 3. BED */}
      <g {...bindObjectProps('bed')}>
        <rect x="236" y="256" width="26" height="162" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="486" y="318" width="24" height="100" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="256" y="328" width="236" height="72" rx="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
        <rect x="250" y="378" width="248" height="28" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="3" />
      </g>

      {/* 4. PILLOW */}
      <g {...bindObjectProps('pillow')}>
        <rect x="264" y="294" width="74" height="40" rx="16" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
      </g>

      {/* 5. TEDDY BEAR */}
      <g {...bindObjectProps('teddy-bear')}>
        <circle cx="342" cy="272" r="9" fill="#B45309" />
        <circle cx="370" cy="272" r="9" fill="#B45309" />
        <circle cx="356" cy="288" r="20" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
        <ellipse cx="356" cy="322" rx="22" ry="20" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
        <ellipse cx="356" cy="292" rx="8" ry="6" fill="#FDE68A" />
        <circle cx="349" cy="284" r="2.5" fill="#1E293B" />
        <circle cx="363" cy="284" r="2.5" fill="#1E293B" />
        <circle cx="356" cy="290" r="2.5" fill="#1E293B" />
      </g>

      {/* 6. BLANKET */}
      <g {...bindObjectProps('blanket')}>
        <path d="M332 328 H492 V394 H332 C320 374 320 348 332 328 Z" fill="#FB7185" stroke="#E11D48" strokeWidth="3" />
        <line x1="358" y1="328" x2="358" y2="394" stroke="#FECDD3" strokeWidth="6" />
        <line x1="418" y1="328" x2="418" y2="394" stroke="#FECDD3" strokeWidth="6" />
      </g>

      {/* 7. NIGHTSTAND */}
      <g {...bindObjectProps('nightstand')}>
        <rect x="524" y="330" width="76" height="84" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
        <rect x="534" y="342" width="56" height="24" rx="4" fill="#FDE68A" />
        <circle cx="562" cy="354" r="4" fill="#B45309" />
        <rect x="534" y="374" width="56" height="28" rx="4" fill="#FDE68A" />
        <circle cx="562" cy="388" r="4" fill="#B45309" />
      </g>

      {/* 8. ALARM CLOCK */}
      <g {...bindObjectProps('alarm-clock')}>
        <circle cx="544" cy="288" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
        <circle cx="580" cy="288" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
        <circle cx="562" cy="306" r="24" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        <circle cx="562" cy="306" r="18" fill="#FFFFFF" />
        <line x1="562" y1="306" x2="562" y2="294" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="562" y1="306" x2="572" y2="310" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 9. MIRROR */}
      <g {...bindObjectProps('mirror')}>
        <ellipse cx="678" cy="184" rx="48" ry="76" fill="#BAE6FD" stroke="#F59E0B" strokeWidth="8" />
        <line x1="654" y1="146" x2="676" y2="124" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
        <line x1="660" y1="168" x2="692" y2="136" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* 10. DESK */}
      <g {...bindObjectProps('desk')}>
        <rect x="752" y="302" width="204" height="20" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
        <rect x="762" y="322" width="16" height="94" rx="4" fill="#0284C7" />
        <rect x="884" y="322" width="64" height="94" rx="6" fill="#0EA5E9" stroke="#0284C7" strokeWidth="3" />
        <rect x="896" y="338" width="40" height="22" rx="4" fill="#E0F2FE" />
        <rect x="896" y="372" width="40" height="26" rx="4" fill="#E0F2FE" />
      </g>

      {/* 11. CHAIR */}
      <g {...bindObjectProps('chair')}>
        <rect x="802" y="366" width="58" height="46" rx="10" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
        <rect x="796" y="408" width="70" height="16" rx="6" fill="#EC4899" stroke="#BE185D" strokeWidth="3" />
        <rect x="806" y="424" width="10" height="44" rx="4" fill="#9D174D" />
        <rect x="846" y="424" width="10" height="44" rx="4" fill="#9D174D" />
      </g>

      {/* 12. BACKPACK */}
      <g {...bindObjectProps('backpack')}>
        <path d="M686 410 C686 382 746 382 746 410 V474 C746 482 740 486 732 486 H700 C692 486 686 482 686 474 Z" fill="#10B981" stroke="#047857" strokeWidth="3.5" />
        <rect x="698" y="436" width="36" height="32" rx="8" fill="#34D399" stroke="#047857" strokeWidth="2.5" />
        <path d="M704 388 C704 374 728 374 728 388" stroke="#047857" strokeWidth="5" fill="none" />
      </g>
    </>
  );
}

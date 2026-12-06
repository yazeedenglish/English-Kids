import type { SceneChildHelpers } from './SceneStage';

export function renderKitchenContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      {/* Wall & Checkered Kitchen Floor */}
      <rect x="0" y="0" width="1000" height="390" fill="#FFF7ED" />
      <rect x="0" y="180" width="1000" height="110" fill="#E0F2FE" opacity="0.65" />
      <rect x="0" y="390" width="1000" height="190" fill="#FED7AA" />
      <g fill="#FDBA74" opacity="0.5">
        {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
          <g key={x}>
            <rect x={x} y="390" width="50" height="48" />
            <rect x={x + 50} y="438" width="50" height="48" />
            <rect x={x} y="486" width="50" height="48" />
            <rect x={x + 50} y="534" width="50" height="46" />
          </g>
        ))}
      </g>

      {/* Upper Cabinets (decor) */}
      <rect x="220" y="26" width="230" height="94" rx="10" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
      <line x1="335" y1="26" x2="335" y2="120" stroke="#D97706" strokeWidth="3" />
      <rect x="570" y="26" width="290" height="94" rx="10" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
      <line x1="715" y1="26" x2="715" y2="120" stroke="#D97706" strokeWidth="3" />

      {/* Counter Base */}
      <rect x="210" y="268" width="665" height="132" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
      <rect x="204" y="256" width="678" height="20" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />

      {/* 1. FRIDGE */}
      <g {...bindObjectProps('fridge')}>
        <rect x="44" y="114" width="136" height="286" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
        <line x1="44" y1="226" x2="180" y2="226" stroke="#0284C7" strokeWidth="3.5" />
        <rect x="156" y="156" width="9" height="42" rx="4.5" fill="#0369A1" />
        <rect x="156" y="252" width="9" height="62" rx="4.5" fill="#0369A1" />
        {/* Cute magnets */}
        <circle cx="88" cy="166" r="9" fill="#FB7185" />
        <circle cx="116" cy="182" r="8" fill="#FBBF24" />
      </g>

      {/* 2. OVEN */}
      <g {...bindObjectProps('oven')}>
        <rect x="234" y="268" width="176" height="132" rx="8" fill="#475569" stroke="#1E293B" strokeWidth="3.5" />
        <rect x="254" y="302" width="136" height="78" rx="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
        <rect x="266" y="314" width="112" height="54" rx="5" fill="#F97316" opacity="0.55" />
        {/* Knobs */}
        {[262, 294, 326, 358].map((x) => (
          <circle key={x} cx={x} cy="285" r="7" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
        ))}
      </g>

      {/* 3. POT (on stove) */}
      <g {...bindObjectProps('pot')}>
        <rect x="252" y="212" width="66" height="44" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        <rect x="242" y="220" width="12" height="8" rx="4" fill="#991B1B" />
        <rect x="316" y="220" width="12" height="8" rx="4" fill="#991B1B" />
        <path d="M250 212 Q285 196 320 212 Z" fill="#F87171" stroke="#991B1B" strokeWidth="3" />
        <circle cx="285" cy="198" r="5" fill="#991B1B" />
      </g>

      {/* 4. PAN (on stove) */}
      <g {...bindObjectProps('pan')}>
        <rect x="334" y="236" width="62" height="20" rx="6" fill="#334155" stroke="#0F172A" strokeWidth="3" />
        <rect x="394" y="240" width="38" height="9" rx="4.5" fill="#1E293B" />
        <ellipse cx="365" cy="236" rx="22" ry="6" fill="#FEF08A" />
        <circle cx="365" cy="236" r="7" fill="#F59E0B" />
      </g>

      {/* 5. SINK */}
      <g {...bindObjectProps('sink')}>
        <rect x="462" y="246" width="132" height="22" rx="6" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" />
        <path d="M528 246 V206 C528 190 554 190 554 206 V218" stroke="#64748B" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M554 224 L554 242" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 4" />
      </g>

      {/* 6. KETTLE */}
      <g {...bindObjectProps('kettle')}>
        <path d="M626 256 C626 220 676 220 676 256 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
        <path d="M674 234 C690 234 690 254 674 254" stroke="#0369A1" strokeWidth="5" fill="none" />
        <path d="M628 238 L614 226" stroke="#0369A1" strokeWidth="5" strokeLinecap="round" />
        <circle cx="651" cy="222" r="5" fill="#0369A1" />
      </g>

      {/* 7. BLENDER */}
      <g {...bindObjectProps('blender')}>
        <rect x="716" y="232" width="44" height="26" rx="6" fill="#EC4899" stroke="#9D174D" strokeWidth="3" />
        <path d="M720 182 H756 L750 232 H726 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
        <path d="M724 206 H752 L748 230 H728 Z" fill="#F472B6" opacity="0.8" />
        <rect x="716" y="174" width="44" height="10" rx="4" fill="#9D174D" />
      </g>

      {/* 8. TOASTER */}
      <g {...bindObjectProps('toaster')}>
        <rect x="794" y="220" width="66" height="38" rx="10" fill="#10B981" stroke="#047857" strokeWidth="3" />
        <rect x="806" y="206" width="18" height="16" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        <rect x="830" y="206" width="18" height="16" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        <rect x="860" y="232" width="8" height="6" rx="3" fill="#065F46" />
      </g>

      {/* 9. TRASH CAN */}
      <g {...bindObjectProps('trash-can')}>
        <path d="M896 322 H960 L952 406 H904 Z" fill="#64748B" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
        <rect x="890" y="310" width="76" height="14" rx="5" fill="#94A3B8" stroke="#334155" strokeWidth="3" />
        <rect x="918" y="302" width="20" height="8" rx="4" fill="#475569" />
      </g>

      {/* Dining Table in Foreground holding Plate, Cup, Spoon, Fork, Knife */}
      <rect x="315" y="486" width="350" height="22" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3" />
      <rect x="338" y="508" width="16" height="54" rx="5" fill="#78350F" />
      <rect x="626" y="508" width="16" height="54" rx="5" fill="#78350F" />

      {/* 10. PLATE */}
      <g {...bindObjectProps('plate')}>
        <ellipse cx="386" cy="480" rx="42" ry="14" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3.5" />
        <ellipse cx="386" cy="480" rx="26" ry="7" fill="#E0F2FE" />
      </g>

      {/* 11. CUP */}
      <g {...bindObjectProps('cup')}>
        <rect x="448" y="452" width="32" height="34" rx="7" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
        <path d="M480 458 C492 458 492 478 480 478" stroke="#BE123C" strokeWidth="3.5" fill="none" />
      </g>

      {/* 12. SPOON */}
      <g {...bindObjectProps('spoon')}>
        <rect x="515" y="466" width="7" height="24" rx="3.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <ellipse cx="518.5" cy="458" rx="10" ry="13" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
      </g>

      {/* 13. FORK */}
      <g {...bindObjectProps('fork')}>
        <rect x="558" y="464" width="7" height="26" rx="3.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <path d="M552 446 V462 C552 466 571 466 571 462 V446 M558 446 V460 M565 446 V460" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 14. KNIFE */}
      <g {...bindObjectProps('knife')}>
        <rect x="602" y="470" width="8" height="20" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        <path d="M602 470 V444 C612 444 614 458 610 470 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
      </g>
    </>
  );
}

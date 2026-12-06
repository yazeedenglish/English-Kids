import type { SceneChildHelpers } from './scenes/SceneStage';

export function renderLivingRoomContent({ bindObjectProps }: SceneChildHelpers) {
  return (
    <>
      <defs>
        <linearGradient id="lrWall" x1="0" y1="0" x2="0" y2="385" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF8E7" />
          <stop offset="100%" stopColor="#FDECC8" />
        </linearGradient>
        <linearGradient id="lrFloor" x1="0" y1="385" x2="0" y2="580" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6B88A" />
          <stop offset="100%" stopColor="#D39D6A" />
        </linearGradient>
        <linearGradient id="lrSky" x1="0" y1="65" x2="0" y2="225" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <radialGradient id="lrLampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Wall & Floor */}
      <rect x="0" y="0" width="1000" height="385" fill="url(#lrWall)" />
      <g opacity="0.22" fill="#F5D7A1">
        {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
          <rect key={x} x={x} y="0" width="50" height="385" />
        ))}
      </g>
      <rect x="0" y="368" width="1000" height="18" fill="#FFFDF7" stroke="#E5C89F" strokeWidth="2" />
      <rect x="0" y="385" width="1000" height="195" fill="url(#lrFloor)" />
      <g stroke="#C28B59" strokeWidth="2" opacity="0.45">
        <line x1="0" y1="425" x2="1000" y2="425" />
        <line x1="0" y1="470" x2="1000" y2="470" />
        <line x1="0" y1="520" x2="1000" y2="520" />
      </g>

      {/* 1. RUG */}
      <g {...bindObjectProps('rug')}>
        <ellipse cx="445" cy="512" rx="210" ry="52" fill="#0EA5E9" stroke="#0369A1" strokeWidth="4" />
        <ellipse cx="445" cy="512" rx="184" ry="42" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="3" strokeDasharray="10 8" />
        <ellipse cx="445" cy="512" rx="146" ry="30" fill="#FEF08A" opacity="0.9" />
        <ellipse cx="445" cy="512" rx="110" ry="20" fill="#FB923C" opacity="0.85" />
      </g>

      {/* 2. WINDOW */}
      <g {...bindObjectProps('window')}>
        <rect x="235" y="70" width="155" height="150" rx="12" fill="url(#lrSky)" stroke="#FFFFFF" strokeWidth="10" />
        <circle cx="272" cy="105" r="16" fill="#FDE047" />
        <g fill="#FFFFFF" opacity="0.95">
          <ellipse cx="336" cy="116" rx="22" ry="10" />
          <circle cx="328" cy="110" r="9" />
          <circle cx="342" cy="111" r="8" />
        </g>
        <path d="M240 215 Q290 175 345 198 Q372 208 385 215 Z" fill="#4ADE80" />
        <line x1="312" y1="70" x2="312" y2="220" stroke="#FFFFFF" strokeWidth="7" />
        <line x1="235" y1="145" x2="390" y2="145" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M225 65 H260 C252 125 248 180 232 230 H220 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
        <path d="M400 65 H365 C373 125 377 180 393 230 H405 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
        <rect x="215" y="58" width="195" height="9" rx="4.5" fill="#B45309" />
        <rect x="225" y="218" width="175" height="12" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      </g>

      {/* 3. CLOCK */}
      <g {...bindObjectProps('clock')}>
        <circle cx="510" cy="108" r="38" fill="#F59E0B" stroke="#B45309" strokeWidth="4" />
        <circle cx="510" cy="108" r="31" fill="#FFFFFF" />
        <line x1="510" y1="108" x2="510" y2="90" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <line x1="510" y1="108" x2="525" y2="112" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="510" cy="108" r="4" fill="#1E293B" />
      </g>

      {/* 4. PICTURE */}
      <g {...bindObjectProps('picture')}>
        <path d="M618 86 L645 66 L672 86" stroke="#92400E" strokeWidth="2.5" fill="none" />
        <rect x="595" y="86" width="100" height="82" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="604" y="95" width="82" height="64" rx="4" fill="#E0F2FE" />
        <circle cx="668" cy="112" r="9" fill="#FBBF24" />
        <path d="M604 159 L630 124 L652 159 Z" fill="#10B981" />
        <path d="M636 159 L662 118 L686 159 Z" fill="#059669" />
      </g>

      {/* 5. BOOKSHELF */}
      <g {...bindObjectProps('bookshelf')}>
        <rect x="34" y="132" width="128" height="264" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3.5" />
        <rect x="44" y="146" width="108" height="66" rx="4" fill="#FEF3C7" />
        <rect x="44" y="224" width="108" height="66" rx="4" fill="#FEF3C7" />
        <rect x="44" y="302" width="108" height="72" rx="4" fill="#FEF3C7" />
        <rect x="50" y="164" width="16" height="48" rx="3" fill="#EF4444" />
        <rect x="68" y="172" width="14" height="40" rx="3" fill="#3B82F6" />
        <rect x="84" y="160" width="18" height="52" rx="3" fill="#10B981" />
        <rect x="104" y="170" width="15" height="42" rx="3" fill="#F59E0B" />
        <rect x="122" y="166" width="16" height="46" rx="3" fill="#A855F7" transform="rotate(-6 130 189)" />
        <rect x="52" y="242" width="18" height="48" rx="3" fill="#EC4899" />
        <rect x="72" y="250" width="16" height="40" rx="3" fill="#0EA5E9" />
        <rect x="90" y="244" width="16" height="46" rx="3" fill="#F97316" />
        <circle cx="130" cy="264" r="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        <rect x="52" y="324" width="42" height="44" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        <rect x="102" y="324" width="42" height="44" rx="6" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
      </g>

      {/* 6. LAMP */}
      <g {...bindObjectProps('lamp')}>
        <circle cx="204" cy="235" r="56" fill="url(#lrLampGlow)" />
        <ellipse cx="204" cy="406" rx="24" ry="8" fill="#B45309" />
        <rect x="199" y="252" width="10" height="154" rx="5" fill="#D97706" />
        <path d="M180 206 H228 L238 254 H170 Z" fill="#FDE047" stroke="#EAB308" strokeWidth="3" strokeLinejoin="round" />
      </g>

      {/* 7. SOFA */}
      <g {...bindObjectProps('sofa')}>
        <rect x="268" y="400" width="12" height="18" rx="4" fill="#78350F" />
        <rect x="492" y="400" width="12" height="18" rx="4" fill="#78350F" />
        <rect x="262" y="268" width="248" height="96" rx="28" fill="#14B8A6" stroke="#0F766E" strokeWidth="3.5" />
        <rect x="262" y="344" width="248" height="58" rx="18" fill="#2DD4BF" stroke="#0F766E" strokeWidth="3.5" />
        <rect x="242" y="314" width="34" height="90" rx="16" fill="#0D9488" stroke="#0F766E" strokeWidth="3.5" />
        <rect x="496" y="314" width="34" height="90" rx="16" fill="#0D9488" stroke="#0F766E" strokeWidth="3.5" />
      </g>

      {/* 8. CUSHION */}
      <g {...bindObjectProps('cushion')}>
        <rect x="284" y="296" width="58" height="54" rx="16" fill="#FBBF24" stroke="#D97706" strokeWidth="3" transform="rotate(-8 313 323)" />
        <path d="M313 309 L316 317 L325 318 L318 324 L320 332 L313 328 L306 332 L308 324 L301 318 L310 317 Z" fill="#FEF08A" transform="rotate(-8 313 323)" />
      </g>

      {/* 9. TELEVISION */}
      <g {...bindObjectProps('tv')}>
        <rect x="615" y="344" width="156" height="64" rx="10" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <rect x="626" y="356" width="62" height="40" rx="5" fill="#D97706" />
        <rect x="698" y="356" width="62" height="40" rx="5" fill="#D97706" />
        <rect x="683" y="328" width="20" height="16" fill="#334155" />
        <rect x="624" y="236" width="138" height="94" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="3.5" />
        <rect x="633" y="245" width="120" height="74" rx="6" fill="#38BDF8" />
        <path d="M652 308 A41 41 0 0 1 734 308" stroke="#FB7185" strokeWidth="7" strokeLinecap="round" />
        <path d="M662 308 A31 31 0 0 1 724 308" stroke="#FDE047" strokeWidth="7" strokeLinecap="round" />
        <path d="M672 308 A21 21 0 0 1 714 308" stroke="#4ADE80" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* 10. PLANT */}
      <g {...bindObjectProps('plant')}>
        <path d="M810 356 C786 334 780 304 804 294 C812 316 814 338 810 356 Z" fill="#10B981" stroke="#047857" strokeWidth="2.5" />
        <path d="M812 356 C838 332 846 302 820 292 C812 316 810 338 812 356 Z" fill="#34D399" stroke="#047857" strokeWidth="2.5" />
        <path d="M808 358 C780 350 768 330 784 316 C798 328 804 344 808 358 Z" fill="#059669" stroke="#065F46" strokeWidth="2.5" />
        <path d="M814 358 C842 350 854 330 838 316 C824 328 818 344 814 358 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
        <path d="M786 356 H836 L828 412 H794 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
        <rect x="781" y="348" width="60" height="14" rx="5" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
      </g>

      {/* 11. DOOR */}
      <g {...bindObjectProps('door')}>
        <rect x="858" y="136" width="110" height="258" rx="8" fill="#FFFDF7" stroke="#D97706" strokeWidth="3" />
        <rect x="866" y="144" width="94" height="248" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="3" />
        <rect x="880" y="162" width="66" height="84" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
        <rect x="880" y="264" width="66" height="106" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
        <circle cx="878" cy="272" r="7" fill="#FEF08A" stroke="#92400E" strokeWidth="2" />
      </g>

      {/* 12. TABLE */}
      <g {...bindObjectProps('table')}>
        <rect x="334" y="452" width="12" height="44" rx="4" fill="#92400E" />
        <rect x="466" y="452" width="12" height="44" rx="4" fill="#92400E" />
        <rect x="342" y="472" width="128" height="10" rx="4" fill="#B45309" />
        <rect x="316" y="432" width="180" height="24" rx="12" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
        <rect x="386" y="416" width="20" height="16" rx="4" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2.5" />
        <rect x="424" y="424" width="38" height="8" rx="3" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
      </g>
    </>
  );
}

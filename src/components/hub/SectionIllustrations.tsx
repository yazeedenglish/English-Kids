import type { SectionIllustrationId } from '../../types';

interface Props {
  type: SectionIllustrationId;
  className?: string;
}

export function SectionIllustration({ type, className = 'w-full h-44' }: Props) {
  switch (type) {
    case 'vocabulary':
      return <VocabularySVG className={className} />;
    case 'short-stories':
      return <ShortStoriesSVG className={className} />;
    case 'writing-coloring':
      return <WritingColoringSVG className={className} />;
    case 'games-quizzes':
      return <GamesQuizzesSVG className={className} />;
  }
}

function VocabularySVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" className={className} aria-hidden="true">
      {/* Soft sky halo */}
      <ellipse cx="160" cy="104" rx="126" ry="74" fill="#E0F2FE" />
      <circle cx="52" cy="54" r="18" fill="#FEF08A" />
      <circle cx="272" cy="46" r="10" fill="#BAE6FD" />
      <circle cx="288" cy="70" r="6" fill="#FDE68A" />

      {/* Cute little house popping from left */}
      <g className="animate-float-slow" style={{ animationDelay: '0.2s' }}>
        <rect x="44" y="84" width="46" height="36" rx="6" fill="#FFF7ED" stroke="#FB923C" strokeWidth="3" />
        <path d="M38 86 L67 60 L96 86 Z" fill="#F97316" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
        <rect x="61" y="99" width="12" height="21" rx="3" fill="#FDBA74" />
        <circle cx="67" cy="77" r="5" fill="#FEF08A" />
      </g>

      {/* Smiling Sun / Speech bubble on right */}
      <g className="animate-float-slow" style={{ animationDelay: '0.9s' }}>
        <rect x="218" y="54" width="66" height="44" rx="14" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" />
        <path d="M234 98 L226 112 L246 98 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" strokeLinejoin="round" />
        <path d="M233 96 L247 96" stroke="#FFFFFF" strokeWidth="5" />
        <text x="251" y="82" textAnchor="middle" fill="#0284C7" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="18">
          Hi!
        </text>
      </g>

      {/* Open Magic Picture Book in center */}
      <g>
        {/* Book shadow */}
        <ellipse cx="160" cy="166" rx="88" ry="12" fill="#7DD3FC" opacity="0.35" />
        {/* Book cover */}
        <path d="M84 156 Q122 144 160 156 Q198 144 236 156 L242 162 Q198 150 160 162 Q122 150 78 162 Z" fill="#0284C7" />
        {/* Left Page */}
        <path d="M88 152 L96 92 Q128 84 160 98 L160 154 Q126 142 88 152 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Right Page */}
        <path d="M232 152 L224 92 Q192 84 160 98 L160 154 Q194 142 232 152 Z" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Left page mini sofa icon */}
        <rect x="108" y="118" width="34" height="16" rx="5" fill="#F472B6" />
        <rect x="104" y="124" width="8" height="12" rx="3" fill="#EC4899" />
        <rect x="138" y="124" width="8" height="12" rx="3" fill="#EC4899" />
        {/* Right page lines & star */}
        <rect x="174" y="108" width="38" height="6" rx="3" fill="#BAE6FD" />
        <rect x="174" y="120" width="28" height="6" rx="3" fill="#CBD5E1" />
        <rect x="174" y="132" width="34" height="6" rx="3" fill="#FDE68A" />
      </g>

      {/* Floating ABC Cubes */}
      <g className="animate-float-slow">
        <rect x="116" y="34" width="32" height="32" rx="8" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" transform="rotate(-10 132 50)" />
        <text x="132" y="57" textAnchor="middle" fill="#FFFFFF" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="20" transform="rotate(-10 132 50)">
          A
        </text>
      </g>
      <g className="animate-float-slow" style={{ animationDelay: '0.6s' }}>
        <rect x="166" y="26" width="32" height="32" rx="8" fill="#34D399" stroke="#059669" strokeWidth="2.5" transform="rotate(8 182 42)" />
        <text x="182" y="49" textAnchor="middle" fill="#FFFFFF" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="20" transform="rotate(8 182 42)">
          B
        </text>
      </g>

      {/* Sparkles */}
      <path d="M160 66 L163 73 L170 76 L163 79 L160 86 L157 79 L150 76 L157 73 Z" fill="#F59E0B" />
      <circle cx="96" cy="52" r="4" fill="#38BDF8" />
    </svg>
  );
}

function ShortStoriesSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" className={className} aria-hidden="true">
      {/* Night-sky storybook circle */}
      <ellipse cx="160" cy="100" rx="122" ry="74" fill="#FEF3C7" />
      <circle cx="160" cy="88" r="58" fill="#312E81" />

      {/* Crescent Moon */}
      <path d="M126 52 A16 16 0 1 0 144 74 A12 12 0 1 1 126 52 Z" fill="#FDE047" />

      {/* Twinkling stars */}
      <path d="M188 46 L190 51 L195 53 L190 55 L188 60 L186 55 L181 53 L186 51 Z" fill="#FDE047" className="animate-sparkle" />
      <circle cx="174" cy="64" r="2.5" fill="#FEF08A" />
      <circle cx="132" cy="84" r="2.5" fill="#C7D2FE" />
      <circle cx="204" cy="76" r="3" fill="#FDE68A" />

      {/* Fairy-tale Castle */}
      <g>
        <rect x="132" y="88" width="56" height="42" rx="4" fill="#F8FAFC" />
        <rect x="122" y="78" width="18" height="52" rx="3" fill="#E0E7FF" />
        <rect x="180" y="78" width="18" height="52" rx="3" fill="#E0E7FF" />
        <path d="M119 80 L131 58 L143 80 Z" fill="#F43F5E" />
        <path d="M177 80 L189 58 L201 80 Z" fill="#F43F5E" />
        <path d="M148 88 L160 66 L172 88 Z" fill="#F59E0B" />
        <path d="M152 130 L152 110 A8 8 0 0 1 168 110 L168 130 Z" fill="#6366F1" />
        <circle cx="131" cy="96" r="3.5" fill="#FBBF24" />
        <circle cx="189" cy="96" r="3.5" fill="#FBBF24" />
      </g>

      {/* Soft storybook clouds */}
      <g className="animate-float-cloud">
        <ellipse cx="82" cy="118" rx="28" ry="13" fill="#FFFFFF" />
        <circle cx="72" cy="111" r="12" fill="#FFFFFF" />
        <circle cx="90" cy="112" r="10" fill="#FFFFFF" />
      </g>
      <g className="animate-float-cloud" style={{ animationDelay: '1.2s' }}>
        <ellipse cx="238" cy="112" rx="28" ry="13" fill="#FFFFFF" />
        <circle cx="228" cy="106" r="11" fill="#FFFFFF" />
        <circle cx="246" cy="107" r="10" fill="#FFFFFF" />
      </g>

      {/* Open book base */}
      <path d="M84 154 Q122 136 160 150 Q198 136 236 154 L236 164 Q198 148 160 162 Q122 148 84 164 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M90 150 Q124 134 160 148 Q196 134 230 150 L230 156 Q196 142 160 154 Q124 142 90 156 Z" fill="#FFFBEB" />
    </svg>
  );
}

function WritingColoringSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" className={className} aria-hidden="true">
      <ellipse cx="160" cy="102" rx="124" ry="74" fill="#FFE4E6" />

      {/* Drawing Canvas Sheet */}
      <g transform="rotate(-3 160 102)">
        <rect x="86" y="42" width="144" height="114" rx="16" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="3" />
        {/* Rainbow Doodle */}
        <path d="M112 108 A38 38 0 0 1 188 108" stroke="#FB7185" strokeWidth="8" strokeLinecap="round" />
        <path d="M122 108 A28 28 0 0 1 178 108" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />
        <path d="M132 108 A18 18 0 0 1 168 108" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
        {/* Dotted ABC trace */}
        <text x="158" y="142" textAnchor="middle" fill="#94A3B8" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22" letterSpacing="4">
          A B C
        </text>
      </g>

      {/* Friendly Crayon on Left */}
      <g className="animate-float-slow" transform="rotate(-18 68 110)">
        <rect x="52" y="70" width="26" height="82" rx="6" fill="#F43F5E" stroke="#BE123C" strokeWidth="2.5" />
        <path d="M52 70 L65 44 L78 70 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="52" y="88" width="26" height="10" fill="#FFE4E6" />
        <rect x="52" y="128" width="26" height="10" fill="#FFE4E6" />
        {/* Cute eyes */}
        <circle cx="60" cy="110" r="2.5" fill="#1E293B" />
        <circle cx="70" cy="110" r="2.5" fill="#1E293B" />
        <path d="M61 116 Q65 120 69 116" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Paint Palette on Right */}
      <g className="animate-float-slow" style={{ animationDelay: '0.7s' }}>
        <path
          d="M214 114 C214 90 242 78 264 88 C282 96 286 122 272 138 C260 152 240 152 228 142 C222 136 232 128 224 124 C216 120 214 120 214 114 Z"
          fill="#FDE68A"
          stroke="#D97706"
          strokeWidth="2.5"
        />
        <circle cx="234" cy="104" r="6" fill="#EF4444" />
        <circle cx="252" cy="98" r="6" fill="#3B82F6" />
        <circle cx="268" cy="110" r="6" fill="#10B981" />
        <circle cx="262" cy="128" r="6" fill="#A855F7" />
        <circle cx="244" cy="134" r="5" fill="#FFFDF5" stroke="#D97706" strokeWidth="2" />
      </g>
    </svg>
  );
}

function GamesQuizzesSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" className={className} aria-hidden="true">
      <ellipse cx="160" cy="102" rx="124" ry="74" fill="#D1FAE5" />

      {/* Golden Trophy in Center */}
      <g>
        <ellipse cx="160" cy="162" rx="52" ry="10" fill="#6EE7B7" opacity="0.55" />
        {/* Handles */}
        <path d="M126 72 C102 72 102 106 128 106" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
        <path d="M194 72 C218 72 218 106 192 106" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
        {/* Cup */}
        <path d="M124 62 L196 62 L188 108 C186 122 174 130 160 130 C146 130 134 122 132 108 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
        {/* Stem & Base */}
        <rect x="152" y="130" width="16" height="18" fill="#F59E0B" />
        <rect x="132" y="146" width="56" height="14" rx="5" fill="#D97706" />
        {/* Star on Cup */}
        <path d="M160 78 L164 87 L174 88 L167 95 L169 105 L160 100 L151 105 L153 95 L146 88 L156 87 Z" fill="#FEF08A" />
      </g>

      {/* Puzzle Piece Left */}
      <g className="animate-float-slow" style={{ animationDelay: '0.3s' }}>
        <path
          d="M54 88 H74 C74 80 86 80 86 88 H96 V108 C104 108 104 120 96 120 V132 H54 V88 Z"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <text x="74" y="116" textAnchor="middle" fill="#FFFFFF" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="18">
          ?
        </text>
      </g>

      {/* Checkmark Badge Right */}
      <g className="animate-float-slow" style={{ animationDelay: '0.8s' }}>
        <circle cx="246" cy="96" r="24" fill="#10B981" stroke="#047857" strokeWidth="3" />
        <path d="M235 96 L243 104 L258 88" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating Stars */}
      <path d="M110 42 L113 49 L120 52 L113 55 L110 62 L107 55 L100 52 L107 49 Z" fill="#F59E0B" className="animate-sparkle" />
      <path d="M216 40 L218 46 L224 48 L218 50 L216 56 L214 50 L208 48 L214 46 Z" fill="#F43F5E" className="animate-sparkle" />
    </svg>
  );
}

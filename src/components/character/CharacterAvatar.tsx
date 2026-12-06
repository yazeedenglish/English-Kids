import type { OutfitConfig } from '../../types';

interface CharacterAvatarProps {
  outfit: OutfitConfig;
  facing?: 'left' | 'right';
  mood?: 'idle' | 'happy';
  className?: string;
}

/**
 * Reusable, crisp, multi-layer SVG avatar for Adam & Sara.
 * Used both in the Outfit Studio and standing/moving inside the 2D Living Room.
 */
export function CharacterAvatar({
  outfit,
  facing = 'right',
  mood = 'idle',
  className = 'w-40 h-52',
}: CharacterAvatarProps) {
  const isSara = outfit.character === 'sara';
  const skin = '#FCD9B6';
  const skinShadow = '#F5C191';
  const hair = isSara ? '#4A2C2A' : '#3B2314';

  return (
    <svg
      viewBox="0 0 180 230"
      fill="none"
      className={className}
      style={{
        transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        transition: 'transform 0.25s ease',
      }}
      aria-label={isSara ? 'Sara character' : 'Adam character'}
    >
      {/* Soft Ground Shadow */}
      <ellipse cx="90" cy="216" rx="42" ry="8" fill="#0F172A" opacity="0.14" />

      {/* Back Hair for Sara */}
      {isSara && (
        <g>
          <path
            d="M44 74 C36 96 36 126 48 136 C58 142 122 142 132 136 C144 126 144 96 136 74 Z"
            fill={hair}
          />
          {/* Cute Pigtails */}
          <circle cx="42" cy="96" r="15" fill={hair} />
          <circle cx="138" cy="96" r="15" fill={hair} />
          <circle cx="47" cy="90" r="4.5" fill="#F472B6" />
          <circle cx="133" cy="90" r="4.5" fill="#F472B6" />
        </g>
      )}

      {/* Legs & Shoes */}
      <g>
        {/* Bare legs visible for shorts / skirt */}
        <rect x="68" y="162" width="14" height="44" rx="7" fill={skin} />
        <rect x="98" y="162" width="14" height="44" rx="7" fill={skin} />

        {/* Bottoms */}
        {outfit.bottomStyle === 'jeans' && (
          <g>
            <rect x="64" y="152" width="52" height="18" rx="6" fill={outfit.bottomColor} />
            <rect x="65" y="162" width="20" height="44" rx="8" fill={outfit.bottomColor} />
            <rect x="95" y="162" width="20" height="44" rx="8" fill={outfit.bottomColor} />
            {/* Pocket stitch */}
            <path d="M70 162 Q75 168 80 162" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
            <path d="M100 162 Q105 168 110 162" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
          </g>
        )}

        {outfit.bottomStyle === 'shorts' && (
          <g>
            <rect x="64" y="152" width="52" height="16" rx="6" fill={outfit.bottomColor} />
            <rect x="64" y="160" width="22" height="22" rx="7" fill={outfit.bottomColor} />
            <rect x="94" y="160" width="22" height="22" rx="7" fill={outfit.bottomColor} />
          </g>
        )}

        {outfit.bottomStyle === 'skirt' && (
          <g>
            <path
              d="M65 152 H115 L126 184 Q90 192 54 184 Z"
              fill={outfit.bottomColor}
            />
            <path
              d="M60 179 Q90 186 120 179"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Sneakers */}
        <rect x="61" y="198" width="26" height="14" rx="7" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
        <rect x="63" y="206" width="22" height="5" rx="2.5" fill={outfit.topColor} />
        <rect x="93" y="198" width="26" height="14" rx="7" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
        <rect x="95" y="206" width="22" height="5" rx="2.5" fill={outfit.topColor} />
      </g>

      {/* Arms */}
      <g>
        {/* Left Arm */}
        <path
          d={mood === 'happy' ? 'M60 118 Q36 106 34 86' : 'M60 118 Q44 134 48 152'}
          stroke={skin}
          strokeWidth="13"
          strokeLinecap="round"
        />
        {/* Right Arm */}
        <path
          d={mood === 'happy' ? 'M120 118 Q144 106 146 86' : 'M120 118 Q136 134 132 152'}
          stroke={skin}
          strokeWidth="13"
          strokeLinecap="round"
        />
      </g>

      {/* Torso / Top */}
      <g>
        {/* Sleeves */}
        <ellipse
          cx="56"
          cy="121"
          rx="13"
          ry="11"
          fill={outfit.topColor}
          transform="rotate(-20 56 121)"
        />
        <ellipse
          cx="124"
          cy="121"
          rx="13"
          ry="11"
          fill={outfit.topColor}
          transform="rotate(20 124 121)"
        />

        {/* Shirt body */}
        <rect x="60" y="106" width="60" height="52" rx="16" fill={outfit.topColor} />

        {/* Collar */}
        <path d="M77 106 Q90 116 103 106" fill={skin} />

        {/* Style details */}
        {outfit.topStyle === 'striped' && (
          <g>
            <rect x="61" y="120" width="58" height="7" fill="#FFFFFF" opacity="0.7" />
            <rect x="61" y="135" width="58" height="7" fill="#FFFFFF" opacity="0.7" />
          </g>
        )}

        {outfit.topStyle === 'hoodie' && (
          <g>
            {/* Hood neckline & drawstrings */}
            <path d="M72 106 Q90 120 108 106" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
            <line x1="83" y1="114" x2="83" y2="128" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="97" y1="114" x2="97" y2="128" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            {/* Front pocket */}
            <path d="M73 140 H107 L104 153 H76 Z" fill="#0F172A" opacity="0.14" />
          </g>
        )}

        {outfit.topStyle === 'star-polo' && (
          <path
            d="M90 120 L93.5 127.5 L102 128.5 L95.5 134 L97.5 142 L90 138 L82.5 142 L84.5 134 L78 128.5 L86.5 127.5 Z"
            fill="#FEF08A"
          />
        )}

        {outfit.topStyle === 'tshirt' && (
          <circle cx="90" cy="132" r="9" fill="#FFFFFF" opacity="0.28" />
        )}
      </g>

      {/* Neck */}
      <rect x="82" y="96" width="16" height="14" rx="6" fill={skinShadow} />

      {/* Head */}
      <g>
        {/* Ears */}
        <circle cx="51" cy="76" r="9" fill={skin} />
        <circle cx="129" cy="76" r="9" fill={skin} />

        {/* Face */}
        <circle cx="90" cy="72" r="39" fill={skin} />

        {/* Rosy Cheeks */}
        <ellipse cx="67" cy="83" rx="6.5" ry="4" fill="#FDA4AF" opacity="0.55" />
        <ellipse cx="113" cy="83" rx="6.5" ry="4" fill="#FDA4AF" opacity="0.55" />

        {/* Eyes */}
        <circle cx="75" cy="72" r="5" fill="#1E293B" />
        <circle cx="105" cy="72" r="5" fill="#1E293B" />
        <circle cx="77" cy="70" r="1.8" fill="#FFFFFF" />
        <circle cx="107" cy="70" r="1.8" fill="#FFFFFF" />

        {/* Eyelashes for Sara */}
        {isSara && (
          <g stroke="#1E293B" strokeWidth="2" strokeLinecap="round">
            <line x1="69" y1="68" x2="66" y2="65" />
            <line x1="111" y1="68" x2="114" y2="65" />
          </g>
        )}

        {/* Smile */}
        {mood === 'happy' ? (
          <path d="M77 86 Q90 100 103 86 Z" fill="#F43F5E" />
        ) : (
          <path d="M79 87 Q90 96 101 87" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
        )}

        {/* Hair Front */}
        {isSara ? (
          <path
            d="M50 68 C52 38 72 28 90 28 C108 28 128 38 130 68 C122 54 108 48 90 50 C72 48 58 54 50 68 Z"
            fill={hair}
          />
        ) : (
          <path
            d="M50 68 C50 40 68 27 90 27 C112 27 130 40 130 68 C124 54 114 48 102 47 C96 42 84 40 76 47 C64 48 56 54 50 68 Z"
            fill={hair}
          />
        )}
      </g>

      {/* Accessories */}
      {outfit.accessory === 'cap' && (
        <g>
          <path d="M51 54 C53 28 127 28 129 54 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
          <path d="M84 52 H140 C142 58 134 61 124 60 H84 Z" fill="#DC2626" />
          <circle cx="90" cy="34" r="4" fill="#FEF08A" />
        </g>
      )}

      {outfit.accessory === 'crown' && (
        <g>
          <path
            d="M64 42 L68 18 L82 31 L90 14 L98 31 L112 18 L116 42 Z"
            fill="#FBBF24"
            stroke="#D97706"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="33" r="3.5" fill="#F43F5E" />
          <circle cx="76" cy="35" r="2.5" fill="#38BDF8" />
          <circle cx="104" cy="35" r="2.5" fill="#34D399" />
        </g>
      )}

      {outfit.accessory === 'bow' && (
        <g>
          <path d="M88 34 L68 22 L70 42 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
          <path d="M92 34 L112 22 L110 42 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="90" cy="34" r="6" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
        </g>
      )}

      {outfit.accessory === 'glasses' && (
        <g>
          <rect x="61" y="62" width="24" height="17" rx="6" fill="#0EA5E9" fillOpacity="0.28" stroke="#1E293B" strokeWidth="3" />
          <rect x="95" y="62" width="24" height="17" rx="6" fill="#0EA5E9" fillOpacity="0.28" stroke="#1E293B" strokeWidth="3" />
          <line x1="85" y1="70" x2="95" y2="70" stroke="#1E293B" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

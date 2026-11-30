import { useId } from "react";

/**
 * Custom VELOOP treasure chest overflowing with V coins & amethyst gems.
 */
export function RewardChestArt({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 180 140"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`chest-glow-${uid}`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="rgba(240, 217, 154, 0.48)" />
          <stop offset="65%" stopColor="rgba(183, 142, 255, 0.14)" />
          <stop offset="100%" stopColor="rgba(22, 24, 39, 0)" />
        </radialGradient>
        <linearGradient id={`gold-metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0BD" />
          <stop offset="50%" stopColor="#D6AD55" />
          <stop offset="100%" stopColor="#85571A" />
        </linearGradient>
        <linearGradient id={`wood-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5C3A21" />
          <stop offset="100%" stopColor="#2B1A12" />
        </linearGradient>
        <linearGradient id={`gem-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E1C6FF" />
          <stop offset="50%" stopColor="#9A6CE8" />
          <stop offset="100%" stopColor="#482787" />
        </linearGradient>
      </defs>

      {/* Ambient Aura */}
      <ellipse cx="92" cy="78" rx="76" ry="52" fill={`url(#chest-glow-${uid})`} />

      {/* Chest Open Lid */}
      <path
        d="M36 56 C38 26, 134 20, 140 52 L134 64 L40 66 Z"
        fill={`url(#wood-${uid})`}
        stroke={`url(#gold-metal-${uid})`}
        strokeWidth="3.5"
      />
      <path
        d="M52 34 L54 63 M120 30 L122 61"
        stroke={`url(#gold-metal-${uid})`}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Glowing Treasure Interior */}
      <ellipse cx="89" cy="64" rx="44" ry="12" fill="#2A1D12" />

      {/* Overflowing Gold V-Coins */}
      <g>
        <circle cx="64" cy="56" r="11" fill={`url(#gold-metal-${uid})`} stroke="#FFF2C7" strokeWidth="1.2" />
        <text x="64" y="60" textAnchor="middle" fill="#3B2409" fontSize="10" fontWeight="900">V</text>

        <circle cx="88" cy="50" r="12" fill={`url(#gold-metal-${uid})`} stroke="#FFF2C7" strokeWidth="1.2" />
        <text x="88" y="54" textAnchor="middle" fill="#3B2409" fontSize="11" fontWeight="900">V</text>

        <circle cx="112" cy="57" r="11" fill={`url(#gold-metal-${uid})`} stroke="#FFF2C7" strokeWidth="1.2" />
        <text x="112" y="61" textAnchor="middle" fill="#3B2409" fontSize="10" fontWeight="900">V</text>
      </g>

      {/* Chest Lower Body */}
      <path
        d="M34 64 L142 62 L135 112 C134 117, 129 120, 124 120 L52 120 C47 120, 42 117, 41 112 Z"
        fill={`url(#wood-${uid})`}
        stroke={`url(#gold-metal-${uid})`}
        strokeWidth="3.5"
      />
      {/* Horizontal Gold Trim & Lock Plate */}
      <rect x="36" y="62" width="104" height="9" rx="3" fill={`url(#gold-metal-${uid})`} />
      <rect x="78" y="60" width="20" height="22" rx="5" fill={`url(#gold-metal-${uid})`} stroke="#FFF3CC" strokeWidth="1" />
      <circle cx="88" cy="70" r="3" fill="#2B1A12" />

      {/* Vertical Gold Straps */}
      <rect x="52" y="71" width="7" height="47" rx="2" fill={`url(#gold-metal-${uid})`} opacity="0.88" />
      <rect x="117" y="71" width="7" height="47" rx="2" fill={`url(#gold-metal-${uid})`} opacity="0.88" />

      {/* Foreground Amethyst Gems */}
      <g transform="translate(122, 92) rotate(12)">
        <polygon points="14,0 26,9 21,25 7,25 2,9" fill={`url(#gem-${uid})`} stroke="#EAD8FF" strokeWidth="1.2" />
        <polygon points="14,0 19,11 14,25 9,11" fill="rgba(255,255,255,0.22)" />
      </g>
      <g transform="translate(142, 102) rotate(-14) scale(0.75)">
        <polygon points="14,0 26,9 21,25 7,25 2,9" fill={`url(#gem-${uid})`} stroke="#EAD8FF" strokeWidth="1.2" />
      </g>

      {/* Foreground Coins */}
      <circle cx="34" cy="110" r="10" fill={`url(#gold-metal-${uid})`} stroke="#FFF2C7" strokeWidth="1.2" />
      <text x="34" y="114" textAnchor="middle" fill="#3B2409" fontSize="9.5" fontWeight="900">V</text>

      <circle cx="52" cy="118" r="8.5" fill={`url(#gold-metal-${uid})`} stroke="#FFF2C7" strokeWidth="1" />
      <text x="52" y="121.5" textAnchor="middle" fill="#3B2409" fontSize="8" fontWeight="900">V</text>

      {/* Subtle Starlight Sparkles */}
      <path d="M26 42 L28 47 L33 49 L28 51 L26 56 L24 51 L19 49 L24 47 Z" fill="#FFF0BD" opacity="0.85" />
      <path d="M153 46 L154.5 50 L158.5 51.5 L154.5 53 L153 57 L151.5 53 L147.5 51.5 L151.5 50 Z" fill="#D5B8FF" opacity="0.85" />
    </svg>
  );
}

/**
 * Custom sculpted golden trophy with flanking laurel wreaths (Challenge Complete screen).
 */
export function TrophyLaurelArt({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 180 140" className={className} role="img" aria-hidden="true">
      <defs>
        <radialGradient id={`tr-glow-${uid}`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="rgba(246, 212, 125, 0.45)" />
          <stop offset="65%" stopColor="rgba(214, 173, 85, 0.1)" />
          <stop offset="100%" stopColor="rgba(22, 24, 39, 0)" />
        </radialGradient>
        <linearGradient id={`tr-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5CE" />
          <stop offset="45%" stopColor="#E4B859" />
          <stop offset="100%" stopColor="#8E5D1A" />
        </linearGradient>
      </defs>

      <circle cx="90" cy="68" r="64" fill={`url(#tr-glow-${uid})`} />

      {/* Left Laurel Wreath */}
      <g fill={`url(#tr-gold-${uid})`} opacity="0.9">
        <ellipse cx="42" cy="88" rx="9" ry="4.5" transform="rotate(-35 42 88)" />
        <ellipse cx="36" cy="74" rx="9" ry="4.5" transform="rotate(-18 36 74)" />
        <ellipse cx="35" cy="58" rx="9" ry="4.5" transform="rotate(5 35 58)" />
        <ellipse cx="41" cy="43" rx="9" ry="4.5" transform="rotate(28 41 43)" />
        <ellipse cx="52" cy="31" rx="8.5" ry="4" transform="rotate(46 52 31)" />
      </g>

      {/* Right Laurel Wreath */}
      <g fill={`url(#tr-gold-${uid})`} opacity="0.9">
        <ellipse cx="138" cy="88" rx="9" ry="4.5" transform="rotate(35 138 88)" />
        <ellipse cx="144" cy="74" rx="9" ry="4.5" transform="rotate(18 144 74)" />
        <ellipse cx="145" cy="58" rx="9" ry="4.5" transform="rotate(-5 145 58)" />
        <ellipse cx="139" cy="43" rx="9" ry="4.5" transform="rotate(-28 139 43)" />
        <ellipse cx="128" cy="31" rx="8.5" ry="4" transform="rotate(-46 128 31)" />
      </g>

      {/* Trophy Handles */}
      <path
        d="M64 38 C46 38, 46 66, 66 68 M116 38 C134 38, 134 66, 114 68"
        fill="none"
        stroke={`url(#tr-gold-${uid})`}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Trophy Cup */}
      <path
        d="M62 28 L118 28 L114 62 C112 79, 102 89, 90 91 C78 89, 68 79, 66 62 Z"
        fill={`url(#tr-gold-${uid})`}
        stroke="#FFF4CC"
        strokeWidth="1.5"
      />
      {/* Center Star Emblem */}
      <polygon
        points="90,41 94.2,50 104,51.3 96.8,58.2 98.6,68 90,63.2 81.4,68 83.2,58.2 76,51.3 85.8,50"
        fill="#22190B"
        opacity="0.72"
      />
      {/* Stem & Base */}
      <rect x="84" y="89" width="12" height="17" rx="3" fill={`url(#tr-gold-${uid})`} />
      <rect x="68" y="106" width="44" height="8" rx="3" fill={`url(#tr-gold-${uid})`} />
      <rect x="60" y="114" width="60" height="10" rx="4" fill="#2A2C40" stroke={`url(#tr-gold-${uid})`} strokeWidth="2" />
    </svg>
  );
}

/**
 * Minted VELOOP Coin SVG token
 */
export function VeloopCoinIcon({ size = 26 }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <linearGradient id={`vc-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0BE" />
          <stop offset="55%" stopColor="#D6AD55" />
          <stop offset="100%" stopColor="#8A5E1B" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill={`url(#vc-${uid})`} stroke="#FFF4D0" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="12.5" fill="none" stroke="#6E4912" strokeWidth="1" opacity="0.45" />
      <text
        x="18"
        y="23"
        textAnchor="middle"
        fill="#2C1C06"
        fontSize="15"
        fontWeight="900"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        V
      </text>
    </svg>
  );
}

/**
 * Amethyst Gem Cluster SVG token
 */
export function GemClusterIcon({ size = 26 }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <linearGradient id={`gc-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECD8FF" />
          <stop offset="55%" stopColor="#9A6CE8" />
          <stop offset="100%" stopColor="#43237E" />
        </linearGradient>
      </defs>
      <polygon
        points="18,3 31,13 26,32 10,32 5,13"
        fill={`url(#gc-${uid})`}
        stroke="#F2E6FF"
        strokeWidth="1.2"
      />
      <polygon points="18,3 24,14 18,32 12,14" fill="rgba(255,255,255,0.24)" />
    </svg>
  );
}

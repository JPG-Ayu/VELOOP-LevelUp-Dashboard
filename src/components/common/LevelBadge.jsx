import { useId } from "react";
import styles from "./LevelBadge.module.css";

/**
 * Premium beveled 3D obsidian-and-gold hexagonal shield badge.
 * Used across Hero, Roadmap, and Level-Up celebration states.
 */
export function LevelBadge({
  level = 4,
  state = "current", // "completed" | "current" | "next" | "locked" | "celebration"
  size = "lg", // "sm" | "md" | "lg" | "xl"
  showSubLabel = false,
  subLabel = "",
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const formatted = String(level).padStart(2, "0");

  const palette = {
    completed: {
      rimStart: "#9FD8BA",
      rimMid: "#6BA889",
      rimEnd: "#3E7058",
      faceTop: "#1C292A",
      faceBot: "#121A1D",
      labelColor: "#A9DEC2",
      numStart: "#F3FFF8",
      numEnd: "#9CD4B6",
      accent: "#7DB99A",
    },
    current: {
      rimStart: "#FFF0BF",
      rimMid: "#DFB256",
      rimEnd: "#8F621B",
      faceTop: "#26283D",
      faceBot: "#121422",
      labelColor: "#F2D78E",
      numStart: "#FFF8E1",
      numEnd: "#E6BA5E",
      accent: "#F0D99A",
    },
    celebration: {
      rimStart: "#FFF6D1",
      rimMid: "#EAC164",
      rimEnd: "#9B6A1D",
      faceTop: "#2E2B42",
      faceBot: "#141524",
      labelColor: "#FFE69F",
      numStart: "#FFFFFF",
      numEnd: "#F3CD74",
      accent: "#FFE8A8",
    },
    next: {
      rimStart: "#E8CB82",
      rimMid: "#B68C3B",
      rimEnd: "#6E511D",
      faceTop: "#22253A",
      faceBot: "#141625",
      labelColor: "#E0C074",
      numStart: "#F9ECC5",
      numEnd: "#CFA34C",
      accent: "#D6AD55",
    },
    locked: {
      rimStart: "#6F7894",
      rimMid: "#474E66",
      rimEnd: "#2B3042",
      faceTop: "#1B1F30",
      faceBot: "#121421",
      labelColor: "#8C95AE",
      numStart: "#C2C8DA",
      numEnd: "#7C849C",
      accent: "#747D93",
    },
  }[state] || {};

  return (
    <div
      className={`${styles.wrap} ${styles[size] || styles.lg} ${styles[state] || ""} ${className}`}
      aria-label={`Level ${formatted}${subLabel ? ` ${subLabel}` : ""}`}
    >
      <div className={styles.ambientGlow} aria-hidden="true" />
      <svg
        viewBox="0 0 120 132"
        className={styles.svg}
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rim-${uid}`} x1="12%" y1="6%" x2="88%" y2="94%">
            <stop offset="0%" stopColor={palette.rimStart} />
            <stop offset="48%" stopColor={palette.rimMid} />
            <stop offset="100%" stopColor={palette.rimEnd} />
          </linearGradient>
          <linearGradient id={`face-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={palette.faceTop} />
            <stop offset="100%" stopColor={palette.faceBot} />
          </linearGradient>
          <linearGradient id={`num-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={palette.numStart} />
            <stop offset="100%" stopColor={palette.numEnd} />
          </linearGradient>
          <linearGradient id={`sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="42%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id={`drop-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#050711" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Outer metallic beveled shield */}
        <polygon
          points="60,4 112,26 112,86 60,126 8,86 8,26"
          fill={`url(#rim-${uid})`}
          filter={`url(#drop-${uid})`}
        />
        {/* Inner dark obsidian face */}
        <polygon
          points="60,11 105,30 105,83 60,119 15,83 15,30"
          fill={`url(#face-${uid})`}
        />
        {/* Specular glass reflection */}
        <polygon
          points="60,11 105,30 105,60 15,48 15,30"
          fill={`url(#sheen-${uid})`}
        />
        {/* Precision inner hairline border */}
        <polygon
          points="60,16 100,33 100,80 60,113 20,80 20,33"
          fill="none"
          stroke={`url(#rim-${uid})`}
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
        {/* Top crown jewel accent */}
        <polygon
          points="60,19 64,24 60,29 56,24"
          fill={palette.accent}
          opacity="0.95"
        />
        {/* Level label */}
        <text
          x="60"
          y="46"
          textAnchor="middle"
          fill={palette.labelColor}
          fontSize="11"
          fontWeight="800"
          letterSpacing="2.4"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          LEVEL
        </text>
        {/* Crisp high-contrast level numeral */}
        <text
          x="60"
          y="88"
          textAnchor="middle"
          fill={`url(#num-${uid})`}
          fontSize="41"
          fontWeight="800"
          letterSpacing="-1.5"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          {formatted}
        </text>
        {/* Bottom chevron accent */}
        <path
          d="M47 98 L60 105 L73 98"
          fill="none"
          stroke={palette.accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </svg>

      {showSubLabel && subLabel && (
        <span className={styles.subLabel}>{subLabel}</span>
      )}
    </div>
  );
}

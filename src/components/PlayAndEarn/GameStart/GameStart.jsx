import { Play, Sparkles, Trophy, Zap } from "lucide-react";
import styles from "../Game.module.css";

/**
 * XP Catcher introduction & start overlay.
 */
export function GameStart({ bestScore = 0, onStart }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.startHalo} aria-hidden="true" />

      <div className={styles.previewTokens} aria-hidden="true">
        <span className={`${styles.previewOrb} ${styles.orbXp}`}>XP</span>
        <span className={`${styles.previewOrb} ${styles.orbVe}`}>V</span>
        <span className={`${styles.previewOrb} ${styles.orbGem}`}>◆</span>
      </div>

      <span className={styles.overlayKicker}>
        <Sparkles size={12} /> SKILL CHALLENGE · 18 SECONDS
      </span>
      <h3>Catch XP Orbs &amp; Coins</h3>
      <p className={styles.overlayDesc}>
        Move your golden basket to collect falling rewards. Chain 4 catches to trigger a{" "}
        <strong>2X Multiplier</strong>.
      </p>

      <div className={styles.legendRow}>
        <span>
          <i className={styles.dotVe} /> VE Coin <b>+5</b>
        </span>
        <span>
          <i className={styles.dotXp} /> XP Orb <b>+10</b>
        </span>
        <span>
          <i className={styles.dotGem} /> Gem <b>+15</b>
        </span>
      </div>

      {bestScore > 0 && (
        <div className={styles.bestPill}>
          <Trophy size={13} /> Session Best: <strong className="tabularNums">{bestScore}</strong>
        </div>
      )}

      <button type="button" className={styles.primaryBtn} onClick={onStart}>
        <Play size={17} /> Start Challenge
      </button>

      <span className={styles.controlHint}>
        <Zap size={12} /> Pointer, touch drag, or ← → / A D keys
      </span>
    </div>
  );
}

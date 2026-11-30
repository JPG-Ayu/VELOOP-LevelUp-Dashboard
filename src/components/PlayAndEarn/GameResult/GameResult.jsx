import { Coins, RotateCcw, Sparkles, Zap } from "lucide-react";
import { TrophyLaurelArt } from "../../common/RewardArtwork";
import styles from "../Game.module.css";

/**
 * Challenge Complete result screen matching Page 33 Screen 3.
 */
export function GameResult({
  score,
  caught,
  isNewBest,
  demoXp,
  demoVes,
  currentLevel = 4,
  nextLevel = 5,
  currentXp = 6420,
  targetXp = 8000,
  onPlayAgain,
  onBackToDashboard,
}) {
  const progress = Math.min(100, Math.round((currentXp / targetXp) * 100));
  const headline =
    score >= 100 ? "Outstanding!" : score >= 45 ? "Great Effort!" : score > 0 ? "Nice Run!" : "Try Again!";

  return (
    <div className={styles.resultOverlay} role="status">
      <div className={styles.resultBurst} aria-hidden="true" />

      <p className={styles.resultKicker}>CHALLENGE COMPLETE!</p>
      <h3 className={styles.resultHeadline}>{headline}</h3>

      <div className={styles.trophyWrap}>
        <TrophyLaurelArt className={styles.trophyArt} />
      </div>

      <div className={styles.finalScoreBlock}>
        <span className={styles.finalLabel}>FINAL SCORE</span>
        <div className={styles.finalScoreRow}>
          <strong className="tabularNums">{score}</strong>
          {isNewBest && (
            <span className={styles.newBestPill}>
              <Sparkles size={11} /> New Best!
            </span>
          )}
        </div>
        <span className={styles.caughtSub}>
          {caught} collectible{caught === 1 ? "" : "s"} caught
        </span>
      </div>

      <div className={styles.resultRewardGrid}>
        <div className={styles.resultStatCard}>
          <span className={styles.xpIconCircle}>
            <Zap size={16} />
          </span>
          <div>
            <strong className="tabularNums">+{demoXp} XP</strong>
            <small>Demo Experience</small>
          </div>
        </div>

        <div className={styles.resultStatCard}>
          <span className={styles.veIconCircle}>
            <Coins size={16} />
          </span>
          <div>
            <strong className="tabularNums">+{demoVes} VEs</strong>
            <small>Demo Reward</small>
          </div>
        </div>
      </div>

      {/* Live Level Progress Recap */}
      <div className={styles.resultProgress}>
        <div className={styles.resultProgressMeta}>
          <span>Level {String(currentLevel).padStart(2, "0")}</span>
          <span className="tabularNums">
            {currentXp.toLocaleString("en-IN")} / {targetXp.toLocaleString("en-IN")} XP
          </span>
          <span>Level {String(nextLevel).padStart(2, "0")}</span>
        </div>
        <div className={styles.resultProgressTrack}>
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className={styles.resultActions}>
        <button type="button" className={styles.primaryBtn} onClick={onPlayAgain}>
          <RotateCcw size={16} /> Play Again
        </button>
        {onBackToDashboard && (
          <button type="button" className={styles.secondaryBtn} onClick={onBackToDashboard}>
            Back to Dashboard
          </button>
        )}
      </div>

      <p className={styles.resultDisclaimer}>
        Prototype result · Demo XP added to local session only (no live wallet crediting)
      </p>
    </div>
  );
}

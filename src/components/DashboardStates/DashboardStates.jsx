import { AlertTriangle, ArrowRight, RefreshCw, Sparkles } from "lucide-react";
import styles from "./DashboardStates.module.css";

/**
 * Skeleton Loading State covering Level Hero, Boost, Roadmap, Game, and Earn cards (Requirement 41).
 */
export function DashboardSkeleton() {
  return (
    <div className={styles.skeletonWrap} aria-busy="true" aria-label="Loading level dashboard">
      <div className={styles.heroSkeletonGrid}>
        <div className={`${styles.skeletonCard} ${styles.heroSkel}`}>
          <div className={styles.skelRow}>
            <div className={`${styles.skelBlock} ${styles.skelHex}`} />
            <div className={styles.skelLines}>
              <div className={styles.skelLineSm} />
              <div className={styles.skelLineLg} />
              <div className={styles.skelLineMd} />
            </div>
          </div>
          <div className={styles.skelBar} />
        </div>
        <div className={`${styles.skeletonCard} ${styles.boostSkel}`}>
          <div className={styles.skelLineMd} />
          <div className={styles.skelMiniGrid}>
            <div className={styles.skelBlock} />
            <div className={styles.skelBlock} />
            <div className={styles.skelBlock} />
          </div>
        </div>
      </div>

      <div className={styles.roadmapSkelGrid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`${styles.skeletonCard} ${styles.roadmapTileSkel}`} />
        ))}
      </div>

      <div className={styles.earnSkelGrid}>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className={`${styles.skeletonCard} ${styles.earnTileSkel}`} />
        ))}
      </div>
    </div>
  );
}

/**
 * Meaningful Empty State when level/activity journey has not started yet (Requirement 40).
 */
export function DashboardEmptyState({ onStartEarning, onResetDemo }) {
  return (
    <section className={styles.statePanel} aria-label="Empty dashboard state">
      <div className={styles.stateIcon}>
        <Sparkles size={30} />
      </div>
      <span className={styles.stateEyebrow}>EMPTY STATE PREVIEW</span>
      <h2>Your XP Journey Starts Here</h2>
      <p>
        No XP activity or unlocked milestones are recorded yet. Play XP Catcher or complete a daily
        activity to earn your first XP.
      </p>
      <div className={styles.stateActions}>
        <button type="button" className={styles.primaryBtn} onClick={onStartEarning}>
          Start Earning XP <ArrowRight size={15} />
        </button>
        <button type="button" className={styles.secondaryBtn} onClick={onResetDemo}>
          Restore Demo Progress
        </button>
      </div>
    </section>
  );
}

/**
 * Clean user-friendly Error State without raw API/server stack traces (Requirement 42).
 */
export function DashboardErrorState({ onRetry }) {
  return (
    <section className={styles.statePanel} role="alert">
      <div className={`${styles.stateIcon} ${styles.errorIcon}`}>
        <AlertTriangle size={28} />
      </div>
      <span className={styles.stateEyebrow}>CONNECTION PREVIEW</span>
      <h2>Unable to Load Level Progress</h2>
      <p>
        We couldn&apos;t load your level information right now. Please try again in a moment.
      </p>
      <div className={styles.stateActions}>
        <button type="button" className={styles.primaryBtn} onClick={onRetry}>
          <RefreshCw size={15} /> Try Again
        </button>
      </div>
    </section>
  );
}

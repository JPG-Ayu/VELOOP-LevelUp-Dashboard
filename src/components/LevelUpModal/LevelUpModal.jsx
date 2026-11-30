import { useEffect } from "react";
import { Check, Gift, Sparkles, Target, TrendingUp, X } from "lucide-react";
import { LevelBadge } from "../common/LevelBadge";
import { GemClusterIcon, VeloopCoinIcon } from "../common/RewardArtwork";
import styles from "./LevelUpModal.module.css";

/**
 * Celebration modal displayed when reaching a new level or previewing Level Up.
 * Styled to match the Page 33 Screen 5 luxury dark + gold design.
 */
export function LevelUpModal({
  open,
  level = 5,
  levelName = "Champion",
  vesReward = 500,
  gemsReward = 25,
  perks = [
    "Higher daily XP limit",
    "Access to new challenges",
    "Better reward opportunities",
  ],
  isDemoPreview = true,
  onClaim,
  onClose,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-up-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeBtn}
          aria-label="Close level up celebration"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {/* Subtle controlled ambient sparkles (fintech-grade, not excessive confetti) */}
        <div className={styles.ambientParticles} aria-hidden="true">
          <span className={styles.spark1} />
          <span className={styles.spark2} />
          <span className={styles.spark3} />
          <span className={styles.spark4} />
        </div>

        <header className={styles.header}>
          <span className={styles.pill}>
            <Sparkles size={13} /> ACHIEVEMENT UNLOCKED
          </span>
          <h2 id="level-up-title">LEVEL UP!</h2>
          <p>
            You&apos;ve reached <strong>{levelName}</strong>
          </p>
        </header>

        <div className={styles.crestStage}>
          <div className={styles.orbitalLeft} aria-hidden="true">
            <GemClusterIcon size={28} />
          </div>
          <div className={styles.orbitalRight} aria-hidden="true">
            <VeloopCoinIcon size={30} />
          </div>
          <LevelBadge level={level} state="celebration" size="xl" />
        </div>

        <div className={styles.rewardGrid}>
          <div className={styles.rewardCard}>
            <div className={styles.rewardToken}>
              <VeloopCoinIcon size={32} />
            </div>
            <strong>+{vesReward} VEs</strong>
            <span>Vault Credit Preview</span>
          </div>

          <div className={styles.rewardCard}>
            <div className={styles.rewardToken}>
              <GemClusterIcon size={32} />
            </div>
            <strong>+{gemsReward} Gems</strong>
            <span>Milestone Bonus</span>
          </div>
        </div>

        <ul className={styles.perkList}>
          {perks.map((perk, idx) => {
            const Icon = idx === 0 ? TrendingUp : idx === 1 ? Target : Gift;
            return (
              <li key={perk}>
                <span className={styles.perkIcon}>
                  <Icon size={15} />
                </span>
                <span>{perk}</span>
                <Check size={14} className={styles.perkCheck} />
              </li>
            );
          })}
        </ul>

        <button type="button" className={styles.claimBtn} onClick={onClaim || onClose}>
          Claim Rewards
        </button>

        {isDemoPreview && (
          <p className={styles.demoNote}>
            Demo celebration · Local state update only (no live wallet crediting)
          </p>
        )}
      </div>
    </div>
  );
}

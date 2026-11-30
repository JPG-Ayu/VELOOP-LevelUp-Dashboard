import { ArrowRight, LockKeyhole, Sparkles } from "lucide-react";
import { GemClusterIcon, RewardChestArt, VeloopCoinIcon } from "../common/RewardArtwork";
import { LevelInfo } from "../LevelInfo/LevelInfo";
import styles from "./NextLevelReward.module.css";

/**
 * Prestige Next-Level Reward Vault banner (matches Page 33 Screen 1 & Locked Reward Vault).
 */
export function NextLevelReward({
  nextLevel = 5,
  nextLevelName = "Champion",
  vesAmount = 500,
  gemsAmount = 25,
  remainingXp = 1580,
  progress = 80,
  rewardDescription,
  onOpenRewards,
  onPreviewLevelUp,
}) {
  const isUnlocked = remainingXp <= 0;

  return (
    <section className={styles.banner} aria-labelledby="next-reward-title">
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.copyCol}>
        <div className={styles.topRow}>
          <span className={styles.eyebrow}>NEXT LEVEL REWARD VAULT</span>
          <span className={styles.lockBadge}>
            <LockKeyhole size={11} /> {isUnlocked ? "READY TO PREVIEW" : "LOCKED · DEMO PREVIEW"}
          </span>
        </div>

        <h2 id="next-reward-title">
          Level {String(nextLevel).padStart(2, "0")} Rewards · {nextLevelName}
        </h2>
        <p className={styles.subCopy}>
          {isUnlocked
            ? "You reached the XP milestone! Preview your Level-Up celebration."
            : `Reach Level ${String(nextLevel).padStart(2, "0")} (${remainingXp.toLocaleString("en-IN")} XP remaining) to unlock amazing rewards.`}
        </p>

        <div className={styles.rewardChips}>
          <span className={styles.rewardChip}>
            <VeloopCoinIcon size={20} />
            <strong>+{vesAmount} VEs</strong>
          </span>
          <span className={styles.rewardChip}>
            <GemClusterIcon size={20} />
            <strong>+{gemsAmount} Gems</strong>
          </span>
        </div>

        <div className={styles.progressWrap}>
          <div className={styles.progressMeta}>
            <span>Vault Unlock Progress</span>
            <strong className="tabularNums">{progress}%</strong>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="Next level reward unlock progress"
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.primaryBtn} onClick={onOpenRewards}>
            View Rewards <ArrowRight size={15} />
          </button>
          <button type="button" className={styles.ghostBtn} onClick={onPreviewLevelUp}>
            <Sparkles size={14} /> Preview Unlock
          </button>
          <LevelInfo
            label="Reward configuration info"
            title="Next-Level Reward Preview"
            description={`${rewardDescription} Values shown are illustrative demo figures and do not credit a live wallet balance.`}
          />
        </div>
      </div>

      <div className={styles.artCol} aria-hidden="true">
        <RewardChestArt className={styles.chestSvg} />
      </div>
    </section>
  );
}

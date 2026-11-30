import { useState } from "react";
import { Check, Crown, Gift, LockKeyhole, Sparkles, Star } from "lucide-react";
import { LevelBadge } from "../common/LevelBadge";
import { LevelInfo } from "../LevelInfo/LevelInfo";
import styles from "./LevelRoadmap.module.css";

/**
 * Interactive Level Progression Roadmap with connected milestone spine,
 * beveled 3D tier badges, and click-to-inspect details.
 */
export function LevelRoadmap({ levels, currentLevel, currentXp, onPreviewLevelUp }) {
  const initialSelected =
    levels.find((l) => l.status === "next")?.level ??
    levels.find((l) => l.status === "current")?.level ??
    levels[0]?.level;

  const [selectedLevel, setSelectedLevel] = useState(initialSelected);
  const activeItem = levels.find((item) => item.level === selectedLevel) || levels[0];

  const completedCount = levels.filter((l) => l.status === "completed").length;
  const currentIdx = levels.findIndex((l) => l.status === "current");
  const spinePercent =
    levels.length > 1
      ? Math.round(((currentIdx >= 0 ? currentIdx : completedCount) / (levels.length - 1)) * 100)
      : 0;

  return (
    <section className={styles.section} aria-labelledby="roadmap-heading">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>YOUR PROGRESSION PATH</p>
          <h2 id="roadmap-heading">Level Roadmap</h2>
          <p>
            Track unlocked tiers, your active milestone, and upcoming rewards. Click any level to inspect perks.
          </p>
        </div>

        <div className={styles.headingActions}>
          <button
            type="button"
            className={styles.celebrateBtn}
            onClick={onPreviewLevelUp}
          >
            <Sparkles size={14} /> Preview Level-Up
          </button>
          <LevelInfo
            label="About level roadmap"
            title="Level Progression Roadmap"
            description="Each VELOOP tier unlocks higher reward previews and new challenges. Completed levels show earned status, while Level 05 shows your active next-level target."
          />
        </div>
      </div>

      {/* Connected Progression Track */}
      <div className={styles.roadmapShell}>
        <div className={styles.spineTrack} aria-hidden="true">
          <div className={styles.spineFill} style={{ width: `${spinePercent}%` }} />
        </div>

        <div className={styles.grid}>
          {levels.map((item) => {
            const state =
              item.status === "completed"
                ? "completed"
                : item.status === "current"
                ? "current"
                : item.status === "next" || item.status === "upcoming"
                ? "next"
                : "locked";

            const isSelected = activeItem?.level === item.level;
            const statusText =
              state === "completed"
                ? "Completed"
                : state === "current"
                ? "You are here"
                : state === "next"
                ? "Next Goal"
                : "Locked";

            return (
              <button
                key={item.level}
                type="button"
                onClick={() => setSelectedLevel(item.level)}
                aria-pressed={isSelected}
                className={`${styles.card} ${styles[state]} ${isSelected ? styles.selected : ""}`}
              >
                {state === "current" && (
                  <span className={styles.currentRibbon}>YOU ARE HERE</span>
                )}
                {state === "next" && (
                  <span className={styles.nextRibbon}>NEXT GOAL</span>
                )}

                <div className={styles.cardTop}>
                  <LevelBadge level={item.level} state={state} size="sm" />
                  <span className={styles.stateIcon} aria-hidden="true">
                    {state === "completed" ? (
                      <Check size={15} />
                    ) : state === "current" ? (
                      <Star size={15} />
                    ) : state === "next" ? (
                      <Gift size={15} />
                    ) : (
                      <LockKeyhole size={14} />
                    )}
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <span className={styles.tierLabel}>{item.tier}</span>
                  <h3>{item.name}</h3>
                  <p className={styles.rewardTag}>{item.reward}</p>
                </div>

                <div className={styles.cardFoot}>
                  <span className={styles.statusChip}>{statusText}</span>
                  {item.xpRequired && (
                    <span className={`${styles.xpReq} tabularNums`}>
                      {item.xpRequired.toLocaleString("en-IN")} XP
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Level Inspector */}
      {activeItem && (
        <article className={styles.inspector} aria-live="polite">
          <div className={styles.inspectorMain}>
            <LevelBadge
              level={activeItem.level}
              state={
                activeItem.status === "completed"
                  ? "completed"
                  : activeItem.status === "current"
                  ? "current"
                  : activeItem.status === "next"
                  ? "next"
                  : "locked"
              }
              size="md"
            />
            <div className={styles.inspectorCopy}>
              <div className={styles.inspectorTitleRow}>
                <span className={styles.inspectorKicker}>
                  LEVEL {String(activeItem.level).padStart(2, "0")} · {activeItem.tier}
                </span>
                <span className={styles.inspectorStatus}>
                  {activeItem.level <= currentLevel
                    ? "Unlocked"
                    : `${Math.max(0, activeItem.xpRequired - currentXp).toLocaleString("en-IN")} XP needed`}
                </span>
              </div>
              <h3>
                {activeItem.name} — <span>{activeItem.reward}</span>
              </h3>
              <p>{activeItem.description}</p>
            </div>
          </div>

          <div className={styles.inspectorPerks}>
            <span className={styles.perksHeading}>
              <Crown size={13} /> Tier Perks Preview
            </span>
            <ul>
              {activeItem.perks?.map((perk) => (
                <li key={perk}>
                  <Check size={13} /> {perk}
                </li>
              ))}
            </ul>
          </div>
        </article>
      )}
    </section>
  );
}

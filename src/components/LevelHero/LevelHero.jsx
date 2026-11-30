import { ArrowRight, ClipboardList, Flame, Play, Sparkles, Star, Users, Zap } from "lucide-react";
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";
import { LevelBadge } from "../common/LevelBadge";
import { LevelInfo } from "../LevelInfo/LevelInfo";
import styles from "./LevelHero.module.css";

/**
 * Hero progression card + Today's Boost momentum & smart next-action card.
 */
export function LevelHero({
  currentLevel,
  levelName,
  currentXp,
  nextLevel,
  nextLevelName,
  targetXp,
  todayBoost,
  onPlayGame,
  onOpenEarn,
  onSelectEarnId,
}) {
  const animatedXp = useAnimatedNumber(currentXp, 750);
  const progress = Math.min(100, Math.round((currentXp / targetXp) * 100));
  const remainingXp = Math.max(0, targetXp - currentXp);
  const animatedRemaining = useAnimatedNumber(remainingXp, 750);

  return (
    <section className={styles.heroGrid} aria-label="Level progression overview">
      {/* Primary Level & XP Hero Card */}
      <article className={styles.levelCard}>
        <div className={styles.cardAura} aria-hidden="true" />
        <div className={styles.topline}>
          <span className={styles.eyebrow}>YOUR CURRENT LEVEL</span>
          <div className={styles.toplineRight}>
            <span className={styles.statusPill}>
              <span className={styles.statusDot} /> IN PROGRESS
            </span>
            <LevelInfo
              label="About level progression"
              title="VELOOP Level System"
              description="XP helps you progress through VELOOP Rewards levels. As you reach new levels, you unlock milestone rewards and new earning experiences. Displayed figures are local prototype demo values."
            />
          </div>
        </div>

        <div className={styles.mainRow}>
          <LevelBadge
            level={currentLevel}
            state="current"
            size="lg"
            showSubLabel
            subLabel={levelName}
          />

          <div className={styles.xpBlock}>
            <span className={styles.xpKicker}>TOTAL EXPERIENCE</span>
            <div className={styles.xpValue}>
              <strong className="tabularNums">
                {animatedXp.toLocaleString("en-IN")}
              </strong>
              <span>XP</span>
            </div>
            <p className={styles.nextLevelLine}>
              Next target:{" "}
              <strong>
                Level {String(nextLevel).padStart(2, "0")} · {nextLevelName}
              </strong>
            </p>
          </div>
        </div>

        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span>LEVEL PROGRESS</span>
            <strong className="tabularNums">{progress}%</strong>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="XP progress toward next level"
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className={styles.progressFooter}>
            <span className="tabularNums">
              {currentXp.toLocaleString("en-IN")} / {targetXp.toLocaleString("en-IN")} XP
            </span>
            <span className={styles.remainingTag}>
              <Zap size={13} />
              <strong className="tabularNums">
                {animatedRemaining.toLocaleString("en-IN")} XP
              </strong>{" "}
              to Level {String(nextLevel).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Action Hub Pills (Requirement 25) */}
        <div className={styles.actionHub}>
          <span className={styles.actionHubLabel}>Ways to reach Level {String(nextLevel).padStart(2, "0")}:</span>
          <div className={styles.actionPills}>
            <button type="button" className={styles.actionPillPrimary} onClick={onPlayGame}>
              <Play size={13} /> Play XP Catcher
            </button>
            <button
              type="button"
              className={styles.actionPill}
              onClick={() => onSelectEarnId?.("daily-tasks")}
            >
              <ClipboardList size={13} /> Complete Tasks
            </button>
            <button
              type="button"
              className={styles.actionPill}
              onClick={() => onSelectEarnId?.("refer-earn")}
            >
              <Users size={13} /> Refer
            </button>
            <button type="button" className={styles.actionPill} onClick={onOpenEarn}>
              All Ways <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </article>

      {/* Secondary Column: Today's Boost + Personalized Recommendation */}
      <article className={styles.boostCard}>
        <div className={styles.boostTop}>
          <div>
            <p className={styles.eyebrow}>KEEP YOUR MOMENTUM</p>
            <h2>Today&apos;s Boost</h2>
          </div>
          <span className={styles.boostBadge} title="Demo session multiplier">
            <Zap size={16} />
            <span>{todayBoost.multiplier}</span>
          </span>
        </div>

        <div className={styles.statGrid}>
          <div className={styles.statTile}>
            <span className={`${styles.statIcon} ${styles.iconPurple}`}>
              <Star size={17} />
            </span>
            <strong className="tabularNums">{todayBoost.xpEarnedToday} XP</strong>
            <small>XP Earned</small>
          </div>

          <div className={styles.statTile}>
            <span className={`${styles.statIcon} ${styles.iconGold}`}>
              <ClipboardList size={17} />
            </span>
            <strong className="tabularNums">
              {todayBoost.tasksCompleted} / {todayBoost.tasksTotal}
            </strong>
            <small>Tasks Done</small>
          </div>

          <div className={styles.statTile}>
            <span className={`${styles.statIcon} ${styles.iconEmber}`}>
              <Flame size={17} />
            </span>
            <strong className="tabularNums">{todayBoost.streakDays} Days</strong>
            <small>Streak</small>
          </div>
        </div>

        {/* Personalized Recommendation (Requirement 26) */}
        <div className={styles.recommendBox}>
          <div className={styles.recommendHead}>
            <Sparkles size={14} />
            <span>RECOMMENDED FOR YOU</span>
          </div>
          <p>
            {remainingXp > 0 ? (
              <>
                You&apos;re{" "}
                <strong className="tabularNums">
                  {remainingXp.toLocaleString("en-IN")} XP
                </strong>{" "}
                away from Level {String(nextLevel).padStart(2, "0")}. Play a quick round of{" "}
                <b>XP Catcher</b> to accelerate your progress.
              </>
            ) : (
              <>
                Target reached! Open your <b>Level {String(nextLevel).padStart(2, "0")}</b>{" "}
                milestone celebration to inspect your rewards.
              </>
            )}
          </p>
          <button type="button" className={styles.recommendBtn} onClick={onPlayGame}>
            Play Now &amp; Earn Demo XP <ArrowRight size={14} />
          </button>
        </div>
      </article>
    </section>
  );
}

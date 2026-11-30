import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Circle,
  ClipboardList,
  Flame,
  Gamepad2,
  LockKeyhole,
  Magnet,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { LevelBadge } from "../common/LevelBadge";
import { GemClusterIcon, RewardChestArt, VeloopCoinIcon } from "../common/RewardArtwork";
import { XPActivity } from "../XPActivity/XPActivity";
import styles from "./SecondaryViews.module.css";

const EARN_ICONS = {
  "watch-earn": Play,
  "daily-tasks": ClipboardList,
  "refer-earn": Users,
  "xp-catcher": Magnet,
  "mini-games": Gamepad2,
  "streak-bonus": Flame,
};

/**
 * Full "Earn & Level Up" view matching Page 33 Screen 4.
 */
export function EarnView({
  opportunities,
  dailyTasks,
  onToggleTask,
  streakClaimedToday,
  onClaimStreakBonus,
  onLaunchGame,
  onBackHome,
}) {
  return (
    <div className={styles.viewWrap}>
      <div className={styles.viewTopBar}>
        <button type="button" className={styles.backBtn} onClick={onBackHome}>
          <ArrowLeft size={16} /> Back to Home
        </button>
        <span className={styles.viewPill}>EARNING HUB</span>
      </div>

      <header className={styles.viewHeader}>
        <p className={styles.eyebrow}>EARN &amp; LEVEL UP</p>
        <h1>Complete activities. Earn XP.</h1>
        <p>Climb levels, unlock vault milestones, and discover ways to earn rewards.</p>
      </header>

      <div className={styles.earnList}>
        {opportunities.map((item) => {
          const Icon = EARN_ICONS[item.id] || Sparkles;
          const isPlay = item.id === "xp-catcher";
          const isStreak = item.id === "streak-bonus";

          return (
            <div key={item.id} className={styles.earnRowCard}>
              <span className={`${styles.earnIcon} ${styles[item.tone]}`}>
                <Icon size={21} />
              </span>
              <div className={styles.earnCopy}>
                <div className={styles.earnTitleLine}>
                  <strong>{item.title}</strong>
                  <span
                    className={`${styles.tag} ${
                      item.isFunctional ? styles.tagLive : styles.tagSoon
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p>{item.shortDesc}</p>
                <em className={styles.earnXp}>{item.reward}</em>
              </div>

              {isPlay ? (
                <button type="button" className={styles.rowCtaGold} onClick={onLaunchGame}>
                  Play <ArrowRight size={14} />
                </button>
              ) : isStreak ? (
                <button
                  type="button"
                  className={styles.rowCtaOutline}
                  disabled={streakClaimedToday}
                  onClick={onClaimStreakBonus}
                >
                  {streakClaimedToday ? "Claimed" : "Check In"}
                </button>
              ) : (
                <span className={styles.rowEta}>{item.eta}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Daily Missions Card */}
      <section className={styles.subCard} aria-label="Interactive daily missions">
        <div className={styles.subCardHead}>
          <div>
            <p className={styles.eyebrow}>INTERACTIVE DEMO</p>
            <h2>Daily Missions Checklist</h2>
          </div>
          <span className={styles.countBadge}>
            {dailyTasks.filter((t) => t.completed).length} / {dailyTasks.length} Done
          </span>
        </div>

        <div className={styles.missionList}>
          {dailyTasks.map((task) => (
            <button
              key={task.id}
              type="button"
              className={`${styles.missionRow} ${task.completed ? styles.missionDone : ""}`}
              onClick={() => onToggleTask?.(task.id)}
            >
              {task.completed ? (
                <CheckCircle2 size={18} className={styles.checkGreen} />
              ) : (
                <Circle size={18} className={styles.checkMuted} />
              )}
              <span className={styles.missionText}>{task.title}</span>
              <strong className={styles.missionXp}>+{task.xp} XP</strong>
            </button>
          ))}
        </div>
      </section>

      {/* Page 33 Screen 4 Bottom Encouragement Bar */}
      <div className={styles.encourageBar}>
        <div>
          <strong>Keep going! You&apos;re doing great!</strong>
          <small>Every activity moves you closer to your next level vault.</small>
        </div>
        <span className={styles.encourageChart} aria-hidden="true">
          <BarChart3 size={26} />
        </span>
      </div>
    </div>
  );
}

/**
 * Rewards & Badges Vault view showing Next-Level Vault + full 3D badge collection.
 */
export function RewardsView({
  levels,
  currentLevel,
  nextLevel,
  nextLevelName,
  remainingXp,
  progress,
  vesAmount,
  gemsAmount,
  onPreviewLevelUp,
  onBackHome,
}) {
  return (
    <div className={styles.viewWrap}>
      <div className={styles.viewTopBar}>
        <button type="button" className={styles.backBtn} onClick={onBackHome}>
          <ArrowLeft size={16} /> Back to Home
        </button>
        <span className={styles.viewPill}>REWARDS VAULT</span>
      </div>

      <header className={styles.viewHeader}>
        <p className={styles.eyebrow}>MILESTONES &amp; BADGES</p>
        <h1>Level Rewards Vault</h1>
        <p>Inspect unlocked tier crests, upcoming rewards, and milestone perks.</p>
      </header>

      <article className={styles.vaultHero}>
        <div className={styles.vaultCopy}>
          <span className={styles.tagLive}>NEXT UNLOCK TARGET</span>
          <h2>
            Level {String(nextLevel).padStart(2, "0")} · {nextLevelName}
          </h2>
          <p>
            {remainingXp > 0
              ? `${remainingXp.toLocaleString("en-IN")} XP left to unlock this milestone vault.`
              : "Milestone threshold reached! Preview your Level-Up celebration."}
          </p>
          <div className={styles.vaultRewards}>
            <span>
              <VeloopCoinIcon size={22} /> +{vesAmount} VEs
            </span>
            <span>
              <GemClusterIcon size={22} /> +{gemsAmount} Gems
            </span>
          </div>
          <div className={styles.vaultBar}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <button type="button" className={styles.rowCtaGold} onClick={onPreviewLevelUp}>
            <Sparkles size={15} /> Preview Level-Up Celebration
          </button>
        </div>
        <div className={styles.vaultArt} aria-hidden="true">
          <RewardChestArt className={styles.vaultChest} />
        </div>
      </article>

      <section className={styles.subCard}>
        <div className={styles.subCardHead}>
          <div>
            <p className={styles.eyebrow}>CREST COLLECTION</p>
            <h2>VELOOP Tier Badges</h2>
          </div>
          <span className={styles.countBadge}>
            {levels.filter((l) => l.level <= currentLevel).length} / {levels.length} Unlocked
          </span>
        </div>

        <div className={styles.badgeGrid}>
          {levels.map((lvl) => {
            const state =
              lvl.status === "completed"
                ? "completed"
                : lvl.status === "current"
                ? "current"
                : lvl.status === "next"
                ? "next"
                : "locked";
            return (
              <div key={lvl.level} className={`${styles.badgeTile} ${styles[`tile_${state}`]}`}>
                <LevelBadge level={lvl.level} state={state} size="md" />
                <strong>{lvl.name}</strong>
                <small>{lvl.tier}</small>
                <span className={styles.badgeReward}>{lvl.reward}</span>
                <span className={styles.badgeStatus}>
                  {state === "completed" ? (
                    <>
                      <Check size={12} /> Unlocked
                    </>
                  ) : state === "current" ? (
                    "Current Crest"
                  ) : (
                    <>
                      <LockKeyhole size={11} /> {lvl.xpRequired?.toLocaleString("en-IN")} XP
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/**
 * Wallet & Activity Ledger view (Demo balances + Recent XP Activity).
 */
export function WalletView({
  wallet,
  currentXp,
  activities,
  todayXp,
  todayVes,
  onStartEarning,
  onBackHome,
}) {
  return (
    <div className={styles.viewWrap}>
      <div className={styles.viewTopBar}>
        <button type="button" className={styles.backBtn} onClick={onBackHome}>
          <ArrowLeft size={16} /> Back to Home
        </button>
        <span className={styles.viewPill}>DEMO WALLET</span>
      </div>

      <header className={styles.viewHeader}>
        <p className={styles.eyebrow}>REWARDS LEDGER</p>
        <h1>Wallet &amp; XP Activity</h1>
        <p>Illustrative frontend balances and session XP events. No live wallet transactions.</p>
      </header>

      <div className={styles.walletGrid}>
        <div className={styles.walletCard}>
          <VeloopCoinIcon size={32} />
          <div>
            <small>VELOOP COINS (DEMO)</small>
            <strong className="tabularNums">{wallet.vesBalance.toLocaleString("en-IN")} VEs</strong>
          </div>
        </div>

        <div className={styles.walletCard}>
          <GemClusterIcon size={32} />
          <div>
            <small>GEMS (DEMO)</small>
            <strong className="tabularNums">{wallet.gemsBalance} Gems</strong>
          </div>
        </div>

        <div className={styles.walletCard}>
          <span className={styles.xpOrb}>XP</span>
          <div>
            <small>TOTAL EXPERIENCE</small>
            <strong className="tabularNums">{currentXp.toLocaleString("en-IN")} XP</strong>
          </div>
        </div>
      </div>

      <XPActivity
        activities={activities}
        totalXpToday={todayXp}
        totalVesToday={todayVes}
        onStartEarning={onStartEarning}
      />
    </div>
  );
}

/**
 * Profile & QA Controls view (Member summary + Loading/Empty/Error State tester).
 */
export function ProfileView({
  userName,
  currentLevel,
  levelName,
  currentXp,
  streakDays,
  bestGameScore,
  uiState,
  onChangeUiState,
  onPreviewLevelUp,
  onResetDemo,
  onBackHome,
}) {
  return (
    <div className={styles.viewWrap}>
      <div className={styles.viewTopBar}>
        <button type="button" className={styles.backBtn} onClick={onBackHome}>
          <ArrowLeft size={16} /> Back to Home
        </button>
        <span className={styles.viewPill}>MEMBER PROFILE</span>
      </div>

      <article className={styles.profileCard}>
        <LevelBadge level={currentLevel} state="current" size="lg" />
        <div className={styles.profileMeta}>
          <span className={styles.tagLive}>DEMO ACCOUNT</span>
          <h1>{userName}</h1>
          <p>
            Level {String(currentLevel).padStart(2, "0")} · <strong>{levelName}</strong>
          </p>
          <div className={styles.profileStats}>
            <span>
              <Sparkles size={14} /> <b className="tabularNums">{currentXp.toLocaleString("en-IN")}</b> XP
            </span>
            <span>
              <Flame size={14} /> <b>{streakDays}</b> Day Streak
            </span>
            <span>
              <Trophy size={14} /> Best Game: <b className="tabularNums">{bestGameScore}</b>
            </span>
          </div>
        </div>
      </article>

      {/* Clean UI State & QA Tester for Reviewers */}
      <section className={styles.subCard} aria-label="Prototype UI state tester">
        <div className={styles.subCardHead}>
          <div>
            <p className={styles.eyebrow}>QA &amp; PROTOTYPE CONTROLS</p>
            <h2>UI State Previewer</h2>
          </div>
          <ShieldCheck size={20} className={styles.shieldIcon} />
        </div>
        <p className={styles.qaCopy}>
          Switch the Home Dashboard between normal, skeleton loading, empty, and error states to
          verify all UX flows, or preview the Level-Up celebration modal.
        </p>

        <div className={styles.qaButtons}>
          {[
            { id: "normal", label: "Normal Dashboard" },
            { id: "loading", label: "Loading Skeleton" },
            { id: "empty", label: "Empty State" },
            { id: "error", label: "Error State" },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`${styles.qaBtn} ${uiState === mode.id ? styles.qaBtnActive : ""}`}
              onClick={() => {
                onChangeUiState?.(mode.id);
                onBackHome?.();
              }}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className={styles.qaFooter}>
          <button type="button" className={styles.rowCtaGold} onClick={onPreviewLevelUp}>
            <Sparkles size={14} /> Trigger Level-Up Modal
          </button>
          <button type="button" className={styles.rowCtaOutline} onClick={onResetDemo}>
            <RotateCcw size={14} /> Reset Demo Session
          </button>
        </div>
      </section>
    </div>
  );
}

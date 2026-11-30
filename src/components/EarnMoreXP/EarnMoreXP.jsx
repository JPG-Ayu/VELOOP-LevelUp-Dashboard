import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardList,
  Flame,
  Gamepad2,
  Magnet,
  Play,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import styles from "./EarnMoreXP.module.css";

const ICON_MAP = {
  "watch-earn": Play,
  "daily-tasks": ClipboardList,
  "refer-earn": Users,
  "xp-catcher": Magnet,
  "mini-games": Gamepad2,
  "streak-bonus": Flame,
};

/**
 * Earn More XP & Rewards grid + interactive action drawer.
 * Preserves Coming Soon honesty for unimplemented flows while making XP Catcher,
 * Daily Tasks, and Demo Streak Check-In genuinely interactive.
 */
export function EarnMoreXP({
  opportunities,
  selectedId,
  onSelectId,
  dailyTasks,
  onToggleTask,
  streakClaimedToday,
  onClaimStreakBonus,
  onLaunchGame,
  onOpenFullEarnView,
}) {
  const selectedItem = opportunities.find((item) => item.id === selectedId);

  const handleCardClick = (item) => {
    if (item.id === "xp-catcher") {
      onLaunchGame?.();
      return;
    }
    onSelectId?.(selectedId === item.id ? null : item.id);
  };

  return (
    <section className={styles.section} id="earning-options" aria-labelledby="earn-more-heading">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>MAKE EVERY ACTION COUNT</p>
          <h2 id="earn-more-heading">Earn More XP &amp; Rewards</h2>
          <p>Explore activities, track daily missions, and launch playable skill challenges.</p>
        </div>
        <button
          type="button"
          className={styles.viewAllBtn}
          onClick={onOpenFullEarnView}
          aria-label="Open Earn & Level Up hub"
        >
          <span>Full Hub</span>
          <ArrowRight size={16} />
        </button>
      </div>

      <div className={styles.grid}>
        {opportunities.map((item) => {
          const Icon = ICON_MAP[item.id] || Sparkles;
          const isSelected = selectedId === item.id;
          const isLivePlay = item.id === "xp-catcher";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCardClick(item)}
              aria-expanded={isLivePlay ? undefined : isSelected}
              className={`${styles.card} ${isSelected ? styles.cardSelected : ""} ${isLivePlay ? styles.cardFeatured : ""}`}
            >
              <span
                className={`${styles.statusTag} ${
                  item.isFunctional ? styles.statusLive : styles.statusSoon
                }`}
              >
                {item.status}
              </span>

              <div className={styles.cardMain}>
                <span className={`${styles.iconBox} ${styles[item.tone]}`}>
                  <Icon size={21} />
                </span>
                <div className={styles.cardCopy}>
                  <strong>{item.title}</strong>
                  <small>{item.shortDesc}</small>
                  <em className={styles.rewardValue}>{item.reward}</em>
                </div>
                <ChevronRight size={17} className={styles.chevron} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Expandable Interactive Detail Drawer */}
      {selectedItem && (
        <article className={styles.drawer} aria-live="polite">
          <div className={styles.drawerTop}>
            <div>
              <span className={styles.drawerBadge}>{selectedItem.status}</span>
              <h3>{selectedItem.title}</h3>
            </div>
            <button
              type="button"
              className={styles.drawerClose}
              aria-label="Close earning details"
              onClick={() => onSelectId?.(null)}
            >
              <X size={17} />
            </button>
          </div>

          <p className={styles.drawerBody}>{selectedItem.fullDesc}</p>

          {selectedItem.id === "daily-tasks" ? (
            <div className={styles.taskList}>
              {dailyTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  className={`${styles.taskItem} ${task.completed ? styles.taskDone : ""}`}
                  onClick={() => onToggleTask?.(task.id)}
                >
                  {task.completed ? (
                    <CheckCircle2 size={18} className={styles.taskCheckDone} />
                  ) : (
                    <Circle size={18} className={styles.taskCheckOpen} />
                  )}
                  <span className={styles.taskTitle}>{task.title}</span>
                  <span className={styles.taskReward}>+{task.xp} XP</span>
                </button>
              ))}
            </div>
          ) : selectedItem.id === "streak-bonus" ? (
            <div className={styles.drawerActionRow}>
              <span className={styles.demoHint}>
                {streakClaimedToday
                  ? "Today's demo streak bonus (+25 XP) has been logged to your session."
                  : "Simulate claiming today's 7-day streak bonus in this local prototype."}
              </span>
              <button
                type="button"
                className={styles.demoActionBtn}
                disabled={streakClaimedToday}
                onClick={onClaimStreakBonus}
              >
                {streakClaimedToday ? "Claimed Today ✓" : "Claim +25 Demo XP"}
              </button>
            </div>
          ) : (
            <div className={styles.drawerActionRow}>
              <span className={styles.demoHint}>
                Concept / Coming Soon — backend tracking and fulfillment are not yet connected.
              </span>
              <span className={styles.soonChip}>{selectedItem.eta}</span>
            </div>
          )}
        </article>
      )}
    </section>
  );
}

import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Filter,
  Flame,
  Gamepad2,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { VeloopCoinIcon } from "../common/RewardArtwork";
import styles from "./XPActivity.module.css";

const FILTERS = ["All", "Games", "Tasks", "Streaks", "Referrals"];

const CATEGORY_ICON = {
  Referrals: Users,
  Tasks: ClipboardList,
  Games: Gamepad2,
  Streaks: Flame,
};

/**
 * Recent XP Activity & Today's Summary feed (matches Page 33 Screen 6 + Empty state).
 */
export function XPActivity({
  activities = [],
  totalXpToday = 215,
  totalVesToday = 35,
  onStartEarning,
  compact = false,
}) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedActivity, setSelectedActivity] = useState(null);

  const filtered =
    activeFilter === "All"
      ? activities
      : activities.filter((item) => item.category === activeFilter);

  return (
    <section
      className={`${styles.card} ${compact ? styles.compact : ""}`}
      aria-labelledby="xp-activity-title"
    >
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>XP HISTORY · DEMO LEDGER</p>
          <h2 id="xp-activity-title">Recent Activity</h2>
        </div>
        <span className={styles.filterBadge} title="Filter by source">
          <Filter size={14} />
          <span>{activeFilter}</span>
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className={styles.filterBar} role="tablist" aria-label="Filter XP activity">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            className={`${styles.filterPill} ${activeFilter === filter ? styles.filterActive : ""}`}
            onClick={() => {
              setActiveFilter(filter);
              setSelectedActivity(null);
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Activity Feed or Meaningful Empty State (Requirement 40) */}
      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyOrb}>
            <Sparkles size={24} />
          </span>
          <h3>No XP Activity</h3>
          <p>Your XP journey starts here. Play XP Catcher or complete a demo task.</p>
          <button type="button" className={styles.emptyCta} onClick={onStartEarning}>
            Start Earning XP <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <ul className={styles.list}>
          {filtered.slice(0, compact ? 5 : 10).map((item) => {
            const Icon = CATEGORY_ICON[item.category] || Zap;
            const isSelected = selectedActivity === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`${styles.row} ${isSelected ? styles.rowSelected : ""}`}
                  onClick={() => setSelectedActivity(isSelected ? null : item.id)}
                >
                  <span className={`${styles.rowIcon} ${styles[item.tone || "gold"]}`}>
                    <Icon size={17} />
                  </span>
                  <span className={styles.rowText}>
                    <strong className={styles.rowXp}>+{item.xp} XP</strong>
                    <span className={styles.rowTitle}>
                      {item.title}
                      {item.ves > 0 && (
                        <em className={styles.rowVes}> · +{item.ves} VEs</em>
                      )}
                    </span>
                    <small>{item.time}</small>
                  </span>
                  <ChevronRight size={15} className={styles.rowChevron} />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Today's Summary Footer (Page 33 Screen 6) */}
      <div className={styles.summary}>
        <div className={styles.summaryLabel}>Today&apos;s Summary</div>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryItem}>
            <span className={styles.xpOrbBadge}>XP</span>
            <div>
              <strong className="tabularNums">{totalXpToday} XP</strong>
              <small>Total Earned</small>
            </div>
          </div>
          <div className={styles.summaryItem}>
            <VeloopCoinIcon size={26} />
            <div>
              <strong className="tabularNums">{totalVesToday} VEs</strong>
              <small>Total Earned</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

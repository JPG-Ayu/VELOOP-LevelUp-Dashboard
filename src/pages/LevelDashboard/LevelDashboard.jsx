import { useCallback, useMemo, useState } from "react";
import {
  Bell,
  CheckCircle2,
  Gift,
  Home,
  Menu,
  RotateCcw,
  Sparkles,
  UserRound,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { levelData } from "../../data/levelData";
import { LevelHero } from "../../components/LevelHero/LevelHero";
import { LevelRoadmap } from "../../components/LevelRoadmap/LevelRoadmap";
import { EarnMoreXP } from "../../components/EarnMoreXP/EarnMoreXP";
import XPCatcherSection from "../../components/PlayAndEarn/GameContainer/XPCatcher";
import { XPActivity } from "../../components/XPActivity/XPActivity";
import { NextLevelReward } from "../../components/NextLevelReward/NextLevelReward";
import { LevelUpModal } from "../../components/LevelUpModal/LevelUpModal";
import {
  DashboardEmptyState,
  DashboardErrorState,
  DashboardSkeleton,
} from "../../components/DashboardStates/DashboardStates";
import {
  EarnView,
  ProfileView,
  RewardsView,
  WalletView,
} from "../../components/SecondaryViews/SecondaryViews";
import styles from "./LevelDashboard.module.css";

const NAV_ITEMS = [
  { id: "Home", label: "Home", icon: Home },
  { id: "Earn", label: "Earn", icon: Zap },
  { id: "Rewards", label: "Rewards", icon: Gift },
  { id: "Wallet", label: "Wallet", icon: Wallet },
  { id: "Profile", label: "Profile", icon: UserRound },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export default function LevelDashboard() {
  const [activeNav, setActiveNav] = useState("Home");
  const [uiState, setUiState] = useState("normal"); // "normal" | "loading" | "empty" | "error"
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [levelUpOpen, setLevelUpOpen] = useState(false);
  const [selectedEarnId, setSelectedEarnId] = useState(null);
  const [toast, setToast] = useState("");

  // Interactive Demo Session State
  const [currentXp, setCurrentXp] = useState(levelData.currentXp);
  const [currentLevel, setCurrentLevel] = useState(levelData.currentLevel);
  const [hasCelebratedLvl5, setHasCelebratedLvl5] = useState(false);
  const [dailyTasks, setDailyTasks] = useState(levelData.initialDailyTasks);
  const [activities, setActivities] = useState(levelData.initialActivities);
  const [todayXp, setTodayXp] = useState(levelData.todayBoost.xpEarnedToday);
  const [todayVes, setTodayVes] = useState(levelData.todayBoost.vesEarnedToday);
  const [wallet, setWallet] = useState(levelData.wallet);
  const [streakClaimed, setStreakClaimed] = useState(false);
  const [bestGameScore, setBestGameScore] = useState(92);

  const nextLevel = currentLevel + 1;
  const targetXp =
    levelData.levels.find((l) => l.level === nextLevel)?.xpRequired ??
    levelData.nextLevelXp;
  const currentLevelObj = levelData.levels.find((l) => l.level === currentLevel);
  const nextLevelObj = levelData.levels.find((l) => l.level === nextLevel);

  const computedLevels = useMemo(
    () =>
      levelData.levels.map((lvl) => {
        if (lvl.level < currentLevel) return { ...lvl, status: "completed" };
        if (lvl.level === currentLevel) return { ...lvl, status: "current" };
        if (lvl.level === currentLevel + 1) return { ...lvl, status: "next" };
        return { ...lvl, status: "locked" };
      }),
    [currentLevel]
  );

  const progress = Math.min(100, Math.round((currentXp / targetXp) * 100));
  const remainingXp = Math.max(0, targetXp - currentXp);
  const tasksDoneCount =
    levelData.todayBoost.tasksCompleted -
    1 +
    dailyTasks.filter((t) => t.completed).length;

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  const awardDemoProgress = useCallback(
    ({ title, category, xp, ves = 0, tone = "gold" }) => {
      if (xp <= 0 && ves <= 0) return;

      setCurrentXp((prev) => {
        const nextTotal = prev + xp;
        if (
          currentLevel === 4 &&
          nextTotal >= levelData.nextLevelXp &&
          !hasCelebratedLvl5
        ) {
          setHasCelebratedLvl5(true);
          window.setTimeout(() => setLevelUpOpen(true), 450);
        }
        return nextTotal;
      });

      setTodayXp((prev) => prev + xp);
      setTodayVes((prev) => prev + ves);
      if (ves > 0) {
        setWallet((prev) => ({ ...prev, vesBalance: prev.vesBalance + ves }));
      }

      const now = new Date();
      const timeLabel = `Today, ${now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`;

      setActivities((prev) => [
        {
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title,
          category,
          xp,
          ves,
          time: timeLabel,
          tone,
          isDemo: true,
        },
        ...prev,
      ]);
    },
    [currentLevel, hasCelebratedLvl5]
  );

  const handleRoundComplete = useCallback(
    ({ score, earnedXp, earnedVes }) => {
      if (score > bestGameScore) setBestGameScore(score);
      if (earnedXp > 0 || earnedVes > 0) {
        awardDemoProgress({
          title: `XP Catcher (Score ${score})`,
          category: "Games",
          xp: earnedXp,
          ves: earnedVes,
          tone: "purple",
        });
      }
    },
    [bestGameScore, awardDemoProgress]
  );

  const handleToggleTask = useCallback(
    (taskId) => {
      setDailyTasks((prev) =>
        prev.map((task) => {
          if (task.id !== taskId) return task;
          const nextDone = !task.completed;
          if (nextDone) {
            awardDemoProgress({
              title: task.title,
              category: "Tasks",
              xp: task.xp,
              ves: 5,
              tone: "green",
            });
            showToast(`Demo task completed: +${task.xp} XP & +5 VEs logged.`);
          } else {
            setCurrentXp((xpVal) => Math.max(0, xpVal - task.xp));
            setTodayXp((xpVal) => Math.max(0, xpVal - task.xp));
          }
          return { ...task, completed: nextDone };
        })
      );
    },
    [awardDemoProgress, showToast]
  );

  const handleClaimStreak = useCallback(() => {
    if (streakClaimed) return;
    setStreakClaimed(true);
    awardDemoProgress({
      title: "7-Day Streak Bonus",
      category: "Streaks",
      xp: 25,
      ves: 5,
      tone: "ember",
    });
    showToast("Demo streak bonus claimed: +25 XP & +5 VEs added to session.");
  }, [streakClaimed, awardDemoProgress, showToast]);

  const handleResetDemo = useCallback(() => {
    setCurrentXp(levelData.currentXp);
    setCurrentLevel(levelData.currentLevel);
    setHasCelebratedLvl5(false);
    setDailyTasks(levelData.initialDailyTasks);
    setActivities(levelData.initialActivities);
    setTodayXp(levelData.todayBoost.xpEarnedToday);
    setTodayVes(levelData.todayBoost.vesEarnedToday);
    setWallet(levelData.wallet);
    setStreakClaimed(false);
    setUiState("normal");
    setSelectedEarnId(null);
    showToast("Demo session reset to default Level 04 state.");
  }, [showToast]);

  const handleClaimLevelUp = useCallback(() => {
    setLevelUpOpen(false);
    if (currentLevel < 5) {
      setCurrentLevel(5);
      setWallet((prev) => ({
        ...prev,
        vesBalance: prev.vesBalance + levelData.nextLevelReward,
        gemsBalance: prev.gemsBalance + levelData.nextLevelRewardGems,
      }));
      showToast("Level 05 Champion rewards added to your demo wallet!");
    } else {
      showToast("Level-Up preview complete!");
    }
  }, [currentLevel, showToast]);

  const scrollToGame = useCallback(() => {
    setActiveNav("Home");
    setUiState("normal");
    window.setTimeout(() => {
      document.getElementById("xp-catcher")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  }, []);

  const jumpToEarnCard = useCallback((earnId) => {
    setActiveNav("Home");
    setUiState("normal");
    setSelectedEarnId(earnId);
    window.setTimeout(() => {
      document.getElementById("earning-options")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  }, []);

  const triggerLoadingPreview = useCallback(() => {
    setUiState("loading");
    window.setTimeout(() => setUiState("normal"), 1200);
  }, []);

  return (
    <main className={styles.dashboard}>
      <div className={styles.ambientTop} aria-hidden="true" />
      <div className={styles.container}>
        {/* Responsive Glass Top Navigation Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Open navigation & QA menu"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((v) => !v);
                setNotifOpen(false);
              }}
            >
              <Menu size={19} />
            </button>

            <a
              className={styles.brand}
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav("Home");
                setUiState("normal");
              }}
            >
              <span className={styles.brandMark}>
                <Sparkles size={18} />
              </span>
              <span>
                <strong>VELOOP</strong>
                <small>REWARDS</small>
              </span>
            </a>
          </div>

          {/* Desktop Center Navigation */}
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`${styles.desktopNavItem} ${
                  activeNav === id ? styles.desktopNavActive : ""
                }`}
                onClick={() => {
                  setActiveNav(id);
                  setMenuOpen(false);
                }}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className={styles.headerRight}>
            <button
              type="button"
              className={styles.xpHeaderPill}
              onClick={() => setActiveNav("Wallet")}
              title="Open Wallet & Activity"
            >
              <Zap size={13} />
              <span className="tabularNums">{currentXp.toLocaleString("en-IN")} XP</span>
            </button>

            <div className={styles.notifWrap}>
              <button
                type="button"
                className={`${styles.iconButton} ${styles.notification}`}
                aria-label="Notifications"
                aria-expanded={notifOpen}
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setMenuOpen(false);
                }}
              >
                <Bell size={18} />
                <i aria-hidden="true" />
              </button>

              {notifOpen && (
                <div className={styles.popover} role="dialog" aria-label="Notifications">
                  <div className={styles.popoverHead}>
                    <strong>Notifications</strong>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      aria-label="Close notifications"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <ul className={styles.notifList}>
                    <li>
                      <span className={styles.notifDotGold} />
                      <div>
                        <strong>Level 05 Milestone Close</strong>
                        <small>
                          {remainingXp > 0
                            ? `${remainingXp.toLocaleString("en-IN")} XP left to unlock 500 VEs.`
                            : "Milestone reached! Open celebration."}
                        </small>
                      </div>
                    </li>
                    <li>
                      <span className={styles.notifDotGreen} />
                      <div>
                        <strong>XP Catcher Live</strong>
                        <small>Play 18-second skill rounds to test demo XP updates.</small>
                      </div>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Slide-Down Quick Menu & QA Drawer */}
        {menuOpen && (
          <div className={styles.menuDrawer} role="region" aria-label="Quick menu and prototype controls">
            <div className={styles.menuDrawerTop}>
              <strong>Quick Navigation &amp; Prototype States</strong>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            <div className={styles.menuDrawerGrid}>
              <div className={styles.menuGroup}>
                <span>Pages</span>
                <div className={styles.menuBtnRow}>
                  {NAV_ITEMS.map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      className={activeNav === id ? styles.menuBtnActive : ""}
                      onClick={() => {
                        setActiveNav(id);
                        setMenuOpen(false);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.menuGroup}>
                <span>Test UI States</span>
                <div className={styles.menuBtnRow}>
                  <button
                    type="button"
                    className={uiState === "normal" ? styles.menuBtnActive : ""}
                    onClick={() => {
                      setActiveNav("Home");
                      setUiState("normal");
                      setMenuOpen(false);
                    }}
                  >
                    Normal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav("Home");
                      triggerLoadingPreview();
                      setMenuOpen(false);
                    }}
                  >
                    Loading Skeleton
                  </button>
                  <button
                    type="button"
                    className={uiState === "empty" ? styles.menuBtnActive : ""}
                    onClick={() => {
                      setActiveNav("Home");
                      setUiState("empty");
                      setMenuOpen(false);
                    }}
                  >
                    Empty State
                  </button>
                  <button
                    type="button"
                    className={uiState === "error" ? styles.menuBtnActive : ""}
                    onClick={() => {
                      setActiveNav("Home");
                      setUiState("error");
                      setMenuOpen(false);
                    }}
                  >
                    Error State
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLevelUpOpen(true);
                      setMenuOpen(false);
                    }}
                  >
                    Level-Up Modal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleResetDemo();
                      setMenuOpen(false);
                    }}
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Active View Content */}
        {activeNav === "Home" && (
          <>
            <section className={styles.welcome} id="home">
              <div>
                <p className={styles.kicker}>YOUR REWARDS JOURNEY</p>
                <h1>
                  {getGreeting()}, {levelData.userName}!{" "}
                  <span aria-hidden="true">👋</span>
                </h1>
                <p>
                  Level up your journey, play skill challenges, and unlock rewards every day.
                </p>
              </div>
              <button
                type="button"
                className={styles.demoTag}
                onClick={() => setActiveNav("Profile")}
                title="Open Prototype & QA Controls"
              >
                <span className={styles.demoDot} /> DEMO EXPERIENCE
              </button>
            </section>

            {uiState === "loading" && <DashboardSkeleton />}
            {uiState === "empty" && (
              <DashboardEmptyState
                onStartEarning={scrollToGame}
                onResetDemo={handleResetDemo}
              />
            )}
            {uiState === "error" && (
              <DashboardErrorState onRetry={triggerLoadingPreview} />
            )}

            {uiState === "normal" && (
              <>
                <LevelHero
                  currentLevel={currentLevel}
                  levelName={currentLevelObj?.name ?? levelData.levelName}
                  currentXp={currentXp}
                  nextLevel={nextLevel}
                  nextLevelName={nextLevelObj?.name ?? levelData.nextLevelName}
                  targetXp={targetXp}
                  todayBoost={{
                    ...levelData.todayBoost,
                    xpEarnedToday: todayXp,
                    tasksCompleted: tasksDoneCount,
                  }}
                  onPlayGame={scrollToGame}
                  onOpenEarn={() => setActiveNav("Earn")}
                  onSelectEarnId={jumpToEarnCard}
                />

                <LevelRoadmap
                  levels={computedLevels}
                  currentLevel={currentLevel}
                  currentXp={currentXp}
                  onPreviewLevelUp={() => setLevelUpOpen(true)}
                />

                <div className={styles.playActivityGrid}>
                  <XPCatcherSection
                    currentLevel={currentLevel}
                    nextLevel={nextLevel}
                    currentXp={currentXp}
                    targetXp={targetXp}
                    onRoundComplete={handleRoundComplete}
                    onBackToDashboard={() =>
                      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })
                    }
                  />

                  <XPActivity
                    activities={activities}
                    totalXpToday={todayXp}
                    totalVesToday={todayVes}
                    onStartEarning={scrollToGame}
                    compact
                  />
                </div>

                <EarnMoreXP
                  opportunities={levelData.earningOpportunities}
                  selectedId={selectedEarnId}
                  onSelectId={setSelectedEarnId}
                  dailyTasks={dailyTasks}
                  onToggleTask={handleToggleTask}
                  streakClaimedToday={streakClaimed}
                  onClaimStreakBonus={handleClaimStreak}
                  onLaunchGame={scrollToGame}
                  onOpenFullEarnView={() => setActiveNav("Earn")}
                />

                <NextLevelReward
                  nextLevel={nextLevel}
                  nextLevelName={nextLevelObj?.name ?? levelData.nextLevelName}
                  vesAmount={levelData.nextLevelReward}
                  gemsAmount={levelData.nextLevelRewardGems}
                  remainingXp={remainingXp}
                  progress={progress}
                  rewardDescription={levelData.rewardDescription}
                  onOpenRewards={() => setActiveNav("Rewards")}
                  onPreviewLevelUp={() => setLevelUpOpen(true)}
                />
              </>
            )}
          </>
        )}

        {activeNav === "Earn" && (
          <EarnView
            opportunities={levelData.earningOpportunities}
            dailyTasks={dailyTasks}
            onToggleTask={handleToggleTask}
            streakClaimedToday={streakClaimed}
            onClaimStreakBonus={handleClaimStreak}
            onLaunchGame={scrollToGame}
            onBackHome={() => setActiveNav("Home")}
          />
        )}

        {activeNav === "Rewards" && (
          <RewardsView
            levels={computedLevels}
            currentLevel={currentLevel}
            nextLevel={nextLevel}
            nextLevelName={nextLevelObj?.name ?? levelData.nextLevelName}
            remainingXp={remainingXp}
            progress={progress}
            vesAmount={levelData.nextLevelReward}
            gemsAmount={levelData.nextLevelRewardGems}
            onPreviewLevelUp={() => setLevelUpOpen(true)}
            onBackHome={() => setActiveNav("Home")}
          />
        )}

        {activeNav === "Wallet" && (
          <WalletView
            wallet={wallet}
            currentXp={currentXp}
            activities={activities}
            todayXp={todayXp}
            todayVes={todayVes}
            onStartEarning={scrollToGame}
            onBackHome={() => setActiveNav("Home")}
          />
        )}

        {activeNav === "Profile" && (
          <ProfileView
            userName={levelData.userName}
            currentLevel={currentLevel}
            levelName={currentLevelObj?.name ?? levelData.levelName}
            currentXp={currentXp}
            streakDays={levelData.todayBoost.streakDays}
            bestGameScore={bestGameScore}
            uiState={uiState}
            onChangeUiState={setUiState}
            onPreviewLevelUp={() => setLevelUpOpen(true)}
            onResetDemo={handleResetDemo}
            onBackHome={() => setActiveNav("Home")}
          />
        )}

        {/* Toast Feedback */}
        {toast && (
          <div className={styles.toast} role="status">
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast("")}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {/* Sticky Mobile Bottom Navigation */}
        <nav className={styles.bottomNav} aria-label="Mobile navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`${styles.navItem} ${
                activeNav === id ? styles.navActive : ""
              }`}
              onClick={() => {
                setActiveNav(id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <footer className={styles.footer}>
          <span>
            <CheckCircle2 size={14} /> VELOOP REWARDS
          </span>
          <small>
            Frontend Prototype · Illustrative demo data only · No live wallet crediting
          </small>
        </footer>
      </div>

      {/* Level-Up Celebration Modal */}
      <LevelUpModal
        open={levelUpOpen}
        level={5}
        levelName="Champion"
        vesReward={levelData.nextLevelReward}
        gemsReward={levelData.nextLevelRewardGems}
        perks={levelData.levels.find((l) => l.level === 5)?.perks}
        onClaim={handleClaimLevelUp}
        onClose={() => setLevelUpOpen(false)}
      />
    </main>
  );
}

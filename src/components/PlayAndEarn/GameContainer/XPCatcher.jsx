import { useCallback, useEffect, useRef, useState } from "react";
import { Clock3, Info, Magnet, Maximize2, Minimize2, Sparkles } from "lucide-react";
import { GamePlay } from "../GamePlay/GamePlay";
import { GameResult } from "../GameResult/GameResult";
import { GameStart } from "../GameStart/GameStart";
import styles from "../Game.module.css";

const DURATION_SEC = 18;
const SPAWN_INTERVAL_MS = 500;
const TYPES = ["xp", "ve", "gem"];
const POINTS = { xp: 10, ve: 5, gem: 15 };
const pickType = () => TYPES[Math.floor(Math.random() * TYPES.length)];

/**
 * XP Catcher interactive mini-game container with 60fps rAF physics,
 * combo 2X multiplier, floating hit popups, expandable arcade mode,
 * and callback integration to update local session XP/activity.
 */
export default function XPCatcher({
  currentLevel = 4,
  nextLevel = 5,
  currentXp = 6420,
  targetXp = 8000,
  onRoundComplete,
  onBackToDashboard,
}) {
  const [mode, setMode] = useState("ready"); // "ready" | "playing" | "result"
  const [seconds, setSeconds] = useState(DURATION_SEC);
  const [score, setScore] = useState(0);
  const [caught, setCaught] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const [basket, setBasket] = useState(50);
  const [catchPulse, setCatchPulse] = useState(false);
  const [orbs, setOrbs] = useState([]);
  const [popups, setPopups] = useState([]);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const arenaRef = useRef(null);
  const live = useRef({
    basket: 50,
    orbs: [],
    popups: [],
    score: 0,
    caught: 0,
    combo: 0,
    elapsedMs: 0,
    lastFrameMs: 0,
    spawnAccMs: 0,
    nextId: 0,
    completed: false,
  });

  const multiplier = combo >= 4 ? 2 : 1;

  const moveBasket = useCallback((value) => {
    const clamped = Math.max(9, Math.min(91, value));
    live.current.basket = clamped;
    setBasket(clamped);
  }, []);

  const start = useCallback(() => {
    live.current = {
      basket: 50,
      orbs: [],
      popups: [],
      score: 0,
      caught: 0,
      combo: 0,
      elapsedMs: 0,
      lastFrameMs: 0,
      spawnAccMs: 260,
      nextId: 0,
      completed: false,
    };
    setBasket(50);
    setOrbs([]);
    setPopups([]);
    setScore(0);
    setCaught(0);
    setCombo(0);
    setIsNewBest(false);
    setSeconds(DURATION_SEC);
    setMode("playing");
  }, []);

  const computeDemoRewards = (finalScore) => {
    const xp = finalScore >= 100 ? 30 : finalScore >= 40 ? 20 : finalScore > 0 ? 10 : 0;
    const ves = finalScore >= 100 ? 12 : finalScore >= 40 ? 5 : 0;
    return { xp, ves };
  };

  useEffect(() => {
    if (mode !== "playing") return undefined;

    const onKeyDown = (event) => {
      if (["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(event.key)) {
        event.preventDefault();
        const delta = ["ArrowLeft", "a", "A"].includes(event.key) ? -8 : 8;
        moveBasket(live.current.basket + delta);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    let rafId;
    const stepFrame = (timestamp) => {
      const game = live.current;
      if (!game.lastFrameMs) game.lastFrameMs = timestamp;
      const dtMs = Math.min(48, timestamp - game.lastFrameMs);
      game.lastFrameMs = timestamp;

      game.elapsedMs += dtMs;
      game.spawnAccMs += dtMs;

      if (game.spawnAccMs >= SPAWN_INTERVAL_MS) {
        game.spawnAccMs = 0;
        game.orbs.push({
          id: ++game.nextId,
          x: 10 + Math.random() * 80,
          y: -6,
          speed: 0.042 + Math.random() * 0.022, // % height per ms
          type: pickType(),
        });
      }

      const nextOrbs = [];
      let scoredThisFrame = false;

      for (const orb of game.orbs) {
        const updatedY = orb.y + orb.speed * dtMs;
        const inBasketBand = updatedY >= 76 && updatedY <= 92;
        const hitsBasket = inBasketBand && Math.abs(orb.x - game.basket) <= 12;

        if (hitsBasket) {
          game.combo += 1;
          const mult = game.combo >= 4 ? 2 : 1;
          const gained = POINTS[orb.type] * mult;
          game.score += gained;
          game.caught += 1;
          scoredThisFrame = true;

          game.popups.push({
            id: ++game.nextId,
            x: orb.x,
            y: 74,
            label: mult > 1 ? `+${gained} 2X!` : `+${gained}`,
            boosted: mult > 1,
            createdAt: timestamp,
          });
        } else if (updatedY < 104) {
          nextOrbs.push({ ...orb, y: updatedY });
        } else {
          // Missed collectible resets combo
          game.combo = 0;
        }
      }

      game.orbs = nextOrbs;
      game.popups = game.popups.filter((p) => timestamp - p.createdAt < 620);

      setOrbs(nextOrbs);
      setPopups(game.popups);
      setScore(game.score);
      setCaught(game.caught);
      setCombo(game.combo);

      if (scoredThisFrame) {
        setCatchPulse(true);
        window.setTimeout(() => setCatchPulse(false), 120);
      }

      const secsLeft = Math.max(0, Math.ceil((DURATION_SEC * 1000 - game.elapsedMs) / 1000));
      setSeconds(secsLeft);

      if (game.elapsedMs >= DURATION_SEC * 1000 && !game.completed) {
        game.completed = true;
        const finalScore = game.score;
        const beatBest = finalScore > 0 && finalScore > bestScore;
        if (beatBest) setBestScore(finalScore);
        setIsNewBest(beatBest);
        setMode("result");
        const rewards = computeDemoRewards(finalScore);
        onRoundComplete?.({
          score: finalScore,
          caught: game.caught,
          earnedXp: rewards.xp,
          earnedVes: rewards.ves,
        });
        return;
      }

      rafId = window.requestAnimationFrame(stepFrame);
    };

    rafId = window.requestAnimationFrame(stepFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mode, moveBasket, bestScore, onRoundComplete]);

  const handlePointer = (event) => {
    if (mode !== "playing" || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    moveBasket(((event.clientX - rect.left) / rect.width) * 100);
  };

  const handlePointerDown = (event) => {
    if (mode !== "playing") return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    handlePointer(event);
  };

  const { xp: demoXp, ves: demoVes } = computeDemoRewards(score);

  const shellContent = (
    <div className={styles.shell}>
      <div className={styles.topbar}>
        <span className={styles.topTitle}>
          <Magnet size={16} /> XP CATCHER
        </span>

        <div className={styles.headingActions}>
          <span className={`${styles.timerPill} ${seconds <= 5 && mode === "playing" ? styles.timerUrgent : ""}`}>
            <Clock3 size={14} /> 00:{String(seconds).padStart(2, "0")}
          </span>
          <button
            type="button"
            className={styles.expandBtn}
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Exit expanded arcade view" : "Expand XP Catcher"}
          >
            {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {mode === "ready" && <GameStart bestScore={bestScore} onStart={start} />}

      {mode === "playing" && (
        <GamePlay
          arenaRef={arenaRef}
          orbs={orbs}
          popups={popups}
          basket={basket}
          catchPulse={catchPulse}
          score={score}
          caught={caught}
          combo={combo}
          multiplier={multiplier}
          seconds={seconds}
          demoVesPreview={demoVes}
          onPointerMove={handlePointer}
          onPointerDown={handlePointerDown}
          onMoveLeft={() => moveBasket(live.current.basket - 11)}
          onMoveRight={() => moveBasket(live.current.basket + 11)}
        />
      )}

      {mode === "result" && (
        <GameResult
          score={score}
          caught={caught}
          isNewBest={isNewBest}
          demoXp={demoXp}
          demoVes={demoVes}
          currentLevel={currentLevel}
          nextLevel={nextLevel}
          currentXp={currentXp}
          targetXp={targetXp}
          onPlayAgain={start}
          onBackToDashboard={() => {
            setExpanded(false);
            setMode("ready");
            onBackToDashboard?.();
          }}
        />
      )}

      <p className={styles.footnote}>
        <Sparkles size={13} /> Local prototype mini-game · Demo XP updates session preview only
      </p>
    </div>
  );

  return (
    <section className={styles.section} id="xp-catcher" aria-labelledby="xp-catcher-heading">
      <div className={styles.heading}>
        <div>
          <p className={styles.kicker}>PLAY &amp; EARN · SKILL CHALLENGE</p>
          <h2 id="xp-catcher-heading">XP Catcher</h2>
          <p>Catch falling XP orbs, VE coins, and gems in 18 seconds to boost your progress.</p>
        </div>
        <button
          className={styles.rulesBtn}
          type="button"
          onClick={() => setRulesOpen((v) => !v)}
          aria-expanded={rulesOpen}
        >
          <Info size={16} />
          <span>Rules</span>
        </button>
      </div>

      {rulesOpen && (
        <div className={styles.rulesPanel}>
          <strong>How to play XP Catcher</strong>
          <div className={styles.rulesGrid}>
            <p>
              <b>Objective:</b> Collect falling XP orbs (10 pts), VE coins (5 pts), and Gems (15
              pts) before the 18s timer ends.
            </p>
            <p>
              <b>Controls:</b> Drag/move pointer across the arena, tap Move buttons, or press ← / →
              (or A / D).
            </p>
            <p>
              <b>Combo Multiplier:</b> Catch 4 items consecutively without missing to activate a 2X
              score multiplier.
            </p>
            <p>
              <b>Demo Rewards &amp; Eligibility:</b> Score 40+ for +20 XP / +5 VEs; 100+ for +30 XP
              / +12 VEs. Unlimited prototype replays; no live backend crediting.
            </p>
          </div>
        </div>
      )}

      {expanded ? (
        <div
          className={styles.shellModalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="XP Catcher expanded arcade"
        >
          {shellContent}
        </div>
      ) : (
        shellContent
      )}
    </section>
  );
}

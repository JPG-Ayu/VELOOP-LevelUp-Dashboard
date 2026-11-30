import { ArrowLeft, ArrowRight, Rocket } from "lucide-react";
import { VeloopCoinIcon } from "../../common/RewardArtwork";
import styles from "../Game.module.css";

/**
 * Active XP Catcher playfield with glowing collectibles, 3D woven basket,
 * floating hit popups, and responsive HUD.
 */
export function GamePlay({
  arenaRef,
  orbs,
  popups,
  basket,
  catchPulse,
  score,
  caught,
  combo,
  multiplier,
  seconds,
  demoVesPreview,
  onPointerMove,
  onPointerDown,
  onMoveLeft,
  onMoveRight,
}) {
  return (
    <div className={styles.playWrap}>
      <div className={styles.playSubhead}>
        <span>Catch XP orbs &amp; coins</span>
        <small>Score high for better demo rewards!</small>
      </div>

      <div
        ref={arenaRef}
        className={styles.arena}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        aria-label="XP Catcher playfield. Move pointer, drag, or use arrow keys to catch falling collectibles."
      >
        <div className={styles.arenaStars} aria-hidden="true" />
        <div
          className={styles.basketSpotlight}
          style={{ left: `${basket}%` }}
          aria-hidden="true"
        />

        {/* Falling Collectibles */}
        {orbs.map((orb) => (
          <span
            key={orb.id}
            className={`${styles.collectible} ${styles[orb.type]}`}
            style={{ left: `${orb.x}%`, top: `${orb.y}%` }}
            aria-hidden="true"
          >
            {orb.type === "xp" ? "XP" : orb.type === "ve" ? "V" : "◆"}
          </span>
        ))}

        {/* Floating Catch Popups */}
        {popups.map((popup) => (
          <span
            key={popup.id}
            className={`${styles.hitPopup} ${popup.boosted ? styles.hitPopupBoost : ""}`}
            style={{ left: `${popup.x}%`, top: `${popup.y}%` }}
            aria-hidden="true"
          >
            {popup.label}
          </span>
        ))}

        {/* 3D Golden Woven Basket */}
        <div
          className={`${styles.basket} ${catchPulse ? styles.basketCatch : ""}`}
          style={{ left: `${basket}%` }}
          aria-hidden="true"
        >
          <span className={styles.basketRim} />
          <span className={styles.basketBody} />
        </div>

        <span className={styles.arenaHint}>
          {combo >= 2 ? `COMBO ×${combo}` : "MOVE TO CATCH"}
        </span>
      </div>

      {/* Live HUD matching Page 33 Screen 2 */}
      <div className={styles.hudPanel}>
        <div className={styles.hudMainScore}>
          <small>YOUR SCORE</small>
          <strong className="tabularNums">{score}</strong>
        </div>

        <div className={styles.hudBadges}>
          <span className={styles.hudChip}>
            <VeloopCoinIcon size={18} />
            <strong className="tabularNums">+{demoVesPreview} VEs</strong>
          </span>
          <span
            className={`${styles.hudChip} ${
              multiplier > 1 ? styles.hudChipActive : ""
            }`}
          >
            <Rocket size={15} />
            <strong>{multiplier}X Multiplier</strong>
          </span>
          <span className={styles.hudMeta}>
            Collected: <b className="tabularNums">{caught}</b> ·{" "}
            <b className="tabularNums">{seconds}s</b> left
          </span>
        </div>
      </div>

      {/* Accessible Mobile / Keyboard Helper Controls */}
      <div className={styles.controls}>
        <button
          type="button"
          onPointerDown={onMoveLeft}
          onClick={onMoveLeft}
          aria-label="Move basket left"
        >
          <ArrowLeft size={18} /> Move Left
        </button>
        <span className={styles.controlsHint}>Drag or use ← → keys</span>
        <button
          type="button"
          onPointerDown={onMoveRight}
          onClick={onMoveRight}
          aria-label="Move basket right"
        >
          Move Right <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

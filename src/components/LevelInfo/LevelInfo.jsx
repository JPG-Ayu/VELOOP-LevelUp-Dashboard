import { useState } from "react";
import { Info, X } from "lucide-react";
import styles from "./LevelInfo.module.css";

/**
 * Transparent [i] information button + expandable inline/popover note.
 */
export function LevelInfo({ label, title, description }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerActive : ""}`}
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Info size={16} />
      </button>

      {open && (
        <div className={styles.popover} role="note">
          <div className={styles.popoverHead}>
            <strong>{title}</strong>
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Close info"
              onClick={() => setOpen(false)}
            >
              <X size={14} />
            </button>
          </div>
          <p>{description}</p>
        </div>
      )}
    </div>
  );
}

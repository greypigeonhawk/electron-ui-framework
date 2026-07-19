import styles from "./EditArea.module.css";

export function TerminalPlaceholder() {
  return (
    <div className={styles.terminal}>
      <div className={styles.line}>
        <span className={styles.prompt}>$</span>
        <span className={styles.cursor} />
      </div>
    </div>
  );
}

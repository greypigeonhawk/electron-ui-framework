import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "../../i18n/useTranslation";
import styles from "./Header.module.css";

export function Header() {
  const t = useTranslation();
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    window.electronAPI?.isWindowMaximized().then(setIsMaximized);
    const cleanup = window.electronAPI?.onMaximizeChange((maximized) => {
      setIsMaximized(maximized);
    });
    return cleanup;
  }, []);

  const handleMinimize = useCallback(() => {
    window.electronAPI?.minimizeWindow();
  }, []);

  const handleMaximize = useCallback(() => {
    window.electronAPI?.maximizeWindow();
  }, []);

  const handleClose = useCallback(() => {
    window.electronAPI?.closeWindow();
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.windowButtons}>
        <button
          className={`${styles.windowButton} ${styles.close}`}
          onClick={handleClose}
          title="Close"
          aria-label="Close"
        />
        <button
          className={`${styles.windowButton} ${styles.minimize}`}
          onClick={handleMinimize}
          title="Minimize"
          aria-label="Minimize"
        />
        <button
          className={`${styles.windowButton} ${styles.maximize}`}
          onClick={handleMaximize}
          title={isMaximized ? "Restore" : "Maximize"}
          aria-label={isMaximized ? "Restore" : "Maximize"}
        />
      </div>
      <div className={styles.title}>{t("settingsTitle")}</div>
      <div className={styles.actions} />
    </header>
  );
}

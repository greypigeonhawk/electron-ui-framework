import { useLayoutStore } from "../../state/useLayoutStore";
import { useTranslation } from "../../i18n/useTranslation";
import type { LeftbarItemId } from "../../../shared/types";
import styles from "./Leftbar.module.css";

const menuItems: { id: LeftbarItemId; labelKey: string }[] = [
  { id: "general", labelKey: "general" },
  { id: "appearance", labelKey: "appearance" },
  { id: "proxy", labelKey: "proxy" },
];

export function Leftbar() {
  const t = useTranslation();
  const activeItem = useLayoutStore((s) => s.activeLeftbarItem);
  const setActiveItem = useLayoutStore((s) => s.setActiveLeftbarItem);

  return (
    <div className={styles.leftbar}>
      <div className={styles.title}>{t("settings")}</div>
      <div className={styles.menuList}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`${styles.menuItem} ${activeItem === item.id ? styles.active : ""}`}
            onClick={() => setActiveItem(item.id)}
          >
            {t(item.labelKey)}
          </button>
        ))}
      </div>
    </div>
  );
}

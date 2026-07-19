import { Tooltip } from "antd";
import { SettingOutlined } from "@ant-design/icons";
import { useLayoutStore } from "../../state/useLayoutStore";
import { useTranslation } from "../../i18n/useTranslation";
import styles from "./Navbar.module.css";

export function Navbar() {
  const t = useTranslation();
  const activeNavbarItem = useLayoutStore((s) => s.activeNavbarItem);
  const setActiveNavbarItem = useLayoutStore((s) => s.setActiveNavbarItem);

  const isActive = (id: string) => activeNavbarItem === id;

  return (
    <nav className={styles.navbar}>
      <Tooltip title={t("settings")} placement="right">
        <button
          className={`${styles.navItem} ${isActive("settings") ? styles.active : ""}`}
          onClick={() => setActiveNavbarItem("settings")}
        >
          <SettingOutlined />
        </button>
      </Tooltip>
    </nav>
  );
}

import { AppearanceToolbar } from "../components/AppearanceToolbar";
import { ThemeManagerCard } from "../cards/ThemeManagerCard";
import { ThemePresetCard } from "../cards/ThemePresetCard";
import { WindowCard } from "../cards/WindowCard";
import { GlobalColorsCard } from "../cards/GlobalColorsCard";
import { BackgroundCard } from "../cards/BackgroundCard";
import { RegionStylesCard } from "../cards/RegionStylesCard";
import styles from "./AppearancePanel.module.css";

export function AppearancePanel() {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <AppearanceToolbar />
      </div>
      <ThemeManagerCard />
      <div className={styles.cards}>
        <ThemePresetCard />
        <WindowCard />
        <GlobalColorsCard />
        <BackgroundCard />
        <RegionStylesCard />
      </div>
    </div>
  );
}

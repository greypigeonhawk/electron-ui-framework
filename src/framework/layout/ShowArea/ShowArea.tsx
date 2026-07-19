import { useLayoutStore } from "../../state/useLayoutStore";

import { GeneralSettingsPage } from "../../../features/settings/pages/GeneralSettingsPage";
import { AppearanceSettingsPage } from "../../../features/settings/pages/AppearanceSettingsPage";
import { ProxySettingsPage } from "../../../features/settings/pages/ProxySettingsPage";

import styles from "./ShowArea.module.css";

const pageMap: Record<string, React.FC> = {
  general: GeneralSettingsPage,
  appearance: AppearanceSettingsPage,
  proxy: ProxySettingsPage,
};

export function ShowArea() {
  const activeLeftbarItem = useLayoutStore((s) => s.activeLeftbarItem);
  const PageComponent = pageMap[activeLeftbarItem];

  return (
    <div className={styles.showArea}>
      {PageComponent ? <PageComponent /> : null}
    </div>
  );
}

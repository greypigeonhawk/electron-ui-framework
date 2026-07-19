import { useCallback } from "react";
import { Splitter } from "antd";
import { useLayoutStore } from "../../state/useLayoutStore";
import { ShowArea } from "../ShowArea";
import { TerminalPlaceholder } from "../EditArea";
import styles from "./CenterBar.module.css";

export function CenterBar() {
  const setEditAreaCollapsed = useLayoutStore((s) => s.setEditAreaCollapsed);
  const showAreaRatio = useLayoutStore((s) => s.showAreaRatio);
  const setShowAreaRatio = useLayoutStore((s) => s.setShowAreaRatio);

  const handleResize = useCallback(
    (sizes: number[]) => {
      if (sizes[1] > 0) {
        setShowAreaRatio(sizes[0] / (sizes[0] + sizes[1]));
      }
    },
    [setShowAreaRatio]
  );

  const handleCollapse = useCallback(
    (collapsed: boolean[]) => {
      setEditAreaCollapsed(collapsed[1]);
    },
    [setEditAreaCollapsed]
  );

  return (
    <div className={styles.centerBar}>
      <Splitter
        layout="vertical"
        onResize={handleResize}
        onCollapse={handleCollapse}
      >
        <Splitter.Panel defaultSize={`${showAreaRatio * 100}%`} min={100}>
          <ShowArea />
        </Splitter.Panel>
        <Splitter.Panel
          collapsible={{ start: true }}
          defaultSize={`${(1 - showAreaRatio) * 100}%`}
          min={60}
        >
          <div className={styles.editAreaWrapper}>
            <TerminalPlaceholder />
          </div>
        </Splitter.Panel>
      </Splitter>
    </div>
  );
}

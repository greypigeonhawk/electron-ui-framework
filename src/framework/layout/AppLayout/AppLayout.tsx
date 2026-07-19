import { useCallback } from "react";
import { Splitter } from "antd";
import { useLayoutStore } from "../../state/useLayoutStore";
import { Header } from "../Header";
import { Navbar } from "../Navbar";
import { Leftbar } from "../Leftbar";
import { CenterBar } from "../CenterBar";
import { Rightbar } from "../Rightbar";
import { Footer } from "../Footer";
import styles from "./AppLayout.module.css";

export function AppLayout() {
  const leftbarWidth = useLayoutStore((s) => s.leftbarWidth);
  const rightbarWidth = useLayoutStore((s) => s.rightbarWidth);
  const setLeftbarWidth = useLayoutStore((s) => s.setLeftbarWidth);
  const setRightbarWidth = useLayoutStore((s) => s.setRightbarWidth);
  const setLeftbarCollapsed = useLayoutStore((s) => s.setLeftbarCollapsed);
  const setRightbarCollapsed = useLayoutStore((s) => s.setRightbarCollapsed);

  const handleResize = useCallback(
    (sizes: number[]) => {
      if (sizes[0] > 0) setLeftbarWidth(sizes[0]);
      if (sizes[2] > 0) setRightbarWidth(sizes[2]);
    },
    [setLeftbarWidth, setRightbarWidth]
  );

  const handleCollapse = useCallback(
    (collapsed: boolean[]) => {
      setLeftbarCollapsed(collapsed[0]);
      setRightbarCollapsed(collapsed[2]);
    },
    [setLeftbarCollapsed, setRightbarCollapsed]
  );

  return (
    <div className={styles.appLayout}>
      <Header />
      <div className={styles.body}>
        <Navbar />
        <Splitter
          style={{ flex: 1, minWidth: 0 }}
          onResize={handleResize}
          onCollapse={handleCollapse}
        >
          <Splitter.Panel
            collapsible={{ end: true }}
            defaultSize={leftbarWidth}
            min={160}
            max={420}
          >
            <Leftbar />
          </Splitter.Panel>
          <Splitter.Panel>
            <CenterBar />
          </Splitter.Panel>
          <Splitter.Panel
            collapsible={{ start: true }}
            defaultSize={rightbarWidth}
            min={180}
            max={480}
          >
            <Rightbar />
          </Splitter.Panel>
        </Splitter>
      </div>
      <Footer />
    </div>
  );
}

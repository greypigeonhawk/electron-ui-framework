import { useCallback, useRef } from "react";
import styles from "./Resizer.module.css";

interface ResizerProps {
  direction: "vertical" | "horizontal";
  onResize: (delta: number) => void;
  onResizeEnd?: () => void;
}

export function Resizer({ direction, onResize, onResizeEnd }: ResizerProps) {
  const draggingRef = useRef(false);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      draggingRef.current = true;
      const startPos = direction === "vertical" ? e.clientX : e.clientY;

      const handlePointerMove = (ev: PointerEvent) => {
        if (!draggingRef.current) return;
        const currentPos =
          direction === "vertical" ? ev.clientX : ev.clientY;
        onResize(currentPos - startPos);
      };

      const handlePointerUp = () => {
        draggingRef.current = false;
        document.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerup", handlePointerUp);
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
        onResizeEnd?.();
      };

      document.addEventListener("pointermove", handlePointerMove);
      document.addEventListener("pointerup", handlePointerUp);
      document.body.style.userSelect = "none";
      document.body.style.cursor =
        direction === "vertical" ? "col-resize" : "row-resize";
    },
    [direction, onResize, onResizeEnd]
  );

  const className =
    direction === "vertical" ? styles.vertical : styles.horizontal;

  return (
    <div
      className={className}
      onPointerDown={handlePointerDown}
    />
  );
}

import { ColorPicker, Typography } from "antd";
import type { ColorValue } from "../types";
import styles from "./ColorField.module.css";

interface Props {
  label: string;
  value: ColorValue;
  onChange: (v: ColorValue) => void;
}

export function ColorField({ label, value, onChange }: Props) {
  return (
    <div className={styles.field}>
      <Typography.Text className={styles.label}>{label}</Typography.Text>
      <ColorPicker
        value={value.hex}
        onChange={(c) => onChange({ hex: c.toHexString(), alpha: value.alpha })}
        showText
        size="small"
      />
    </div>
  );
}

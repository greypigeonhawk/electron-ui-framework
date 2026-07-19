import { Slider, InputNumber, Typography } from "antd";
import styles from "./SliderNumberField.module.css";

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}

export function SliderNumberField({ label, value, min, max, step = 1, unit, onChange }: Props) {
  return (
    <div className={styles.field}>
      <Typography.Text className={styles.label}>{label}</Typography.Text>
      <div className={styles.controls}>
        <Slider
          className={styles.slider}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={onChange}
        />
        <InputNumber
          className={styles.input}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(v) => { if (v !== null) onChange(v); }}
          size="small"
        />
        {unit && <Typography.Text className={styles.unit}>{unit}</Typography.Text>}
      </div>
    </div>
  );
}


import styles from "./RetentionVisual.module.css";

const LAYERS = [
  "tone1",
  "tone2",
  "tone3",
  "tone4",
  "tone5",
  "tone6",
];

export function RetentionVisual() {
  return (
    <div
      className={`${styles.visual} ${styles.retention}`}
      role="img"
      aria-label="Animation géométrique de rétention respiratoire"
    >
      <div className={styles.layerStack} aria-hidden="true">
        {LAYERS.map((color) => (
          <div
            key={color}
            className={`${styles.layer} ${styles[color]}`}
          />
        ))}
      </div>
    </div>
  );
}

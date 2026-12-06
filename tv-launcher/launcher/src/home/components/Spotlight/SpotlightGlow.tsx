import type { HomeEnvironment } from "../../types";

import styles from "./Spotlight.module.css";
import { useSpotlightFocus } from "./spotlightFocus";

export const SpotlightGlow = ({ env }: { env: HomeEnvironment }) => {
  const { colour } = useSpotlightFocus(env);
  return (
    <div class={styles.glow} aria-hidden="true" data-spotlight-glow>
      <div class={styles.glowColour} style={{ backgroundColor: colour }} />
      <div class={styles.glowShade} />
    </div>
  );
};

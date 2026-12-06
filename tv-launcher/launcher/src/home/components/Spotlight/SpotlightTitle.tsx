import type { HomeEnvironment } from "../../types";

import styles from "./Spotlight.module.css";
import { useSpotlightFocus } from "./spotlightFocus";

export const SpotlightTitle = ({ env }: { env: HomeEnvironment }) => {
  const { title } = useSpotlightFocus(env);
  return (
    <h1 class={styles.title} data-spotlight-title>
      {title}
    </h1>
  );
};

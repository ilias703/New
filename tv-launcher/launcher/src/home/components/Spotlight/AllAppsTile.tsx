import { LayoutGrid } from "lucide-preact";

import { useTranslation } from "../../../shared/i18n/useTranslation";
import { Icon } from "../../../shared/icons/Icon/Icon";
import { ALL_APPS_TILE_KEY } from "../../homeControls";
import type { HomeEnvironment } from "../../types";
import { HomeControl } from "../HomeControl/HomeControl";

import styles from "./Spotlight.module.css";

export const AllAppsTile = ({ env, registered }: { env: HomeEnvironment; registered: boolean }) => {
  const { t } = useTranslation();
  return (
    <HomeControl
      env={env}
      controlKey={ALL_APPS_TILE_KEY}
      className={styles.allApps}
      title={t("home.allApps")}
      registered={registered}
    >
      <Icon icon={LayoutGrid} class={styles.allAppsIcon} />
      <span class={styles.allAppsLabel}>{t("home.allApps")}</span>
    </HomeControl>
  );
};

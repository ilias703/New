import { LayoutGrid, Settings, TvMinimal } from "lucide-preact";

import { useStore, useStoreSelector } from "../../../shared/hooks/useStore";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { Icon } from "../../../shared/icons/Icon/Icon";
import { zonedDate } from "../../../shared/time/zonedDate";
import { useClock } from "../../../status/hooks/useClock";
import { NetworkStatus } from "../../../status/NetworkStatus/NetworkStatus";
import { INPUTS_SHORTCUT_KEY } from "../../homeControls";
import type { HomeEnvironment } from "../../types";
import { HomeControl } from "../HomeControl/HomeControl";

import styles from "./Spotlight.module.css";
import { formatLongDate, greetingKey } from "./spotlightFocus";

export const SpotlightHeader = ({ env }: { env: HomeEnvironment }) => {
  const { t, language } = useTranslation();
  const page = useStoreSelector(env.state, (state) => state.page);
  const active = useStoreSelector(env.state, (state) => state.active);
  const { inputs } = useStore(env.inventory);
  const settings = useStore(env.settings);
  const network = useStore(env.status.network);
  const clock = useClock(env.status.time, env.runtime.clock, settings);
  const now = zonedDate(clock.timestamp, "");
  const name = env.runtime.config.GREETING_NAME || "";
  const greeting = name ? t(greetingKey(now.getHours()), { name }) : "";
  return (
    <header class={styles.header} data-home-header data-spotlight-header aria-hidden={!active}>
      <div class={styles.welcome}>
        {greeting && <div class={styles.greeting}>{greeting}</div>}
        <div class={styles.clockRow}>
          {settings.showTime && <span class={styles.time}>{clock.text}</span>}
          {settings.showDate && <span class={styles.date}>{formatLongDate(now, language)}</span>}
        </div>
      </div>
      <div class={styles.actions}>
        {page === "apps" ? (
          <HomeControl env={env} controlKey="home-tab" className={styles.pill} title={t("home.home")}>
            {t("home.home")}
          </HomeControl>
        ) : (
          <HomeControl
            env={env}
            controlKey={INPUTS_SHORTCUT_KEY}
            className={styles.pill}
            title={t("home.inputs")}
            registered={inputs.length > 0}
          >
            <Icon icon={TvMinimal} class={styles.pillIcon} />
            {t("home.inputs")}
          </HomeControl>
        )}
        <HomeControl
          env={env}
          id="apps-tab"
          controlKey="apps-tab"
          className={styles.pill}
          title={t("home.allApps")}
          pressed={page === "apps"}
        >
          <Icon icon={LayoutGrid} class={styles.pillIcon} />
          {t("home.allApps")}
        </HomeControl>
        {network.visible && (
          <span class={styles.round}>
            <NetworkStatus status={env.status} />
          </span>
        )}
        <HomeControl
          env={env}
          id="gear"
          controlKey="gear"
          className={styles.round}
          preserveSelection
          title={t("common.settings")}
        >
          <Icon icon={Settings} />
        </HomeControl>
      </div>
    </header>
  );
};

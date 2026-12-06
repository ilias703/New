import { useRef } from "preact/hooks";

import { useStore, useStoreSelector } from "../../../shared/hooks/useStore";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { ALL_APPS_TILE_KEY } from "../../homeControls";
import type { HomeEnvironment } from "../../types";

// Brand tints for the glow behind Home, matched by app name prefix.
const BRAND_COLOURS: readonly (readonly [string, string])[] = [
  ["netflix", "#e50914"],
  ["youtube", "#ff0000"],
  ["prime video", "#1a98ff"],
  ["amazon", "#1a98ff"],
  ["joyn", "#ff2e7e"],
  ["ard", "#2a6fdb"],
  ["zdf", "#fa7d19"],
  ["disney", "#1f50ff"],
  ["apple tv", "#8a8f98"],
  ["spotify", "#1ed760"],
  ["dazn", "#f2ff1a"],
  ["rtl", "#e4003a"],
  ["waipu", "#ffcc00"],
  ["arte", "#fa481c"],
];
const DEFAULT_GLOW = "#6a4cff";

export const brandColour = (name: string) => {
  const lower = name.toLowerCase();
  const match = BRAND_COLOURS.find(([prefix]) => lower.startsWith(prefix));
  return match ? match[1] : DEFAULT_GLOW;
};

export const greetingKey = (hour: number) => {
  if (hour >= 5 && hour < 11) {
    return "home.greetingMorning" as const;
  }
  if (hour >= 11 && hour < 18) {
    return "home.greetingDay" as const;
  }
  return "home.greetingEvening" as const;
};

export const formatLongDate = (date: Date, language: string) => {
  try {
    return new Intl.DateTimeFormat(language, { weekday: "long", day: "numeric", month: "long" }).format(date);
  } catch (_error) {
    return date.toDateString();
  }
};

// The focused item's name, kept while focus is in the header so the title does not flicker.
export const useSpotlightFocus = (env: HomeEnvironment) => {
  const { t } = useTranslation();
  const selected = useStoreSelector(env.state, (state) => state.selected);
  const { apps, items, inputs } = useStore(env.inventory);
  const last = useRef({ title: "", colour: DEFAULT_GLOW });
  let next: { title: string; colour: string } | null = null;
  if (selected.startsWith("app:")) {
    const app = apps.find((candidate) => candidate.id === selected.slice(4));
    if (app) {
      const title = env.describe(app).title;
      next = { title, colour: brandColour(app.name) };
    }
  } else if (selected.startsWith("continue:")) {
    const item = items.find((candidate) => candidate.key === selected.slice(9));
    if (item) {
      next = { title: item.title, colour: brandColour(item.sourceName) };
    }
  } else if (selected.startsWith("input:")) {
    const input = inputs.find((source) => "input:" + source.type + ":" + source.number === selected);
    if (input) {
      next = { title: env.runtime.inputs.label(input), colour: DEFAULT_GLOW };
    }
  } else if (selected === ALL_APPS_TILE_KEY) {
    next = { title: t("home.allApps"), colour: DEFAULT_GLOW };
  }
  if (next) {
    last.current = next;
  }
  return last.current;
};

import type { HomeLayoutSectionsProps, HomeLayoutView } from "../types";

import styles from "./SpotlightLayout.module.css";

const SpotlightSections = ({ definition, sections, lead }: HomeLayoutSectionsProps) => (
  <>
    {[...definition.main, ...definition.belowFold]
      .filter((section) => sections[section].visible)
      .map((section, index) => (
        <div key={section} class={styles.rail} data-home-scroll-anchor data-spotlight-rail={section}>
          {index === 0 && lead}
          {sections[section].content}
        </div>
      ))}
  </>
);

export const spotlightLayout: HomeLayoutView = {
  Sections: SpotlightSections,
  rootClass: styles.home,
  showProgrammeDetails: true,
};

/*
  szatomi for Vue 3.
  Import the styles once, then use the components one by one or register them all:

    import { createApp } from "vue";
    import Szatomi from "szatomi-vue";
    createApp(App).use(Szatomi).mount("#app");
*/
import type { App } from "vue";

// Styles, in order: icon fonts, tokens (with the fonts), then the shared base.
// Each component carries its own styles in its .vue file.
import "./styles/icons/fluent.css";
import "./styles/tokens.css";
import "./styles/base.css";

import SzIcon from "./components/SzIcon.vue";
import SzGlyph from "./components/SzGlyph.vue";
import SzAsciiField from "./components/SzAsciiField.vue";
import SzScramble from "./components/SzScramble.vue";
import SzButton from "./components/SzButton.vue";
import SzKbd from "./components/SzKbd.vue";
import SzName from "./components/SzName.vue";
import SzThemeToggle from "./components/SzThemeToggle.vue";
import SzPrompt from "./components/SzPrompt.vue";
import SzCodeBlock from "./components/SzCodeBlock.vue";
import SzInput from "./components/SzInput.vue";
import SzTextarea from "./components/SzTextarea.vue";
import SzSelect from "./components/SzSelect.vue";
import SzCheckbox from "./components/SzCheckbox.vue";
import SzRadioGroup from "./components/SzRadioGroup.vue";
import SzSwitch from "./components/SzSwitch.vue";
import SzToggle from "./components/SzToggle.vue";
import SzNavBar from "./components/SzNavBar.vue";
import SzTabs from "./components/SzTabs.vue";
import SzBreadcrumbs from "./components/SzBreadcrumbs.vue";
import SzPagination from "./components/SzPagination.vue";
import SzMenu from "./components/SzMenu.vue";
import SzPanel from "./components/SzPanel.vue";
import SzTag from "./components/SzTag.vue";
import SzList from "./components/SzList.vue";
import SzListRow from "./components/SzListRow.vue";
import SzTable from "./components/SzTable.vue";
import SzKeyValue from "./components/SzKeyValue.vue";
import SzAccordion from "./components/SzAccordion.vue";
import SzStatusLine from "./components/SzStatusLine.vue";
import SzToastRegion from "./components/SzToastRegion.vue";
import SzProgress from "./components/SzProgress.vue";
import SzSpinner from "./components/SzSpinner.vue";
import SzEmptyState from "./components/SzEmptyState.vue";
import SzTooltip from "./components/SzTooltip.vue";
import SzModal from "./components/SzModal.vue";

export {
  SzIcon,
  SzGlyph,
  SzAsciiField,
  SzScramble,
  SzButton,
  SzKbd,
  SzName,
  SzThemeToggle,
  SzPrompt,
  SzCodeBlock,
  SzInput,
  SzTextarea,
  SzSelect,
  SzCheckbox,
  SzRadioGroup,
  SzSwitch,
  SzToggle,
  SzNavBar,
  SzTabs,
  SzBreadcrumbs,
  SzPagination,
  SzMenu,
  SzPanel,
  SzTag,
  SzList,
  SzListRow,
  SzTable,
  SzKeyValue,
  SzAccordion,
  SzStatusLine,
  SzToastRegion,
  SzProgress,
  SzSpinner,
  SzEmptyState,
  SzTooltip,
  SzModal,
};

export * from "./types";
export { setTheme, getTheme } from "./utils";

import { trackPress } from "./utils";
trackPress();

const components = {
  SzIcon,
  SzGlyph,
  SzAsciiField,
  SzScramble,
  SzButton,
  SzKbd,
  SzName,
  SzThemeToggle,
  SzPrompt,
  SzCodeBlock,
  SzInput,
  SzTextarea,
  SzSelect,
  SzCheckbox,
  SzRadioGroup,
  SzSwitch,
  SzToggle,
  SzNavBar,
  SzTabs,
  SzBreadcrumbs,
  SzPagination,
  SzMenu,
  SzPanel,
  SzTag,
  SzList,
  SzListRow,
  SzTable,
  SzKeyValue,
  SzAccordion,
  SzStatusLine,
  SzToastRegion,
  SzProgress,
  SzSpinner,
  SzEmptyState,
  SzTooltip,
  SzModal,
};

/** Registers every component globally under its Sz… name. */
export default {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component);
    }
  },
};

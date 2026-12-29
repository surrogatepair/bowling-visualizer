import { css } from "./css";
import { cls } from "./names";

export const topbarCss = css`
.${cls.topbar} {
  margin-bottom: var(--topbar-margin-bottom);
}

.${cls.tabRow} {
  display: flex;
  align-items: flex-end;
  gap: var(--tab-row-gap);
  margin-bottom: var(--tab-row-margin-bottom);
  border-bottom: var(--tab-row-border-bottom);
  reading-flow: flex-visual;
}

.${cls.tabs} {
  display: flex;
  align-items: flex-end;
  gap: var(--tabs-gap);
}

.${cls.tab} {
  background: transparent;
  border: 0;
  padding: var(--tab-padding);
  font: inherit;
  font-size: var(--tab-font-size);
  color: var(--ink-subtle);
  cursor: pointer;
}

.${cls.tab}:hover {
  background: var(--border-subtle);
  color: var(--ink);
}

.${cls.tab}[aria-selected="true"] {
  background: var(--surface);
  color: var(--ink);
  border: var(--tab-selected-border);
  border-bottom-color: var(--surface);
  margin-bottom: var(--tab-selected-margin-bottom);
  font-weight: var(--tab-selected-font-weight);
}

.${cls.topbarToggles} {
  display: flex;
  align-items: center;
  gap: var(--topbar-toggles-gap);
  margin-left: auto;
  align-self: center;
  padding-bottom: var(--topbar-toggles-padding-bottom);
}

.${cls.toggleGroup} {
  display: inline-flex;
  align-items: center;
  gap: var(--toggle-group-gap);
}

.${cls.toggleLabel} {
  font-size: var(--toggle-label-font-size);
  font-weight: var(--toggle-label-font-weight);
  color: var(--ink-subtle);
  white-space: nowrap;
}

.${cls.segToggle} {
  display: inline-flex;
  border: var(--seg-toggle-border);
}

.${cls.segButton} {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: var(--seg-button-size);
  height: var(--seg-button-size);
  padding: 0;
  background: transparent;
  border: 0;
  font: inherit;
  line-height: var(--seg-button-line-height);
  color: var(--ink-subtle);
  cursor: pointer;
}

.${cls.segButtonIcon} {
  width: var(--seg-button-size);
  font-size: var(--seg-button-icon-font-size);
}

.${cls.segButtonText} {
  padding: var(--seg-button-text-padding);
  font-size: var(--seg-button-text-font-size);
}

.${cls.segButton} + .${cls.segButton} {
  border-left: var(--seg-button-seg-button-border-left);
}

.${cls.segButton}:not([aria-pressed="true"]):hover {
  background: var(--border-subtle);
  color: var(--ink);
}

.${cls.segButton}[aria-pressed="true"] {
  background: var(--border);
  color: var(--ink);
  font-weight: var(--seg-button-aria-pressed-true-font-weight);
}

.${cls.tab}:focus-visible, .${cls.segButton}:focus-visible, .${cls.sampleButton}:focus-visible, .${cls.copyLink}:focus-visible, .${cls.inputClear}:focus-visible {
  outline: var(--control-focus-outline);
  outline-offset: var(--control-focus-outline-offset);
}

.${cls.segButton}:focus-visible {
  position: relative;
  z-index: 1;
}
`;

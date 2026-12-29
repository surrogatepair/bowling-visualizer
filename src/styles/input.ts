import { css } from "./css";
import { cls } from "./names";

export const inputCss = css`
.${cls.inputRow} {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--input-row-gap);
}

.${cls.inputWrap} {
  position: relative;
  flex: 1;
  display: flex;
}

.${cls.inputRow} textarea {
  flex: 1;
  min-width: 0;
  height: var(--roll-input-height);
  padding: var(--roll-input-padding);
  border: var(--roll-input-border);
  font-size: var(--roll-input-font-size);
  font-family: inherit;
  line-height: var(--roll-input-line-height);
  background: var(--surface);
  color: var(--ink);
  font-variant-numeric: inherit;
  resize: none;
  white-space: pre;
  overflow-x: auto;
}

.${cls.inputRow} textarea.${cls.isComparing} {
  height: var(--comparison-input-height);
}

.${cls.inputRow} textarea:focus {
  outline: none;
  border-color: var(--ink);
  box-shadow: var(--roll-input-focus-box-shadow);
}

.${cls.inputClear} {
  position: absolute;
  top: var(--input-clear-top);
  right: var(--input-clear-right);
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--input-clear-size);
  height: var(--input-clear-size);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--border-subtle);
  color: var(--ink);
  font: inherit;
  font-size: var(--input-clear-font-size);
  line-height: var(--input-clear-line-height);
  cursor: pointer;
}

.${cls.inputClear}:hover {
  background: var(--border);
  color: var(--ink);
}

.${cls.copyLink} {
  flex: 0 0 auto;
  padding: var(--copy-link-padding);
  border: var(--copy-link-border);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: var(--copy-link-font-size);
  cursor: pointer;
  white-space: nowrap;
}

.${cls.copyLink}:hover {
  background: var(--border-subtle);
}

.${cls.copyLink}:active {
  background: var(--border);
}

.${cls.copyLink}.${cls.copied} {
  background: var(--ink);
  color: var(--surface);
  border-color: var(--ink);
}

.${cls.sampleRow} {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sample-row-gap);
  margin-top: var(--sample-row-margin-top);
}

.${cls.sampleRow}[hidden] {
  display: none;
}

.${cls.sampleButton} {
  padding: var(--sample-button-padding);
  border: var(--sample-button-border);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: var(--sample-button-font-size);
  cursor: pointer;
}

.${cls.sampleButton}:hover {
  background: var(--border-subtle);
  border-color: var(--ink);
  color: var(--ink);
}

.${cls.sampleButton}:active {
  background: var(--border-subtle);
}

.${cls.compareToggle} {
  margin-left: auto;
}

.${cls.presetChip}[aria-pressed="true"] {
  background: var(--border);
  border-color: var(--ink);
  color: var(--ink);
  font-weight: var(--preset-chip-aria-pressed-true-font-weight);
}

.${cls.status} {
  margin: var(--status-margin);
  min-height: var(--status-min-height);
  width: 100%;
  max-width: var(--score-sheet-max-width);
  font-size: var(--status-font-size);
  color: var(--ink);
  overflow-x: visible;
}
`;

/**
 * The static application shell: tabs, toggles, the roll input, sample buttons and the
 * empty containers the views are rendered into.
 */
import { SCORING_RULES, type ScoringRule } from "../../core/scoring/graph/types";
import { COMPARISON_PRESETS } from "../../presentation/app/comparison";
import { SAMPLES } from "../../presentation/app/samples";
import { APP_TITLE, RULE_TITLE } from "../../presentation/presentation/labels";
import { NOTATIONS, type Notation } from "../../presentation/presentation/score_sheet";
import { el, type ElementSpec } from "../../presentation/render/chart";
import { classes, cls, ids } from "../../styles/names";
import { createElement } from "./dom";

export type ViewLayout = "vertical" | "horizontal";

export const VIEW_LAYOUTS: readonly ViewLayout[] = ["vertical", "horizontal"];

const NOTATION_BUTTONS: Record<Notation, { glyph: string; title: string; label: string }> = {
  mark: { glyph: "◢", title: "Strikes and spares as Japanese-style figures", label: "Figure notation" },
  text: { glyph: "X/", title: "Strikes and spares as text (X, /)", label: "Text notation" },
};

const LAYOUT_BUTTONS: Record<ViewLayout, { glyph: string; title: string; label: string }> = {
  vertical: { glyph: "⬓", title: "Stack the overall and per-frame views vertically", label: "Stacked layout" },
  horizontal: { glyph: "◨", title: "Place the overall and per-frame views side by side", label: "Side-by-side layout" },
};

/** Handles to the parts of the shell the controller works with. */
export interface Shell {
  readonly root: HTMLElement;
  readonly tabs: ReadonlyMap<ScoringRule, HTMLButtonElement>;
  readonly notationButtons: ReadonlyMap<Notation, HTMLButtonElement>;
  readonly layoutButtons: ReadonlyMap<ViewLayout, HTMLButtonElement>;
  readonly input: HTMLTextAreaElement;
  readonly clearButton: HTMLButtonElement;
  readonly copyButton: HTMLButtonElement;
  readonly sampleRow: HTMLElement;
  readonly sampleButtons: ReadonlyMap<string, HTMLButtonElement>;
  readonly compareButton: HTMLButtonElement;
  readonly presetRow: HTMLElement;
  readonly presetButtons: ReadonlyMap<string, HTMLButtonElement>;
  readonly exitCompareButton: HTMLButtonElement;
  readonly status: HTMLElement;
  readonly liveRegion: HTMLElement;
  readonly views: HTMLElement;
  readonly graphHost: HTMLElement;
  readonly framesHost: HTMLElement;
}

function button(className: string, attrs: ReadonlyArray<readonly [string, string]>, text: string): ElementSpec {
  return el("button", [["type", "button"], ["class", className], ...attrs], [text]);
}

function toggleGroup(caption: string, groupLabel: string, buttons: readonly ElementSpec[]): ElementSpec {
  return el("div", [["class", cls.toggleGroup]], [
    el("span", [["class", cls.toggleLabel], ["aria-hidden", "true"]], [caption]),
    el("div", [["class", cls.segToggle], ["role", "group"], ["aria-label", groupLabel]], buttons),
  ]);
}

function shellSpec(): ElementSpec[] {
  const tabs = SCORING_RULES.map((rule) =>
    button(cls.tab, [["data-view", rule], ["role", "tab"], ["aria-controls", ids.views], ["aria-selected", "false"], ["tabindex", "-1"]], `${RULE_TITLE[rule]} scoring`),
  );
  const notation = NOTATIONS.map((value) => {
    const info = NOTATION_BUTTONS[value];
    return button(classes(cls.segButton, cls.segButtonText), [["data-notation", value], ["title", info.title], ["aria-label", info.label], ["aria-pressed", "false"], ["tabindex", "-1"]], info.glyph);
  });
  const layout = VIEW_LAYOUTS.map((value) => {
    const info = LAYOUT_BUTTONS[value];
    return button(classes(cls.segButton, cls.segButtonIcon), [["data-layout", value], ["title", info.title], ["aria-label", info.label], ["aria-pressed", "false"], ["tabindex", "-1"]], info.glyph);
  });

  const header = el("header", [["class", cls.topbar]], [
    el("h1", [["class", cls.visuallyHidden]], [APP_TITLE]),
    el("div", [["class", cls.tabRow]], [
      el("div", [["class", cls.tabs], ["role", "tablist"], ["aria-label", "Scoring rule"]], tabs),
      el("div", [["class", cls.topbarToggles]], [
        toggleGroup("Notation", "Roll notation", notation),
        toggleGroup("Layout", "View layout", layout),
      ]),
    ]),
    el("div", [["class", cls.inputRow]], [
      el("div", [["class", cls.inputWrap]], [
        el("textarea", [
          ["id", ids.rollsInput],
          ["wrap", "off"],
          ["spellcheck", "false"],
          ["autocomplete", "off"],
          ["autocapitalize", "characters"],
          ["placeholder", "Enter pins knocked down. e.g. X 5/ 9-"],
          ["aria-label", "Rolls"],
        ]),
        button(cls.inputClear, [["title", "Clear"], ["aria-label", "Clear rolls"]], "×"),
      ]),
      button(cls.copyLink, [["id", ids.copyLink], ["title", "Copy the current URL"]], "Copy URL"),
    ]),
    el("div", [["class", cls.sampleRow]], [
      ...SAMPLES.map((sample) => button(cls.sampleButton, [["data-sample", sample.id]], sample.label)),
      button(classes(cls.sampleButton, cls.compareToggle), [["title", "Overlay multiple games; each input line is one game"]], "Compare"),
    ]),
    el("div", [["class", classes(cls.sampleRow, cls.presetRow)], ["hidden", ""]], [
      ...COMPARISON_PRESETS.map((preset) => button(classes(cls.sampleButton, cls.presetChip), [["data-preset", preset.id], ["aria-pressed", "false"]], preset.label)),
      button(classes(cls.sampleButton, cls.compareToggle), [["title", "Return to single-game input"]], "Exit comparison"),
    ]),
    el("div", [["class", cls.status], ["id", ids.status]]),
    el("div", [["class", cls.visuallyHidden], ["aria-live", "polite"]]),
  ]);

  const views = el("div", [["class", cls.views], ["id", ids.views], ["role", "tabpanel"], ["aria-label", "Score state diagrams"]], [
    el("div", [["id", ids.graph]]),
    el("div", [["id", ids.frames]]),
  ]);
  return [header, views];
}

function indexButtons<K extends string>(root: ParentNode, attribute: string): Map<K, HTMLButtonElement> {
  const map = new Map<K, HTMLButtonElement>();
  root.querySelectorAll<HTMLButtonElement>(`button[${attribute}]`).forEach((node) => {
    map.set(node.getAttribute(attribute) as K, node);
  });
  return map;
}

/** Builds the shell inside `root`, replacing whatever was there. */
export function mountShell(doc: Document, root: HTMLElement): Shell {
  root.replaceChildren(...shellSpec().map((spec) => createElement(doc, spec)));
  const need = <T extends Element>(selector: string): T => {
    const found = root.querySelector<T>(selector);
    if (!found) throw new Error(`missing presentation binding: ${selector}`);
    return found;
  };
  // The preset row is a sample row too; the plain one is the row that is not.
  const presetRow = `.${cls.presetRow}`;
  const sampleRow = `.${cls.sampleRow}:not(${presetRow})`;
  return {
    root,
    tabs: indexButtons<ScoringRule>(root, "data-view"),
    notationButtons: indexButtons<Notation>(root, "data-notation"),
    layoutButtons: indexButtons<ViewLayout>(root, "data-layout"),
    input: need<HTMLTextAreaElement>(`#${ids.rollsInput}`),
    clearButton: need<HTMLButtonElement>(`.${cls.inputClear}`),
    copyButton: need<HTMLButtonElement>(`#${ids.copyLink}`),
    sampleRow: need<HTMLElement>(sampleRow),
    sampleButtons: indexButtons<string>(root, "data-sample"),
    compareButton: need<HTMLButtonElement>(`${sampleRow} .${cls.compareToggle}`),
    presetRow: need<HTMLElement>(presetRow),
    presetButtons: indexButtons<string>(root, "data-preset"),
    exitCompareButton: need<HTMLButtonElement>(`${presetRow} .${cls.compareToggle}`),
    status: need<HTMLElement>(`#${ids.status}`),
    liveRegion: need<HTMLElement>("[aria-live]"),
    views: need<HTMLElement>(`#${ids.views}`),
    graphHost: need<HTMLElement>(`#${ids.graph}`),
    framesHost: need<HTMLElement>(`#${ids.frames}`),
  };
}

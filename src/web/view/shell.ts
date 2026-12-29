/**
 * The static application shell: tabs, toggles, the roll input, sample buttons and the
 * empty containers the views are rendered into.
 */
import { SCORING_RULES, type ScoringRule } from "../../core/scoring/graph/types";
import { COMPARISON_PRESETS } from "../../presentation/app/comparison";
import { SAMPLES } from "../../presentation/app/samples";
import { APP_TITLE, RULE_TITLE } from "../../presentation/presentation/labels";
import { NOTATIONS, type Notation } from "../../presentation/presentation/score_sheet";
import { classes, el, type ElementSpec } from "../../presentation/render/chart";
import * as input from "../../presentation/render/styles/input.css";
import * as page from "../../presentation/render/styles/page.css";
import * as sheet from "../../presentation/render/styles/score_sheet.css";
import * as topbar from "../../presentation/render/styles/topbar.css";
import * as views from "../../presentation/render/styles/views.css";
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

/** Ids of the elements that are looked up, or that other elements refer to. */
const ID = {
  rollsInput: "rolls-input",
  copyLink: "copy-link",
  status: "status",
  views: "views",
  graph: "graph",
  frames: "frames",
} as const;

/** Class that tells the row of presets from the row of samples; both are sample rows. */
const PRESET_ROW = "preset-row";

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
  return el("div", [["class", topbar.toggleGroup]], [
    el("span", [["class", topbar.toggleLabel], ["aria-hidden", "true"]], [caption]),
    el("div", [["class", topbar.segToggle], ["role", "group"], ["aria-label", groupLabel]], buttons),
  ]);
}

function shellSpec(): ElementSpec[] {
  const tabs = SCORING_RULES.map((rule) =>
    button(topbar.tab, [["data-view", rule], ["role", "tab"], ["aria-controls", ID.views], ["aria-selected", "false"], ["tabindex", "-1"]], `${RULE_TITLE[rule]} scoring`),
  );
  const notation = NOTATIONS.map((value) => {
    const info = NOTATION_BUTTONS[value];
    return button(classes(topbar.segButton, topbar.segButtonKind.text), [["data-notation", value], ["title", info.title], ["aria-label", info.label], ["aria-pressed", "false"], ["tabindex", "-1"]], info.glyph);
  });
  const layout = VIEW_LAYOUTS.map((value) => {
    const info = LAYOUT_BUTTONS[value];
    return button(classes(topbar.segButton, topbar.segButtonKind.icon), [["data-layout", value], ["title", info.title], ["aria-label", info.label], ["aria-pressed", "false"], ["tabindex", "-1"]], info.glyph);
  });

  const header = el("header", [["class", topbar.topbar]], [
    el("h1", [["class", page.visuallyHidden]], [APP_TITLE]),
    el("div", [["class", topbar.tabRow]], [
      el("div", [["class", topbar.tabs], ["role", "tablist"], ["aria-label", "Scoring rule"]], tabs),
      el("div", [["class", topbar.toggles]], [
        toggleGroup("Notation", "Roll notation", notation),
        toggleGroup("Layout", "View layout", layout),
      ]),
    ]),
    el("div", [["class", input.inputRow]], [
      el("div", [["class", input.inputWrap]], [
        el("textarea", [
          ["id", ID.rollsInput],
          ["class", input.rollsInput],
          ["wrap", "off"],
          ["spellcheck", "false"],
          ["autocomplete", "off"],
          ["autocapitalize", "characters"],
          ["placeholder", "Enter pins knocked down. e.g. X 5/ 9-"],
          ["aria-label", "Rolls"],
        ]),
        button(input.clear, [["title", "Clear"], ["aria-label", "Clear rolls"]], "×"),
      ]),
      button(input.copyLink, [["id", ID.copyLink], ["title", "Copy the current URL"]], "Copy URL"),
    ]),
    el("div", [["class", input.sampleRow]], [
      ...SAMPLES.map((sample) => button(input.sampleButton, [["data-sample", sample.id]], sample.label)),
      button(classes(input.sampleButton, input.compareToggle), [["title", "Overlay multiple games; each input line is one game"]], "Compare"),
    ]),
    el("div", [["class", classes(input.sampleRow, PRESET_ROW)], ["hidden", ""]], [
      ...COMPARISON_PRESETS.map((preset) => button(classes(input.sampleButton, input.presetChip), [["data-preset", preset.id], ["aria-pressed", "false"]], preset.label)),
      button(classes(input.sampleButton, input.compareToggle), [["title", "Return to single-game input"]], "Exit comparison"),
    ]),
    el("div", [["class", sheet.host], ["id", ID.status]]),
    el("div", [["class", page.visuallyHidden], ["aria-live", "polite"]]),
  ]);

  const panel = el("div", [["class", views.views], ["id", ID.views], ["role", "tabpanel"], ["aria-label", "Score state diagrams"]], [
    el("div", [["id", ID.graph], ["class", views.graphView]]),
    el("div", [["id", ID.frames], ["class", views.framesView]]),
  ]);
  return [header, panel];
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
  const presetRow = `.${PRESET_ROW}`;
  const sampleRow = `.${input.sampleRow}:not(${presetRow})`;
  return {
    root,
    tabs: indexButtons<ScoringRule>(root, "data-view"),
    notationButtons: indexButtons<Notation>(root, "data-notation"),
    layoutButtons: indexButtons<ViewLayout>(root, "data-layout"),
    input: need<HTMLTextAreaElement>(`#${ID.rollsInput}`),
    clearButton: need<HTMLButtonElement>(`.${input.clear}`),
    copyButton: need<HTMLButtonElement>(`#${ID.copyLink}`),
    sampleRow: need<HTMLElement>(sampleRow),
    sampleButtons: indexButtons<string>(root, "data-sample"),
    compareButton: need<HTMLButtonElement>(`${sampleRow} .${input.compareToggle}`),
    presetRow: need<HTMLElement>(presetRow),
    presetButtons: indexButtons<string>(root, "data-preset"),
    exitCompareButton: need<HTMLButtonElement>(`${presetRow} .${input.compareToggle}`),
    status: need<HTMLElement>(`#${ID.status}`),
    liveRegion: need<HTMLElement>("[aria-live]"),
    views: need<HTMLElement>(`#${ID.views}`),
    graphHost: need<HTMLElement>(`#${ID.graph}`),
    framesHost: need<HTMLElement>(`#${ID.frames}`),
  };
}

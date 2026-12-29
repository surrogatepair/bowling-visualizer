/**
 * Names shared by the stylesheet and the code that builds the page: classes, element
 * ids and the custom properties that are set from code. Both sides take them from
 * here, so a name cannot be spelled differently in a rule and on an element.
 */
import type { Category } from "../core/scoring/graph/types";

/** Every class the app puts on an element. */
export const cls = {
  // Page
  appShell: "app-shell",
  visuallyHidden: "visually-hidden",
  clipboardBuffer: "clipboard-buffer",

  // Top bar
  topbar: "topbar",
  tabRow: "tab-row",
  tabs: "tabs",
  tab: "tab",
  topbarToggles: "topbar-toggles",
  toggleGroup: "toggle-group",
  toggleLabel: "toggle-label",
  segToggle: "seg-toggle",
  segButton: "seg-button",
  segButtonIcon: "seg-button--icon",
  segButtonText: "seg-button--text",

  // Input, buttons and status
  inputRow: "input-row",
  inputWrap: "input-wrap",
  isComparing: "is-comparing",
  inputClear: "input-clear",
  copyLink: "copy-link",
  copied: "copied",
  sampleRow: "sample-row",
  presetRow: "preset-row",
  sampleButton: "sample-button",
  presetChip: "preset-chip",
  compareToggle: "compare-toggle",
  status: "status",

  // Score sheet: structure
  scoreSheet: "score-sheet",
  scoreSheetEmpty: "score-sheet-empty",
  scoreSheetComparison: "score-sheet-comparison",
  scoreSceneRoot: "score-scene-root",
  scoreSheetHeaderRow: "score-sheet-header-row",
  scoreSheetRow: "score-sheet-row",
  sheetLayer: "sheet-layer",
  contentLayer: "content-layer",
  frameLabels: "frame-labels",
  rollValues: "roll-values",
  cumulativeScores: "cumulative-scores",
  totalScore: "total-score",
  errorMessage: "error-message",
  comparisonHighlights: "comparison-highlights",

  // Score sheet: grid and backgrounds
  scoreBackground: "score-background",
  scoreBackgroundSurface: "score-background--surface",
  scoreBackgroundLabel: "score-background--label",
  scoreBackgroundInvalid: "score-background--invalid",
  scoreGridLines: "score-grid-lines",
  scoreErrorPanel: "score-error-panel",
  scoreErrorFrame: "score-error-frame",
  scoreHighlightBottom: "score-highlight-bottom",
  scoreErrorHighlight: "score-error-highlight",

  // Score sheet: texts and marks
  scoreText: "score-text",
  scoreTextFrameLabel: "score-text--frame-label",
  scoreTextRoll: "score-text--roll",
  scoreTextCumulative: "score-text--cumulative",
  scoreTextTotalProvisional: "score-text--total-provisional",
  scoreTextTotalFinal: "score-text--total-final",
  scoreTextError: "score-text--error",
  scoreTextObscured: "score-text-obscured",
  scoreMark: "score-mark",
  scoreMarkStrike: "score-mark--strike",
  scoreMarkSpare: "score-mark--spare",

  // Views and tooltips
  views: "views",
  isHorizontal: "is-horizontal",
  responsiveSvgWrap: "responsive-svg-wrap",
  responsiveSvg: "responsive-svg",
  responsiveSvgAbsolute: "responsive-svg-absolute",
  responsiveSvgBlock: "responsive-svg-block",
  responsiveSvgSurface: "responsive-svg-surface",
  graphTooltip: "graph-tooltip",
  isVisible: "is-visible",
  graphTooltipTitle: "graph-tooltip-title",
  graphTooltipLabel: "graph-tooltip-label",
  hasTooltipTarget: "has-tooltip-target",

  // Charts: structure
  plot: "plot",
  plotLayer: "plot-layer",
  gridLayer: "grid-layer",
  textLayer: "text-layer",
  edges: "edges",
  nodes: "nodes",
  virtualNodes: "virtual-nodes",
  highlights: "highlights",
  highlight: "highlight",
  highlightColorGroup: "highlight-color-group",
  legends: "legends",
  row: "row",
  framePanel: "frame-panel",
  rowsBase: "rows-base",
  panelBackground: "panel-background",

  // Charts: axes, grid and labels
  axis: "axis",
  chartAxis: "chart-axis",
  panelAxis: "panel-axis",
  majorYGrid: "major-y-grid",
  plotFrame: "plot-frame",
  plotFrameTicks: "plot-frame-ticks",
  frameBrackets: "frame-brackets",
  frameBracket: "frame-bracket",
  frameBracketLabel: "frame-bracket-label",
  xAxisLabels: "x-axis-labels",
  yAxisLabels: "y-axis-labels",
  leftYLabels: "left-y-labels",
  rightYLabels: "right-y-labels",
  chartTitle: "chart-title",
  chartTitleCount: "chart-title-count",
  chartLegendMarker: "chart-legend-marker",
  chartLegendLabel: "chart-legend-label",

  // Charts: nodes and edges
  chartRoundStroke: "chart-round-stroke",
  chartNode: "chart-node",
  chartNodeEnd: "chart-node-end",
  chartNodeMid: "chart-node-mid",
  chartGhost: "chart-ghost",
  chartGhostInner: "chart-ghost-inner",
  graphMarker: "graph-marker",
  panelMarker: "panel-marker",
  panelSourceNode: "panel-source-node",
  panelEntryMarker: "panel-entry-marker",
  edgeRibbons: "edge-ribbons",
  graphEdges: "graph-edges",
  panelEdges: "panel-edges",

  // Charts: colour by bonus state
  categoryNoPending: "category-no_pending",
  categorySparePending: "category-spare_pending",
  categoryStrikePending: "category-strike_pending",
  categoryDoubleStrikePending: "category-double_strike_pending",
  categoryMidNoCarry: "category-mid_no_carry",
  categoryMidCarry: "category-mid_carry",

  // Charts: highlighted games
  chartHighlightLine: "chart-highlight-line",
  chartHighlightDot: "chart-highlight-dot",
  chartHighlightHalo: "chart-highlight-halo",
  chartComparisonRoot: "chart-comparison-root",
  chartComparisonColors: "chart-comparison-colors",
  chartComparisonSeries: "chart-comparison-series",
} as const;

/** A `class` attribute made of several names. */
export function classes(...names: readonly string[]): string {
  return names.join(" ");
}

/** Class of the group that holds one game's highlight on a frame panel; games count from 1. */
export function highlightSeriesClass(game: number): string {
  return `highlight-series-${game}`;
}

/** Class that colours a marker by the bonus state it stands for. */
export const categoryClass: Record<Category, string> = {
  no_pending: cls.categoryNoPending,
  spare_pending: cls.categorySparePending,
  strike_pending: cls.categoryStrikePending,
  double_strike_pending: cls.categoryDoubleStrikePending,
  mid_no_carry: cls.categoryMidNoCarry,
  mid_carry: cls.categoryMidCarry,
};

/** Class for the size of a node marker: larger at the end of a frame than inside one. */
export function nodeShapeClass(category: Category): string {
  return category === "mid_no_carry" || category === "mid_carry" ? cls.chartNodeMid : cls.chartNodeEnd;
}

/**
 * Classes of a node marker. `marker` says which chart it belongs to; the category
 * gives it its size and colour.
 */
export function nodeClasses(marker: string, category: Category): string {
  return classes(cls.chartRoundStroke, marker, cls.chartNode, nodeShapeClass(category), categoryClass[category]);
}

/** Ids of the elements that are looked up or styled individually. */
export const ids = {
  app: "app",
  rollsInput: "rolls-input",
  copyLink: "copy-link",
  status: "status",
  views: "views",
  graph: "graph",
  frames: "frames",
} as const;

/** Custom properties that code sets on elements and the stylesheet reads. */
export const vars = {
  /** Colour of a game's highlight and of its score sheet underline. */
  seriesColor: "--series-color",
  /** Width and height of a view's SVG in its own units, for the aspect ratio. */
  svgWidth: "--svg-width",
  svgHeight: "--svg-height",
  /** Tooltip position inside its view, in CSS pixels. */
  tooltipLeft: "--tooltip-left",
  tooltipTop: "--tooltip-top",
} as const;

/** The state graph and the frame panels. */
import { createVar, fallbackVar, globalStyle, style, styleVariants } from "@vanilla-extract/css";
import type { Category } from "../../../core/scoring/graph/types";
import { DEFAULT_SERIES_COLOR } from "./palette";
import { color, seriesColorVar } from "./theme.css";

const CATEGORY_COLOR: Record<Category, string> = {
  no_pending: "#0072b2",
  spare_pending: "#e69f00",
  strike_pending: "#cc79a7",
  double_strike_pending: "#009e73",
  mid_no_carry: "oklch(0.7 0.02 45)",
  mid_carry: "oklch(0.55 0.04 270)",
};

/** A pale version of a colour, for the ribbons that lead to states of that colour. */
function tint(base: string, chroma: number): string {
  return `oklch(from ${base} 0.9 min(c, ${chroma}) h)`;
}

const categoryColor = createVar();
const categoryTint = createVar();

/** Sets the colours of a bonus state for whatever is drawn in its name. */
export const category = styleVariants(CATEGORY_COLOR, (base, name) => ({
  vars: { [categoryColor]: base, [categoryTint]: tint(base, name === "no_pending" ? 0.02 : 0.05) },
}));

// Axes, grid and labels

export const majorGrid = style({ fill: "none", stroke: color.borderSubtle, strokeWidth: "1" });

const frameLine = { fill: "none", stroke: color.inkSubtle, strokeWidth: "1" };

export const plotFrame = style(frameLine);
export const plotFrameTicks = style(frameLine);

/** On the frame and ticks of a panel: drawn in the colour of the state the panel starts from. */
export const panelAxis = style({
  stroke: categoryColor,
  selectors: { [`&${plotFrame}`]: { strokeWidth: "2" } },
});

const bracket = { fill: "none", stroke: color.inkSubtle };

export const frameBrackets = style(bracket);
export const frameBracket = style(bracket);

export const title = style({ textAnchor: "middle", fill: color.ink, fontSize: "20px", fontWeight: "bold" });
export const titleCount = style({ fontWeight: "normal" });

const xLabel = { textAnchor: "middle", fill: color.ink, fontSize: "14px" } as const;

/** Groups of labels; the rules apply to the texts inside. */
export const xLabels = style({});
export const yLabels = style({});
export const leftYLabels = style({});
export const rightYLabels = style({});

globalStyle(`${xLabels} text`, xLabel);
export const bracketLabel = style(xLabel);

globalStyle(`${yLabels} text, ${leftYLabels} text, ${rightYLabels} text`, {
  textAnchor: "end",
  fill: color.ink,
  fontSize: "16px",
});
globalStyle(`${rightYLabels} text`, { textAnchor: "start" });

// Nodes and edges

/** Size of a node: larger at the end of a frame than inside one. */
export const nodeSize = styleVariants({ end: {}, mid: {} });

export const legendMarker = style({
  fill: categoryColor,
  selectors: { [`&${nodeSize.end}`]: { r: "7px" }, [`&${nodeSize.mid}`]: { r: "5px" } },
});

export const legendLabel = style({ fill: color.ink, fontSize: "14px" });

/** Marks the state a panel starts from. */
export const entryMarker = style({ fill: categoryColor });

/** A path that draws dots or lines with round ends. */
export const roundStroke = style({ fill: "none", strokeLinecap: "round" });

export const node = style({ stroke: categoryColor });

/** A state outside the panel or graph, drawn hollow: an outer ring with a `ghostInner` on top. */
export const ghost = style({ stroke: categoryColor });
export const ghostInner = style({ stroke: color.surface });

interface MarkerWidths {
  end: string;
  mid: string;
  ghost?: string;
  ghostInner?: string;
}

/** Stroke widths, which are the diameters of the dots, for one kind of marker. */
function markerWidths(widths: MarkerWidths) {
  return {
    selectors: {
      [`&${nodeSize.end}`]: { strokeWidth: widths.end },
      [`&${nodeSize.mid}`]: { strokeWidth: widths.mid },
      ...(widths.ghost && { [`&${ghost}`]: { strokeWidth: widths.ghost } }),
      ...(widths.ghostInner && { [`&${ghostInner}`]: { strokeWidth: widths.ghostInner } }),
    },
  };
}

export const graphMarker = style(markerWidths({ end: "4", mid: "2", ghost: "3", ghostInner: "1" }));
export const panelMarker = style(markerWidths({ end: "8", mid: "4", ghost: "6", ghostInner: "2" }));

/** The state a panel starts from, where the panel shows it as a node. */
export const sourceNode = style({ stroke: categoryColor, ...markerWidths({ end: "6", mid: "4" }) });

export const graphEdges = style({
  fill: "none",
  stroke: "oklch(0.9 0 0)",
  // Thin, because the state graph has almost 200,000 edge segments.
  strokeWidth: "0.5",
  strokeLinecap: "butt",
});

export const panelEdges = style({ fill: categoryTint, fillRule: "nonzero", stroke: "none" });

export const panelBackground = style({ fill: color.surface, stroke: "none" });

// Highlighted games

const highlightStroke = fallbackVar(seriesColorVar, DEFAULT_SERIES_COLOR);

export const highlightLine = style({ stroke: highlightStroke, strokeWidth: "4", strokeLinejoin: "round" });
export const highlightDot = style({ stroke: highlightStroke, strokeWidth: "10" });

/** On a line or dots drawn under the highlight in the colour of the ground, to set it off. */
export const highlightHalo = style({
  stroke: color.surface,
  strokeOpacity: "0.7",
  selectors: {
    [`&${highlightLine}`]: { strokeWidth: "7" },
    [`&${highlightDot}`]: { strokeWidth: "14" },
  },
});

/** While games are compared: the group of all highlights, the group that blends them, and one game. */
export const comparisonRoot = style({ isolation: "isolate" });
export const comparisonColors = style({ isolation: "isolate", mixBlendMode: "multiply" });
export const comparisonSeries = style({ opacity: 0.5 });

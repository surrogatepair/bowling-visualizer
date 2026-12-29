/** The two views with their SVGs, and the tooltip that follows the pointer over them. */
import { createVar, fallbackVar, style } from "@vanilla-extract/css";
import { propertyName } from "./property";
import { VIEWS_GAP, VIEW_WIDTH, color, fontFamily, lightGround } from "./theme.css";

export const views = style({ display: "flex", flexDirection: "column" });

/** On `views`: the two views side by side instead of stacked. */
export const horizontal = style({
  flexDirection: "row",
  alignItems: "flex-start",
  columnGap: `calc(100% * ${VIEWS_GAP} / (${VIEW_WIDTH} * 2 + ${VIEWS_GAP}))`,
});

const sideBySide = `${horizontal} > &`;
const column = { flex: "1 1 0", minWidth: 0 };

export const graphView = style({ selectors: { [sideBySide]: column } });

export const framesView = style({
  marginTop: `calc(100% * ${VIEWS_GAP} / ${VIEW_WIDTH})`,
  paddingTop: 0,
  selectors: { [sideBySide]: { ...column, marginTop: 0, paddingTop: 0, borderTop: 0 } },
});

const svgWidthVar = createVar("svgWidth");
const svgHeightVar = createVar("svgHeight");

/** Size of a view's SVG in its own units. Code sets both on the wrapper, for the aspect ratio. */
export const svgWidth = propertyName(svgWidthVar);
export const svgHeight = propertyName(svgHeightVar);

/** Wrapper of a view's SVG; the tooltip is placed and sized relative to it. */
export const svgWrap = style({
  ...lightGround,
  position: "relative",
  containerType: "inline-size",
  width: "100%",
  maxWidth: "100%",
  marginInline: "auto",
  aspectRatio: `${svgWidthVar} / ${svgHeightVar}`,
});

export const svg = style({ width: "100%", height: "100%" });
export const svgAbsolute = style({ position: "absolute", inset: 0 });
export const svgBlock = style({ display: "block" });
export const svgSurface = style({ background: color.surface });

/** On a view's SVG while the pointer is over something that has a tooltip. */
export const tooltipTarget = style({ cursor: "pointer" });

const tooltipLeftVar = createVar("tooltipLeft");
const tooltipTopVar = createVar("tooltipTop");

/** Position of the tooltip inside the wrapper, in CSS pixels. Code sets both on the tooltip. */
export const tooltipLeft = propertyName(tooltipLeftVar);
export const tooltipTop = propertyName(tooltipTopVar);

export const tooltip = style({
  position: "absolute",
  left: `calc(${fallbackVar(tooltipLeftVar, "0")} * 1px)`,
  top: `calc(${fallbackVar(tooltipTopVar, "0")} * 1px)`,
  pointerEvents: "none",
  visibility: "hidden",
  zIndex: 10,
  maxWidth: "48cqw",
  padding: "0.5cqw 1cqw",
  borderRadius: "0.5cqw",
  background: "oklch(0.2 0 0)",
  boxShadow: `0 1px 4px ${color.ink}`,
  color: color.surface,
  fontFamily,
  fontSize: "1cqw",
  lineHeight: 1.4,
  fontVariantNumeric: "initial",
});

export const tooltipVisible = style({ visibility: "visible" });
export const tooltipTitle = style({ marginBottom: "0.5cqw", fontWeight: 600 });
export const tooltipLabel = style({ opacity: 0.75 });

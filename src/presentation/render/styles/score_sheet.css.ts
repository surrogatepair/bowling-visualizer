/** The score sheet under the input. */
import { fallbackVar, style, styleVariants } from "@vanilla-extract/css";
import { color, seriesColorVar } from "./theme.css";

const MAX_WIDTH = "1000px";

/** The box that holds the sheet. */
export const host = style({
  margin: "8px auto 0",
  minHeight: "54px",
  width: "100%",
  maxWidth: MAX_WIDTH,
  fontSize: "12px",
  color: color.ink,
  overflowX: "visible",
});

export const sheet = style({
  display: "block",
  width: "100%",
  maxWidth: MAX_WIDTH,
  height: "auto",
  margin: "0 auto",
  overflow: "visible",
  transition: "opacity 0.15s ease",
});

/** On the sheet while there is no game to show. */
export const empty = style({ opacity: 0.5 });

/** The layer with everything written into the boxes. */
export const content = style({ fontFamily: "inherit", textAnchor: "middle" });

/** The rolls of a game: texts, or drawn marks that take their colour from here. */
export const rolls = style({ fill: color.ink });

export const text = style({
  fill: color.ink,
  fontSize: "16px",
  fontWeight: 400,
  dominantBaseline: "central",
});

const total = { fontSize: "32px", fontWeight: 700 };

/** What a text shows. */
export const textKind = styleVariants({
  frameLabel: { fill: color.inkSubtle },
  roll: { fontSize: "28px", fontWeight: 700 },
  cumulative: {},
  totalProvisional: { ...total, fill: color.border },
  totalFinal: total,
  error: { fill: color.surface, fontSize: "14px", fontWeight: 600 },
});

/** On a text that lies under an error message. */
export const obscured = style({ fill: "transparent" });

export const background = styleVariants({
  surface: { fill: color.surface },
  label: { fill: color.bg },
  invalid: { fill: color.danger },
});

const gridLine = { fill: "none", stroke: color.border, strokeWidth: "1" };
const squareEnds = { strokeLinecap: "square", strokeLinejoin: "miter", pointerEvents: "none" } as const;

export const gridLines = style({ ...gridLine, ...squareEnds });

/** The band that carries an error message, and the frame around it. */
export const errorPanel = style({ fill: color.danger, stroke: "none" });
export const errorFrame = style(gridLine);

/** The line under a compared game, in the colour of the game. */
const underline = { fill: "none", stroke: fallbackVar(seriesColorVar, color.border), strokeWidth: "2" };

export const highlightBottom = style({ ...underline, ...squareEnds });
export const errorHighlight = style(underline);

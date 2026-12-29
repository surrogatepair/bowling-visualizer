/** The page around the application, and helpers that hide elements from view. */
import { globalStyle, style } from "@vanilla-extract/css";
import { VIEWS_GAP, VIEW_WIDTH, color, fontFamily } from "./theme.css";
import { horizontal } from "./views.css";

globalStyle(":root", {
  fontFamily,
  fontVariantNumeric: "tabular-nums",
  color: color.ink,
  background: color.bg,
});

globalStyle("body", {
  margin: 0,
  padding: "16px",
  fontFamily,
  "@media": { "(max-width: 640px)": { padding: "8px" } },
});

globalStyle("svg, svg text", { fontFamily });

export const app = style({
  maxWidth: `${VIEW_WIDTH}px`,
  margin: "0 auto",
  fontFamily,
  selectors: { [`&:has(${horizontal})`]: { maxWidth: `${VIEW_WIDTH * 2 + VIEWS_GAP}px` } },
});

/** Present for screen readers, invisible on screen. */
export const visuallyHidden = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  margin: "-1px",
  padding: 0,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  border: 0,
});

/** The off-screen text field that the fallback for copying selects from. */
export const clipboardBuffer = style({ position: "fixed", opacity: 0 });

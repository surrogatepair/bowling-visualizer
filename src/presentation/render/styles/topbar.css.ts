/** Tabs for the scoring rule and the toggles next to them. */
import { style, styleVariants } from "@vanilla-extract/css";
import { color, focusRing, hairline } from "./theme.css";

/** Below this width the toggles get a row of their own above the tabs. */
const NARROW = "(max-width: 520px)";

export const topbar = style({ marginBottom: "12px" });

export const tabRow = style({
  display: "flex",
  alignItems: "flex-end",
  gap: "2px",
  marginBottom: "10px",
  borderBottom: hairline,
  readingFlow: "flex-visual",
  "@media": { [NARROW]: { flexWrap: "wrap" } },
});

export const tabs = style({ display: "flex", alignItems: "flex-end", gap: "2px" });

export const tab = style({
  background: "transparent",
  border: 0,
  padding: "6px 14px",
  font: "inherit",
  fontSize: "13px",
  color: color.inkSubtle,
  cursor: "pointer",
  selectors: {
    "&:hover": { background: color.borderSubtle, color: color.ink },
    '&[aria-selected="true"]': {
      background: color.surface,
      color: color.ink,
      border: hairline,
      borderBottomColor: color.surface,
      // Covers the line under the tab row.
      marginBottom: "-1px",
      fontWeight: 600,
    },
    "&:focus-visible": focusRing,
  },
});

export const toggles = style({
  display: "flex",
  alignItems: "center",
  gap: "16px",
  marginLeft: "auto",
  alignSelf: "center",
  paddingBottom: "4px",
  "@media": {
    [NARROW]: {
      order: -1,
      width: "100%",
      marginLeft: 0,
      marginBottom: "8px",
      paddingBottom: 0,
      justifyContent: "flex-end",
    },
  },
});

export const toggleGroup = style({ display: "inline-flex", alignItems: "center", gap: "6px" });

export const toggleLabel = style({
  fontSize: "11px",
  fontWeight: 600,
  color: color.inkSubtle,
  whiteSpace: "nowrap",
});

export const segToggle = style({ display: "inline-flex", border: hairline });

const SEG_BUTTON_SIZE = "28px";

export const segButton = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: SEG_BUTTON_SIZE,
  height: SEG_BUTTON_SIZE,
  padding: 0,
  background: "transparent",
  border: 0,
  font: "inherit",
  lineHeight: 1,
  color: color.inkSubtle,
  cursor: "pointer",
  selectors: {
    "& + &": { borderLeft: hairline },
    '&:not([aria-pressed="true"]):hover': { background: color.borderSubtle, color: color.ink },
    '&[aria-pressed="true"]': { background: color.border, color: color.ink, fontWeight: 600 },
    // Raised, so the outline is not covered by the neighbouring button.
    "&:focus-visible": { ...focusRing, position: "relative", zIndex: 1 },
  },
});

/** What a segment shows: a single glyph in a square, or a short text. */
export const segButtonKind = styleVariants({
  icon: { width: SEG_BUTTON_SIZE, fontSize: "16px" },
  text: { padding: "0 5px", fontSize: "15px" },
});

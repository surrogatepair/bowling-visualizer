/** The roll input with its buttons, and the rows of samples and comparison presets. */
import { style } from "@vanilla-extract/css";
import { color, focusRing, hairline } from "./theme.css";

/**
 * Touch screens. iOS zooms the page in when an input with text smaller than 16px gets
 * focus, and a 20px button is hard to hit with a finger.
 */
const TOUCH = "(pointer: coarse)";

export const inputRow = style({ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "10px" });

export const inputWrap = style({ position: "relative", flex: 1, display: "flex" });

/** On the roll input while several games are compared: one line per game. */
export const comparing = style({});

export const rollsInput = style({
  flex: 1,
  minWidth: 0,
  height: "1lh",
  padding: "8px 32px 8px 10px",
  border: hairline,
  fontSize: "14px",
  fontFamily: "inherit",
  lineHeight: 1.4,
  background: color.surface,
  color: color.ink,
  fontVariantNumeric: "inherit",
  resize: "none",
  whiteSpace: "pre",
  overflowX: "auto",
  selectors: {
    [`&${comparing}`]: { height: "8lh" },
    "&:focus": { outline: "none", borderColor: color.ink, boxShadow: `0 0 0 3px ${color.border}` },
  },
  "@media": { [TOUCH]: { padding: "8px 40px 8px 10px", fontSize: "16px" } },
});

export const clear = style({
  position: "absolute",
  top: "8px",
  right: "6px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "20px",
  height: "20px",
  padding: 0,
  border: 0,
  borderRadius: "50%",
  background: color.borderSubtle,
  color: color.ink,
  font: "inherit",
  fontSize: "14px",
  lineHeight: 1,
  cursor: "pointer",
  selectors: {
    "&:hover": { background: color.border, color: color.ink },
    "&:focus-visible": focusRing,
  },
  "@media": { [TOUCH]: { top: "6px", width: "28px", height: "28px", fontSize: "16px" } },
});

/** On the copy button for a moment after the URL has been copied. */
export const copied = style({});

export const copyLink = style({
  flex: "0 0 auto",
  padding: "9px 12px",
  border: hairline,
  background: color.surface,
  color: color.ink,
  font: "inherit",
  fontSize: "12px",
  cursor: "pointer",
  whiteSpace: "nowrap",
  selectors: {
    "&:hover": { background: color.borderSubtle },
    "&:active": { background: color.border },
    [`&${copied}`]: { background: color.ink, color: color.surface, borderColor: color.ink },
    "&:focus-visible": focusRing,
  },
});

export const sampleRow = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  marginTop: "8px",
  selectors: { "&[hidden]": { display: "none" } },
});

export const sampleButton = style({
  padding: "5px 9px",
  border: hairline,
  background: color.surface,
  color: color.ink,
  font: "inherit",
  fontSize: "12px",
  cursor: "pointer",
  selectors: {
    "&:hover": { background: color.borderSubtle, borderColor: color.ink, color: color.ink },
    "&:active": { background: color.borderSubtle },
    "&:focus-visible": focusRing,
  },
});

/** The button at the end of a row that enters or leaves comparison. */
export const compareToggle = style({ marginLeft: "auto" });

/** A preset button; pressed while its games are in the input. */
export const presetChip = style({
  selectors: {
    '&[aria-pressed="true"]': {
      background: color.border,
      borderColor: color.ink,
      color: color.ink,
      fontWeight: 600,
    },
  },
});

/**
 * Colours, the typeface and the few measures that more than one part of the page uses.
 *
 * The colours that differ between the light and the dark theme are custom properties.
 * The state graph and the frame panels are drawn for a white ground, so their container
 * takes the light values again (`lightGround`); the dark theme changes the page around
 * them and the score sheet.
 */
import { assignVars, createThemeContract, createVar, globalStyle } from "@vanilla-extract/css";
import { propertyName } from "./property";

export const color = createThemeContract({
  ink: null,
  inkSubtle: null,
  border: null,
  borderSubtle: null,
  bg: null,
  surface: null,
  danger: null,
});

const light = {
  ink: "oklch(0 0 0)",
  inkSubtle: "oklch(0.5 0 0)",
  border: "oklch(0.8 0 0)",
  borderSubtle: "oklch(0.95 0 0)",
  bg: "oklch(0.98 0 0)",
  surface: "oklch(1 0 0)",
  danger: "oklch(0.5 0.2 25)",
};

const dark: typeof light = {
  ink: "oklch(0.96 0 0)",
  inkSubtle: "oklch(0.7 0 0)",
  border: "oklch(0.42 0 0)",
  borderSubtle: "oklch(0.3 0 0)",
  bg: "oklch(0.17 0 0)",
  surface: "oklch(0.23 0 0)",
  danger: "oklch(0.68 0.19 25)",
};

globalStyle(":root", {
  colorScheme: "light dark",
  vars: assignVars(color, light),
  "@media": { "(prefers-color-scheme: dark)": { vars: assignVars(color, dark) } },
});

/** Declarations that give a part of the page the light colours whatever the theme. */
export const lightGround = { colorScheme: "light", vars: assignVars(color, light) };

/**
 * Colour of one highlighted game: a custom property that code sets on the elements that
 * draw the game. Styles read `seriesColorVar`; `seriesColor` is the name of the property.
 */
export const seriesColorVar = createVar("seriesColor");
export const seriesColor = propertyName(seriesColorVar);

export const fontFamily = '"Google Sans Flex", sans-serif';

/** Width of one view at full size and the gap between two views side by side, in CSS pixels. */
export const VIEW_WIDTH = 1440;
export const VIEWS_GAP = 20;

/** The thin line around and between controls. */
export const hairline = `1px solid ${color.border}`;

/** Outline of a control that has keyboard focus. */
export const focusRing = { outline: `2px solid ${color.ink}`, outlineOffset: "1px" };

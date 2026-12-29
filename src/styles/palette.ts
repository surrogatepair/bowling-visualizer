/** Colours that the code needs as values, for the input and the URL, not only for painting. */

/** Colour of a highlighted game that has none of its own. */
export const DEFAULT_SERIES_COLOR = "#dc2626";

/** Colours of the games that the comparison presets add. */
export const PRESET_COLOR = {
  spareStart: "#e5179a",
  strikeStart: "#11a8d4",
  perfect: "#f59e0b",
  allSpare: "#16a34a",
  allOpen: "#7c3aed",
  tapBand: "#7dd3fc",
  tapFirst: "#15803d",
  tapTenth: "#ea580c",
  tap299: DEFAULT_SERIES_COLOR,
} as const;

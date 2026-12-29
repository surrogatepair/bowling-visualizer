import { describe, expect, it } from "vitest";
import { COMPARISON_PRESETS } from "../src/presentation/app/comparison";
import { parseHexColor } from "../src/presentation/app/hex_color";
import { DEFAULT_SERIES_COLOR, PRESET_COLOR } from "../src/presentation/render/styles/palette";

describe("palette", () => {
  it("holds six-digit lower-case hex colours, as the input and the URL need them", () => {
    for (const color of [DEFAULT_SERIES_COLOR, ...Object.values(PRESET_COLOR)]) expect(parseHexColor(color)).toBe(color);
  });

  it("colours every preset game", () => {
    const colors = new Set<string>(Object.values(PRESET_COLOR));
    for (const preset of COMPARISON_PRESETS) for (const game of preset.games) expect(colors.has(game.color), preset.id).toBe(true);
  });
});

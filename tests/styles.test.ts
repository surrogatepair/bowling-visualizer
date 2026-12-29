import { describe, expect, it } from "vitest";
import { COMPARISON_PRESETS } from "../src/presentation/app/comparison";
import { parseHexColor } from "../src/presentation/app/hex_color";
import { stylesheet } from "../src/styles";
import { cls, ids } from "../src/styles/names";
import { DEFAULT_SERIES_COLOR, PRESET_COLOR } from "../src/styles/palette";

const css = stylesheet();

describe("shared names", () => {
  it("are unique", () => {
    const names = Object.values(cls);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(Object.values(ids)).size).toBe(Object.values(ids).length);
  });

  it("are the only classes and ids the stylesheet selects", () => {
    // Selectors stand before a "{" or a ","; declarations are indented and end in ";".
    const selectors = css.split("\n").filter((line) => /[{,]\s*$/.test(line) && !line.trimStart().startsWith("@"));
    const classes = selectors.flatMap((line) => [...line.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((match) => match[1]!));
    const selectedIds = selectors.flatMap((line) => [...line.matchAll(/#([A-Za-z_][\w-]*)/g)].map((match) => match[1]!));
    expect(classes.length).toBeGreaterThan(100);
    expect(classes.filter((name) => !(Object.values(cls) as string[]).includes(name))).toEqual([]);
    expect(selectedIds.filter((name) => !(Object.values(ids) as string[]).includes(name))).toEqual([]);
  });
});

describe("stylesheet", () => {
  it("is complete text, with every name filled in", () => {
    expect(css).not.toContain("${");
    expect(css).not.toContain("undefined");
    expect(css.split("{").length).toBe(css.split("}").length);
  });

  it("paints highlights in the default colour", () => {
    expect(css).toContain(`--chart-highlight: ${DEFAULT_SERIES_COLOR};`);
  });
});

describe("palette", () => {
  it("holds six-digit lower-case hex colours, as the input and the URL need them", () => {
    for (const color of [DEFAULT_SERIES_COLOR, ...Object.values(PRESET_COLOR)]) expect(parseHexColor(color)).toBe(color);
  });

  it("colours every preset game", () => {
    const colors = new Set<string>(Object.values(PRESET_COLOR));
    for (const preset of COMPARISON_PRESETS) for (const game of preset.games) expect(colors.has(game.color), preset.id).toBe(true);
  });
});

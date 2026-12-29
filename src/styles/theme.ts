import { css } from "./css";
import { cls } from "./names";
import { DEFAULT_SERIES_COLOR } from "./palette";

export const themeCss = css`
/*
 * The palette. The state graph and the frame panels are drawn for a white ground, so
 * their container always gets the light values; the dark theme below changes the page
 * around them and the score sheet.
 */
:root,
.${cls.responsiveSvgWrap} {
  --ink: oklch(0 0 0);
  --tooltip-bg: oklch(0.2 0 0);
  --ink-subtle: oklch(0.5 0 0);
  --border: oklch(0.8 0 0);
  --chart-edge: oklch(0.9 0 0);
  --border-subtle: oklch(0.95 0 0);
  --bg: oklch(0.98 0 0);
  --surface: oklch(1 0 0);

  --danger: oklch(0.5 0.2 25);

  --chart-highlight: ${DEFAULT_SERIES_COLOR};

  --cat-no-pending: #0072b2;
  --cat-spare-pending: #e69f00;
  --cat-strike-pending: #cc79a7;
  --cat-double-strike-pending: #009e73;
  --cat-mid-no-carry: oklch(0.7 0.02 45);
  --cat-mid-carry: oklch(0.55 0.04 270);
  --chart-edge-no-pending: oklch(from var(--cat-no-pending) 0.9 min(c, 0.02) h);
  --chart-edge-spare-pending: oklch(from var(--cat-spare-pending) 0.9 min(c, 0.05) h);
  --chart-edge-strike-pending: oklch(from var(--cat-strike-pending) 0.9 min(c, 0.05) h);
  --chart-edge-double-strike-pending: oklch(from var(--cat-double-strike-pending) 0.9 min(c, 0.05) h);
  --chart-edge-mid-no-carry: oklch(from var(--cat-mid-no-carry) 0.9 min(c, 0.05) h);
  --chart-edge-mid-carry: oklch(from var(--cat-mid-carry) 0.9 min(c, 0.05) h);

  --graph-tooltip-label-opacity: 0.75;
  --score-sheet-empty-opacity: 0.5;
  --chart-highlight-halo-stroke-opacity: 0.7;
  --chart-comparison-series-opacity: 0.5;

  --shadow-tooltip: 0 1px 4px var(--ink);
}

:root {
  color-scheme: light dark;
}

.${cls.responsiveSvgWrap} {
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ink: oklch(0.96 0 0);
    --ink-subtle: oklch(0.7 0 0);
    --border: oklch(0.42 0 0);
    --border-subtle: oklch(0.3 0 0);
    --bg: oklch(0.17 0 0);
    --surface: oklch(0.23 0 0);

    --danger: oklch(0.68 0.19 25);
  }
}
`;

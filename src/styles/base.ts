import { css } from "./css";
import { cls, ids } from "./names";

export const baseCss = css`
:root {
  font-family: var(--app-font-family);
  font-variant-numeric: tabular-nums;
  color: var(--ink);
  background: var(--bg);
}
body {
  margin: 0;
  padding: var(--body-padding);
  font-family: var(--app-font-family);
}

#${ids.app} {
  max-width: var(--app-width);
  margin: 0 auto;
  font-family: var(--app-font-family);
}

#${ids.app}:has(.${cls.views}.${cls.isHorizontal}) {
  max-width: calc(var(--app-width) * 2 + var(--views-gap));
}

svg, svg text {
  font-family: var(--app-font-family);
}

.${cls.visuallyHidden} {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
`;

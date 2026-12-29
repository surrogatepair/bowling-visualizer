/**
 * The application stylesheet, assembled from its parts and injected at start-up so
 * the page works as a single self-contained file.
 */
import { baseCss } from "./base";
import { inputCss } from "./input";
import { layoutCss } from "./layout";
import { themeCss } from "./theme";
import { topbarCss } from "./topbar";
import { viewsCss } from "./views";

export function stylesheet(): string {
  return [themeCss, baseCss, topbarCss, inputCss, viewsCss, layoutCss].map((part) => part.trim()).join("\n\n");
}

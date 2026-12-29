/** Classes of the markers that stand for states, on the state graph and in the frame panels. */
import type { Category } from "../../core/scoring/graph/types";
import { classes } from "../render/chart";
import * as chart from "../render/styles/chart.css";

/** Class for the size of a state's marker: larger at the end of a frame than inside one. */
export function nodeSizeClass(category: Category): string {
  return category === "mid_no_carry" || category === "mid_carry" ? chart.nodeSize.mid : chart.nodeSize.end;
}

/**
 * Classes of a node marker. `marker` says which chart it belongs to; the category
 * gives it its size and colour.
 */
export function nodeClasses(marker: string, category: Category): string {
  return classes(chart.roundStroke, marker, chart.node, nodeSizeClass(category), chart.category[category]);
}

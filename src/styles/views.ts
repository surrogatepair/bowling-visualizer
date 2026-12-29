import { css } from "./css";
import { cls, ids, vars } from "./names";

export const viewsCss = css`
.${cls.scoreSheet} {
  display: block;
  width: 100%;
  max-width: var(--score-sheet-max-width);
  height: auto;
  margin: 0 auto;
  overflow: visible;
  transition: opacity 0.15s ease;
}

.${cls.views} {
  display: flex;
  flex-direction: column;
}

.${cls.views}.${cls.isHorizontal} {
  flex-direction: row;
  align-items: flex-start;
  column-gap: calc(100% * var(--views-gap-units) / (var(--app-width-units) * 2 + var(--views-gap-units)));
}

.${cls.views}.${cls.isHorizontal} > #${ids.graph}, .${cls.views}.${cls.isHorizontal} > #${ids.frames} {
  flex: 1 1 0;
  min-width: 0;
}

.${cls.views}.${cls.isHorizontal} > #${ids.frames} {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

#${ids.frames} {
  margin-top: calc(100% * var(--views-gap-units) / var(--app-width-units));
  padding-top: 0;
}

.${cls.axis} text {
  fill: var(--ink);
}

.${cls.axis} path {
  stroke: var(--ink);
}

.${cls.graphTooltip} {
  position: absolute;
  left: calc(var(${vars.tooltipLeft}, 0) * 1px);
  top: calc(var(${vars.tooltipTop}, 0) * 1px);
  pointer-events: none;
  visibility: hidden;
  z-index: 10;
  max-width: var(--graph-tooltip-max-width);
  padding: var(--graph-tooltip-padding);
  border-radius: var(--graph-tooltip-border-radius);
  background: var(--tooltip-bg);
  box-shadow: var(--shadow-tooltip);
  color: var(--surface);
  font-family: var(--app-font-family);
  font-size: var(--graph-tooltip-font-size);
  line-height: var(--graph-tooltip-line-height);
  font-variant-numeric: initial;
}

.${cls.hasTooltipTarget} {
  cursor: pointer;
}

.${cls.graphTooltip}.${cls.isVisible} {
  visibility: visible;
}

.${cls.clipboardBuffer} {
  position: fixed;
  opacity: 0;
}

.${cls.graphTooltipTitle} {
  margin-bottom: var(--graph-tooltip-title-margin-bottom);
  font-weight: var(--graph-tooltip-title-font-weight);
}

.${cls.graphTooltipLabel} {
  opacity: var(--graph-tooltip-label-opacity);
}

.${cls.responsiveSvgWrap} {
  position: relative;
  container-type: inline-size;
  width: 100%;
  max-width: 100%;
  margin-inline: auto;
  aspect-ratio: var(${vars.svgWidth}) / var(${vars.svgHeight});
}

.${cls.responsiveSvg} {
  width: 100%;
  height: 100%;
}

.${cls.responsiveSvgAbsolute} {
  position: absolute;
  inset: 0;
}

.${cls.responsiveSvgBlock} {
  display: block;
}

.${cls.responsiveSvgSurface} {
  background: var(--surface);
}

.${cls.scoreSheetEmpty} {
  opacity: var(--score-sheet-empty-opacity);
}

.${cls.scoreSceneRoot} .${cls.contentLayer} {
  font-family: inherit;
  text-anchor: middle;
}

.${cls.scoreSceneRoot} .${cls.rollValues},
.${cls.scoreText} {
  fill: var(--ink);
}

.${cls.scoreText} {
  font-size: var(--score-text-font-size);
  font-weight: var(--score-text-font-weight);
  dominant-baseline: central;
}

.${cls.scoreTextFrameLabel} {
  fill: var(--ink-subtle);
}

.${cls.scoreTextRoll} {
  font-size: var(--score-text-roll-font-size);
  font-weight: var(--score-text-roll-font-weight);
}

.${cls.scoreTextTotalProvisional},
.${cls.scoreTextTotalFinal} {
  font-size: var(--score-total-font-size);
  font-weight: var(--score-total-font-weight);
}

.${cls.scoreTextTotalProvisional} {
  fill: var(--border);
}

.${cls.scoreTextError} {
  fill: var(--surface);
  font-size: var(--score-text-error-font-size);
  font-weight: var(--score-text-error-font-weight);
}

.${cls.scoreTextObscured} {
  fill: transparent;
}

.${cls.scoreBackgroundSurface} {
  fill: var(--surface);
}

.${cls.scoreBackgroundLabel} {
  fill: var(--bg);
}

.${cls.scoreBackgroundInvalid} {
  fill: var(--danger);
}

.${cls.scoreErrorPanel} {
  fill: var(--danger);
  stroke: none;
}

.${cls.scoreErrorFrame},
.${cls.scoreGridLines} {
  fill: none;
  stroke: var(--border);
  stroke-width: var(--score-grid-lines-stroke-width);
}

.${cls.scoreErrorHighlight},
.${cls.scoreHighlightBottom} {
  fill: none;
  stroke: var(${vars.seriesColor}, var(--border));
  stroke-width: var(--score-highlight-bottom-stroke-width);
}

.${cls.scoreGridLines},
.${cls.scoreHighlightBottom} {
  stroke-linecap: square;
  stroke-linejoin: miter;
  pointer-events: none;
}

.${cls.categoryNoPending} {
  --category-color: var(--cat-no-pending);
  --category-edge: var(--chart-edge-no-pending);
}

.${cls.categorySparePending} {
  --category-color: var(--cat-spare-pending);
  --category-edge: var(--chart-edge-spare-pending);
}

.${cls.categoryStrikePending} {
  --category-color: var(--cat-strike-pending);
  --category-edge: var(--chart-edge-strike-pending);
}

.${cls.categoryDoubleStrikePending} {
  --category-color: var(--cat-double-strike-pending);
  --category-edge: var(--chart-edge-double-strike-pending);
}

.${cls.categoryMidNoCarry} {
  --category-color: var(--cat-mid-no-carry);
  --category-edge: var(--chart-edge-mid-no-carry);
}

.${cls.categoryMidCarry} {
  --category-color: var(--cat-mid-carry);
  --category-edge: var(--chart-edge-mid-carry);
}

.${cls.majorYGrid} {
  fill: none;
  stroke: var(--border-subtle);
  stroke-width: var(--major-y-grid-stroke-width);
}

.${cls.plotFrame}, .${cls.plotFrameTicks} {
  fill: none;
  stroke: var(--ink-subtle);
  stroke-width: var(--plot-frame-stroke-width);
}

.${cls.panelAxis} {
  stroke: var(--category-color);
}

.${cls.panelAxis}.${cls.plotFrame} {
  stroke-width: var(--panel-axis-plot-frame-stroke-width);
}

.${cls.frameBrackets}, .${cls.frameBracket} {
  fill: none;
  stroke: var(--ink-subtle);
}

.${cls.chartTitle} {
  text-anchor: middle;
  fill: var(--ink);
  font-size: var(--chart-title-font-size);
  font-weight: var(--chart-title-font-weight);
}

.${cls.chartTitleCount} {
  font-weight: var(--chart-title-count-font-weight);
}

.${cls.xAxisLabels} text, .${cls.frameBracketLabel} {
  text-anchor: middle;
  fill: var(--ink);
  font-size: var(--x-axis-labels-text-font-size);
}

.${cls.yAxisLabels} text, .${cls.leftYLabels} text, .${cls.rightYLabels} text {
  text-anchor: end;
  fill: var(--ink);
  font-size: var(--y-axis-labels-text-font-size);
}

.${cls.rightYLabels} text {
  text-anchor: start;
}

.${cls.chartLegendMarker}, .${cls.panelEntryMarker} {
  fill: var(--category-color);
}

.${cls.chartLegendMarker}.${cls.chartNodeEnd} {
  r: var(--legend-end-radius);
}

.${cls.chartLegendMarker}.${cls.chartNodeMid} {
  r: var(--legend-mid-radius);
}

.${cls.chartLegendLabel} {
  fill: var(--ink);
  font-size: var(--chart-legend-label-font-size);
}

.${cls.chartRoundStroke} {
  fill: none;
  stroke-linecap: round;
}

.${cls.chartNode}, .${cls.chartGhost}, .${cls.panelSourceNode} {
  stroke: var(--category-color);
}

.${cls.chartGhostInner} {
  stroke: var(--surface);
}

.${cls.graphMarker}.${cls.chartNodeEnd} {
  stroke-width: var(--graph-end-marker-stroke-width);
}

.${cls.graphMarker}.${cls.chartNodeMid} {
  stroke-width: var(--graph-mid-marker-stroke-width);
}

.${cls.graphMarker}.${cls.chartGhost} {
  stroke-width: var(--graph-ghost-stroke-width);
}

.${cls.graphMarker}.${cls.chartGhostInner} {
  stroke-width: var(--graph-ghost-inner-stroke-width);
}

.${cls.panelMarker}.${cls.chartNodeEnd} {
  stroke-width: var(--panel-end-marker-stroke-width);
}

.${cls.panelMarker}.${cls.chartNodeMid}, .${cls.panelSourceNode}.${cls.chartNodeMid} {
  stroke-width: var(--panel-mid-marker-stroke-width);
}

.${cls.panelSourceNode}.${cls.chartNodeEnd}, .${cls.panelMarker}.${cls.chartGhost} {
  stroke-width: var(--panel-source-end-marker-stroke-width);
}

.${cls.panelMarker}.${cls.chartGhostInner} {
  stroke-width: var(--panel-ghost-inner-stroke-width);
}

.${cls.graphEdges} {
  fill: none;
  stroke: var(--chart-edge);
  stroke-width: var(--graph-edges-stroke-width);
  stroke-linecap: butt;
}

.${cls.panelEdges} {
  fill: var(--category-edge);
  fill-rule: nonzero;
  stroke: none;
}

.${cls.panelBackground} {
  fill: var(--surface);
  stroke: none;
}

.${cls.chartHighlightLine}, .${cls.chartHighlightDot} {
  stroke: var(${vars.seriesColor}, var(--chart-highlight));
}

.${cls.chartHighlightLine} {
  stroke-width: var(--chart-highlight-line-stroke-width);
  stroke-linejoin: round;
}

.${cls.chartHighlightDot} {
  stroke-width: var(--chart-highlight-dot-stroke-width);
}

.${cls.chartHighlightHalo} {
  stroke: var(--surface);
  stroke-opacity: var(--chart-highlight-halo-stroke-opacity);
}

.${cls.chartHighlightLine}.${cls.chartHighlightHalo} {
  stroke-width: var(--highlight-line-halo-stroke-width);
}

.${cls.chartHighlightDot}.${cls.chartHighlightHalo} {
  stroke-width: var(--highlight-dot-halo-stroke-width);
}

.${cls.chartComparisonRoot} {
  isolation: isolate;
}

.${cls.chartComparisonColors} {
  isolation: isolate;
  mix-blend-mode: multiply;
}

.${cls.chartComparisonSeries} {
  opacity: var(--chart-comparison-series-opacity);
}
`;

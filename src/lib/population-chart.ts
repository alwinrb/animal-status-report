import type { PopulationPoint } from './species-story';

export interface ChartTick {
  value: number;
  y: number;
}

export interface ChartPoint extends PopulationPoint {
  x: number;
  y: number;
}

export interface ChartSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed: boolean;
}

export interface PopulationChartModel {
  width: number;
  height: number;
  plotLeft: number;
  plotRight: number;
  plotTop: number;
  plotBottom: number;
  points: ChartPoint[];
  segments: ChartSegment[];
  yTicks: ChartTick[];
  xLabels: { year: number; x: number }[];
}

function niceMax(value: number): number {
  if (value <= 0) return 10;
  const padded = value * 1.08;
  const magnitude = 10 ** Math.floor(Math.log10(padded));
  const normalized = padded / magnitude;
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 4 ? 4 : normalized <= 5 ? 5 : normalized <= 8 ? 8 : 10;
  return nice * magnitude;
}

function tickStep(maxValue: number): number {
  if (maxValue <= 40) return 10;
  if (maxValue <= 100) return 20;
  if (maxValue <= 200) return 50;
  if (maxValue <= 500) return 100;
  if (maxValue <= 1000) return 200;
  return 250;
}

export function buildPopulationChart(points: PopulationPoint[]): PopulationChartModel {
  const width = 360;
  const height = 210;
  const plotLeft = 40;
  const plotRight = 12;
  const plotTop = 14;
  const plotBottom = 32;
  const innerWidth = width - plotLeft - plotRight;
  const innerHeight = height - plotTop - plotBottom;

  const years = points.map((point) => point.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const yearSpan = Math.max(maxYear - minYear, 1);
  const maxValue = niceMax(Math.max(...points.map((point) => point.value)));
  const step = tickStep(maxValue);

  const xFor = (year: number) => plotLeft + ((year - minYear) / yearSpan) * innerWidth;
  const yFor = (value: number) => plotTop + innerHeight - (value / maxValue) * innerHeight;

  const chartPoints = points.map((point) => ({
    ...point,
    x: xFor(point.year),
    y: yFor(point.value),
  }));

  const segments: ChartSegment[] = [];
  for (let index = 1; index < chartPoints.length; index += 1) {
    const previous = chartPoints[index - 1];
    const current = chartPoints[index];
    const longGap = current.year - previous.year >= 4;
    segments.push({
      x1: previous.x,
      y1: previous.y,
      x2: current.x,
      y2: current.y,
      dashed: Boolean(current.dashedBefore || longGap),
    });
  }

  const yTicks: ChartTick[] = [];
  for (let value = 0; value <= maxValue; value += step) {
    yTicks.push({ value, y: yFor(value) });
  }

  const labelYears = [minYear];
  const labelStep = yearSpan > 24 ? 10 : yearSpan > 12 ? 5 : 2;
  for (let year = Math.ceil((minYear + 1) / labelStep) * labelStep; year <= maxYear - 2; year += labelStep) {
    labelYears.push(year);
  }
  if (labelYears[labelYears.length - 1] !== maxYear) labelYears.push(maxYear);

  return {
    width,
    height,
    plotLeft,
    plotRight,
    plotTop,
    plotBottom,
    points: chartPoints,
    segments,
    yTicks,
    xLabels: labelYears.map((year) => ({ year, x: xFor(year) })),
  };
}

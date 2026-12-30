import type { PopulationPoint } from './species-story';

export interface ChartTick {
  value: number;
  y: number;
}

export interface ChartPoint extends PopulationPoint {
  x: number;
  y: number;
}

export interface PopulationChartModel {
  width: number;
  height: number;
  plotLeft: number;
  plotRight: number;
  plotTop: number;
  plotBottom: number;
  points: ChartPoint[];
  line: string;
  yTicks: ChartTick[];
  xLabels: { year: number; x: number }[];
}

function niceMax(value: number): number {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return nice * magnitude;
}

export function buildPopulationChart(points: PopulationPoint[]): PopulationChartModel {
  const width = 640;
  const height = 280;
  const plotLeft = 58;
  const plotRight = 18;
  const plotTop = 18;
  const plotBottom = 42;
  const innerWidth = width - plotLeft - plotRight;
  const innerHeight = height - plotTop - plotBottom;

  const years = points.map((point) => point.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const yearSpan = Math.max(maxYear - minYear, 1);
  const maxValue = niceMax(Math.max(...points.map((point) => point.value)));

  const xFor = (year: number) => plotLeft + ((year - minYear) / yearSpan) * innerWidth;
  const yFor = (value: number) => plotTop + innerHeight - (value / maxValue) * innerHeight;

  const chartPoints = points.map((point) => ({
    ...point,
    x: xFor(point.year),
    y: yFor(point.value),
  }));

  const tickCount = 4;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, index) => {
    const value = (maxValue / tickCount) * index;
    return { value, y: yFor(value) };
  });

  const labelYears = new Set<number>([minYear, maxYear]);
  const step = yearSpan > 30 ? 10 : yearSpan > 16 ? 5 : 2;
  for (let year = Math.ceil(minYear / step) * step; year < maxYear; year += step) {
    labelYears.add(year);
  }

  return {
    width,
    height,
    plotLeft,
    plotRight,
    plotTop,
    plotBottom,
    points: chartPoints,
    line: chartPoints.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' '),
    yTicks,
    xLabels: [...labelYears].sort((a, b) => a - b).map((year) => ({ year, x: xFor(year) })),
  };
}

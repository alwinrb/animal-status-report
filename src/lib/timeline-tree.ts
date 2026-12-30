import type { FamilyTreeNode } from './species-story';

export interface TreeLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface TreeSplit {
  id: string;
  x: number;
  y: number;
  dated: boolean;
  labelX: number;
  labelY: number;
  labelWidth: number;
  node: FamilyTreeNode;
}

export interface TreeTip {
  x: number;
  y: number;
  node: FamilyTreeNode;
}

export interface TimelineTreeLayout {
  width: number;
  height: number;
  pastX: number;
  todayX: number;
  plotTop: number;
  plotBottom: number;
  maxMya: number;
  ticks: { mya: number; x: number }[];
  lines: TreeLine[];
  splits: TreeSplit[];
  tips: TreeTip[];
  rowHeight: number;
}

function isLeaf(node: FamilyTreeNode): boolean {
  return !node.children || node.children.length === 0;
}

function collectLeaves(node: FamilyTreeNode, leaves: FamilyTreeNode[] = []): FamilyTreeNode[] {
  if (isLeaf(node)) {
    leaves.push(node);
    return leaves;
  }
  for (const child of node.children!) collectLeaves(child, leaves);
  return leaves;
}

function oldestSplit(node: FamilyTreeNode): number {
  let oldest = node.splitMya ?? 0;
  for (const child of node.children ?? []) oldest = Math.max(oldest, oldestSplit(child));
  if (node.extinctMya) oldest = Math.max(oldest, node.extinctMya);
  return oldest;
}

function niceMax(value: number): number {
  if (value <= 1) return 1;
  if (value <= 2) return 2;
  if (value <= 5) return 5;
  if (value <= 8) return 8;
  if (value <= 10) return 10;
  return Math.ceil(value / 5) * 5;
}

function tickStep(maxMya: number): number {
  if (maxMya <= 5) return 1;
  if (maxMya <= 10) return 2;
  return 5;
}

export function layoutTimelineTree(root: FamilyTreeNode): TimelineTreeLayout {
  const width = 360;
  const pastX = 16;
  const todayX = 172;
  const rowHeight = 168;
  const plotTop = 28;
  const leaves = collectLeaves(root);
  const height = plotTop + leaves.length * rowHeight + 52;
  const plotBottom = plotTop + leaves.length * rowHeight;
  const maxMya = niceMax(Math.max(oldestSplit(root) * 1.15, 1));

  const xFor = (mya: number) => todayX - (mya / maxMya) * (todayX - pastX);
  const leafY = new Map<string, number>();
  leaves.forEach((leaf, index) => {
    leafY.set(leaf.id, plotTop + index * rowHeight + rowHeight / 2);
  });

  const lines: TreeLine[] = [];
  const splits: TreeSplit[] = [];
  const tips: TreeTip[] = [];

  function nodeAge(node: FamilyTreeNode, parentAge: number): number {
    if (typeof node.splitMya === 'number') return node.splitMya;
    if (isLeaf(node)) return node.extinct ? (node.extinctMya ?? 0) : 0;
    return Math.max(parentAge * 0.55, 0.15);
  }

  function place(node: FamilyTreeNode, parentAge: number, parentX: number): { y: number; x: number } {
    if (isLeaf(node)) {
      const y = leafY.get(node.id) ?? plotTop;
      const endX = node.extinct ? xFor(node.extinctMya ?? Math.min(parentAge * 0.35, maxMya)) : todayX;
      lines.push({ x1: parentX, y1: y, x2: endX, y2: y });
      tips.push({ x: endX, y, node });
      return { y, x: endX };
    }

    const age = nodeAge(node, parentAge || maxMya);
    const x = xFor(age);
    const childPlaces = node.children!.map((child) => place(child, age, x));
    const ys = childPlaces.map((child) => child.y);
    const y = (Math.min(...ys) + Math.max(...ys)) / 2;
    lines.push({ x1: parentX, y1: y, x2: x, y2: y });
    lines.push({ x1: x, y1: Math.min(...ys), x2: x, y2: Math.max(...ys) });
    for (const child of childPlaces) {
      lines.push({ x1: x, y1: child.y, x2: x, y2: child.y });
    }

    const labelWidth = todayX - 16;
    splits.push({
      id: node.id,
      x,
      y,
      dated: typeof node.splitMya === 'number',
      labelX: 6,
      labelY: y + 10,
      labelWidth,
      node,
    });
    return { y, x };
  }

  const rootAge = typeof root.splitMya === 'number' ? root.splitMya : maxMya;
  place(root, rootAge, pastX);

  const step = tickStep(maxMya);
  const ticks = [];
  for (let mya = maxMya; mya > 0; mya -= step) ticks.push({ mya, x: xFor(mya) });

  return {
    width,
    height,
    pastX,
    todayX,
    plotTop,
    plotBottom,
    maxMya,
    ticks,
    lines,
    splits,
    tips,
    rowHeight,
  };
}

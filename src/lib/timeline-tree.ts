import type { FamilyTreeNode } from './species-story';

export interface TreeLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface TreeSplit {
  id: string;
  index: number;
  x: number;
  y: number;
  dated: boolean;
  labelX: number;
  labelY: number;
  labelWidth: number;
  leaderX: number;
  leaderY: number;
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
  stageRem: number;
  pastX: number;
  todayX: number;
  trunkY: number;
  plotTop: number;
  plotBottom: number;
  maxMya: number;
  ticks: { mya: number; x: number }[];
  lines: TreeLine[];
  splits: TreeSplit[];
  tips: TreeTip[];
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

function collectSplits(node: FamilyTreeNode, splits: FamilyTreeNode[] = []): FamilyTreeNode[] {
  if (!isLeaf(node)) {
    splits.push(node);
    for (const child of node.children!) collectSplits(child, splits);
  }
  return splits;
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

function parentSplit(root: FamilyTreeNode, leafId: string): FamilyTreeNode | undefined {
  if (isLeaf(root)) return undefined;
  for (const child of root.children!) {
    if (child.id === leafId) return root;
    const found = parentSplit(child, leafId);
    if (found) return found;
  }
  return undefined;
}

export function layoutTimelineTree(root: FamilyTreeNode): TimelineTreeLayout {
  const width = 360;
  const pastX = 18;
  const todayX = 200;
  const leaves = collectLeaves(root);
  const aboveCount = Math.max(1, Math.ceil(leaves.length / 2));
  const compact = leaves.length <= 2;
  const upperLabelBand = compact ? 0 : 108;
  const lowerLabelBand = compact ? 70 : 96;
  const lowerLeafGap = compact ? 0 : 118;

  const leafY: number[] = [];
  if (compact) {
    leafY.push(58);
  } else {
    leafY.push(58);
    for (let index = 1; index < aboveCount; index += 1) {
      leafY.push(leafY[0] + upperLabelBand + 24 + (index - 1) * 56);
    }
  }

  const lastUpperY = leafY[aboveCount - 1] ?? 36;
  const trunkY = lastUpperY + (compact ? 40 : 36);
  const lowerStart = trunkY + (compact ? lowerLabelBand + 32 : 42);
  for (let index = aboveCount; index < leaves.length; index += 1) {
    leafY.push(lowerStart + (index - aboveCount) * lowerLeafGap);
  }

  const lowerLabelCount = compact ? Math.max(1, collectSplits(root).length) : Math.max(0, collectSplits(root).length - 1);
  const labelStackBottom = compact
    ? trunkY + 14 + lowerLabelCount * lowerLabelBand
    : trunkY + 14 + lowerLabelCount * lowerLabelBand;
  const lastLeafY = leafY[leafY.length - 1] ?? trunkY + 40;
  const plotTop = 34;
  const plotBottom = Math.max(lastLeafY, labelStackBottom) + 22;
  const height = plotBottom + 28;
  const stageRem = compact ? 18.5 : 36;
  const maxMya = niceMax(Math.max(oldestSplit(root) * 1.15, 1));
  const xFor = (mya: number) => todayX - (Math.min(mya, maxMya) / maxMya) * (todayX - pastX);

  const splitNodes = collectSplits(root).sort((a, b) => (b.splitMya ?? -1) - (a.splitMya ?? -1));
  const splitX = new Map<string, number>();
  splitNodes.forEach((node, index) => {
    if (typeof node.splitMya === 'number') {
      splitX.set(node.id, xFor(node.splitMya));
      return;
    }
    const previous = index === 0 ? maxMya : (splitNodes[index - 1].splitMya ?? maxMya * 0.7);
    const next = splitNodes[index + 1]?.splitMya ?? 0;
    splitX.set(node.id, xFor((previous + next) / 2));
  });

  const lines: TreeLine[] = [];
  const tips: TreeTip[] = [];
  const firstSplitX = splitNodes.length ? (splitX.get(splitNodes[0].id) ?? pastX) : pastX;
  const lastSplitX = splitNodes.length ? (splitX.get(splitNodes[splitNodes.length - 1].id) ?? pastX) : pastX;
  lines.push({ x1: pastX, y1: trunkY, x2: Math.max(firstSplitX, lastSplitX), y2: trunkY });

  leaves.forEach((leaf, index) => {
    const y = leafY[index] ?? plotTop;
    const split = parentSplit(root, leaf.id);
    const x = split ? (splitX.get(split.id) ?? pastX) : pastX;
    const endX = leaf.extinct || leaf.iucnCode === 'EX'
      ? xFor(leaf.extinctMya ?? Math.max((split?.splitMya ?? 1) * 0.35, 0.2))
      : todayX;
    lines.push({ x1: x, y1: trunkY, x2: x, y2: y });
    lines.push({ x1: x, y1: y, x2: endX, y2: y });
    tips.push({ x: endX, y, node: leaf });
  });

  const downwardXs = tips
    .filter((tip) => tip.y > trunkY)
    .map((tip) => {
      const split = parentSplit(root, tip.node.id);
      return split ? (splitX.get(split.id) ?? todayX) : todayX;
    });
  const leftmostDownX = downwardXs.length ? Math.min(...downwardXs) : todayX;
  const leftPocketWidth = leftmostDownX - 28;

  const splits: TreeSplit[] = splitNodes.map((node, index) => {
    const x = splitX.get(node.id) ?? pastX;
    const placeAbove = !compact && index === 0;
    const placeRightOfSplit = compact || leftPocketWidth < 96;
    if (placeAbove) {
      const labelX = Math.min(x + 12, todayX - 108);
      const labelY = (leafY[0] ?? 34) + 12;
      return {
        id: node.id,
        index: index + 1,
        x,
        y: trunkY,
        dated: typeof node.splitMya === 'number',
        labelX,
        labelY,
        labelWidth: Math.max(96, todayX - labelX - 8),
        leaderX: labelX,
        leaderY: trunkY,
        node,
      };
    }

    const lowerIndex = compact ? index : index - 1;
    const labelY = trunkY + 12 + lowerIndex * lowerLabelBand;
    if (placeRightOfSplit) {
      const labelX = Math.min(x + 12, todayX - 100);
      return {
        id: node.id,
        index: index + 1,
        x,
        y: trunkY,
        dated: typeof node.splitMya === 'number',
        labelX,
        labelY,
        labelWidth: Math.max(92, todayX - labelX - 8),
        leaderX: labelX,
        leaderY: labelY + 8,
        node,
      };
    }

    return {
      id: node.id,
      index: index + 1,
      x,
      y: trunkY,
      dated: typeof node.splitMya === 'number',
      labelX: 6,
      labelY,
      labelWidth: Math.max(88, leftPocketWidth),
      leaderX: 6 + Math.max(88, leftPocketWidth),
      leaderY: labelY + 8,
      node,
    };
  });

  const step = tickStep(maxMya);
  const ticks = [];
  for (let mya = maxMya; mya > 0; mya -= step) ticks.push({ mya, x: xFor(mya) });

  return {
    width,
    height,
    stageRem,
    pastX,
    todayX,
    trunkY,
    plotTop,
    plotBottom,
    maxMya,
    ticks,
    lines,
    splits,
    tips,
  };
}

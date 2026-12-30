import type { FamilyTreeNode } from './species-story';

export interface CladogramLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface CladogramFork {
  x: number;
  y: number;
  node: FamilyTreeNode;
}

export interface CladogramLeaf {
  x: number;
  y: number;
  node: FamilyTreeNode;
}

export interface CladogramLayout {
  width: number;
  height: number;
  labelX: number;
  labelWidth: number;
  rowHeight: number;
  lines: CladogramLine[];
  forks: CladogramFork[];
  leaves: CladogramLeaf[];
}

interface PlacedNode {
  node: FamilyTreeNode;
  depth: number;
  x: number;
  y: number;
  children: PlacedNode[];
}

function isLeaf(node: FamilyTreeNode): boolean {
  return !node.children || node.children.length === 0;
}

function maxDepth(node: FamilyTreeNode, depth = 0): number {
  if (isLeaf(node)) return depth;
  return Math.max(...node.children!.map((child) => maxDepth(child, depth + 1)));
}

function collectLeaves(node: FamilyTreeNode, leaves: FamilyTreeNode[] = []): FamilyTreeNode[] {
  if (isLeaf(node)) {
    leaves.push(node);
    return leaves;
  }
  for (const child of node.children!) collectLeaves(child, leaves);
  return leaves;
}

export function layoutCladogram(root: FamilyTreeNode): CladogramLayout {
  const width = 360;
  const rowHeight = 92;
  const padTop = 10;
  const rootX = 10;
  const leafNodes = collectLeaves(root);
  const depth = Math.max(maxDepth(root), 1);
  const branchRight = 16 + depth * 22;
  const labelX = Math.max(branchRight + 78, 168);
  const labelWidth = width - labelX - 4;
  const height = padTop * 2 + leafNodes.length * rowHeight;

  const leafY = new Map<string, number>();
  leafNodes.forEach((leaf, index) => {
    leafY.set(leaf.id, padTop + index * rowHeight + rowHeight / 2);
  });

  const xForDepth = (nodeDepth: number) => rootX + nodeDepth * ((branchRight - rootX) / depth);

  function place(node: FamilyTreeNode, nodeDepth: number): PlacedNode {
    if (isLeaf(node)) {
      return {
        node,
        depth: nodeDepth,
        x: labelX,
        y: leafY.get(node.id) ?? padTop,
        children: [],
      };
    }
    const children = node.children!.map((child) => place(child, nodeDepth + 1));
    const y = children.reduce((sum, child) => sum + child.y, 0) / children.length;
    return {
      node,
      depth: nodeDepth,
      x: xForDepth(nodeDepth),
      y,
      children,
    };
  }

  const placed = place(root, 0);
  const lines: CladogramLine[] = [];
  const forks: CladogramFork[] = [];
  const leaves: CladogramLeaf[] = [];

  function draw(node: PlacedNode) {
    if (node.children.length === 0) {
      leaves.push({ x: labelX, y: node.y, node: node.node });
      return;
    }
    const childYs = node.children.map((child) => child.y);
    const top = Math.min(...childYs);
    const bottom = Math.max(...childYs);
    lines.push({ x1: node.x, y1: top, x2: node.x, y2: bottom });
    forks.push({ x: node.x, y: node.y, node: node.node });
    for (const child of node.children) {
      const endX = child.children.length === 0 ? labelX - 2 : child.x;
      lines.push({ x1: node.x, y1: child.y, x2: endX, y2: child.y });
      draw(child);
    }
  }

  lines.push({ x1: 2, y1: placed.y, x2: placed.x, y2: placed.y });
  draw(placed);

  return { width, height, labelX, labelWidth, rowHeight, lines, forks, leaves };
}

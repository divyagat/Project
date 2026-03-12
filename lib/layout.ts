import { KnowledgeNode } from './types';

export function applyForceDirectedLayout(nodes: KnowledgeNode[]): KnowledgeNode[] {
  const centerX = 400;
  const centerY = 300;
  const radius = 250;

  return nodes.map((node, index) => {
    if (node.position) {
      return node;
    }

    const angle = (index / nodes.length) * 2 * Math.PI;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    return {
      ...node,
      position: { x, y },
    };
  });
}

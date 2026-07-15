import { format } from 'date-fns';
import type { HierarchyNode, WidgetData } from '@dashboard/contracts';

export const toCategoricalSeries = (data: Extract<WidgetData, { kind: 'categorical' }>) => data.items.map(item => ({ name: item.label, value: item.value }));

export const toTemporalSeries = (data: Extract<WidgetData, { kind: 'temporal' }>) => data.points
  .map(point => ({ timestamp: new Date(point.timestamp).getTime(), label: format(new Date(point.timestamp), 'HH:mm'), value: point.value }))
  .sort((a, b) => a.timestamp - b.timestamp);

export const flattenHierarchy = (root: HierarchyNode) => {
  const visit = (node: HierarchyNode, path: string): Array<{ name: string; fullPath: string; value: number }> => {
    const fullPath = path ? `${path} / ${node.name}` : node.name;
    if (node.children) return node.children.flatMap(child => visit(child, fullPath));
    return [{ name: node.name, fullPath, value: node.value ?? 0 }];
  };
  return visit(root, '');
};

export const toRelationalSeries = (data: Extract<WidgetData, { kind: 'relational' }>) => data.points.map(point => ({ ...point, z: point.magnitude ?? 10 }));

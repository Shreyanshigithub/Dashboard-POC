import { memo } from 'react';
import { ResponsiveContainer, Tooltip, Treemap } from 'recharts';
import type { WidgetData } from '@dashboard/contracts';
import { flattenHierarchy } from '../transforms';

export const HierarchicalWidget = memo(({ data }: { data: Extract<WidgetData, { kind: 'hierarchical' }> }) => (
  <ResponsiveContainer width="100%" height="100%"><Treemap data={flattenHierarchy(data.root)} dataKey="value" nameKey="name" aspectRatio={4 / 3} fill="var(--chart-tertiary)" stroke="#fff"><Tooltip/></Treemap></ResponsiveContainer>
));

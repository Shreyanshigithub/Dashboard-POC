import { memo } from 'react';
import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from 'recharts';
import type { WidgetData } from '@dashboard/contracts';
import { toRelationalSeries } from '../transforms';

export const RelationalWidget = memo(({ data }: { data: Extract<WidgetData, { kind: 'relational' }> }) => (
  <ResponsiveContainer width="100%" height="100%"><ScatterChart margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
    <CartesianGrid strokeDasharray="3 3"/><XAxis type="number" dataKey="x" name="Volume" tick={{ fontSize: 12 }}/><YAxis type="number" dataKey="y" name="Success %" domain={['dataMin - 0.2', 'dataMax + 0.2']} tick={{ fontSize: 12 }}/><ZAxis type="number" dataKey="z" range={[50, 260]}/><Tooltip cursor={{ strokeDasharray: '3 3' }}/><Scatter data={toRelationalSeries(data)} fill="var(--chart-accent)"/>
  </ScatterChart></ResponsiveContainer>
));

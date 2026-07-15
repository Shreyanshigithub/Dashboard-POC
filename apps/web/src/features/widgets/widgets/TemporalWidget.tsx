import { memo } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { WidgetData } from '@dashboard/contracts';
import { toTemporalSeries } from '../transforms';

export const TemporalWidget = memo(({ data }: { data: Extract<WidgetData, { kind: 'temporal' }> }) => (
  <ResponsiveContainer width="100%" height="100%"><LineChart data={toTemporalSeries(data)} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
    <CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="label" tick={{ fontSize: 12 }}/><YAxis tick={{ fontSize: 12 }}/><Tooltip/><Line type="monotone" dataKey="value" stroke="var(--chart-secondary)" strokeWidth={3} dot={false}/>
  </LineChart></ResponsiveContainer>
));

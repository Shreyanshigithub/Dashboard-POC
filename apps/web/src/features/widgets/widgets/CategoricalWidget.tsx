import { memo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { WidgetData } from '@dashboard/contracts';
import { toCategoricalSeries } from '../transforms';

export const CategoricalWidget = memo(({ data }: { data: Extract<WidgetData, { kind: 'categorical' }> }) => (
  <ResponsiveContainer width="100%" height="100%"><BarChart data={toCategoricalSeries(data)} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
    <CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" tick={{ fontSize: 12 }}/><YAxis tick={{ fontSize: 12 }}/><Tooltip/><Bar dataKey="value" fill="var(--chart-primary)" radius={[6, 6, 0, 0]}/>
  </BarChart></ResponsiveContainer>
));

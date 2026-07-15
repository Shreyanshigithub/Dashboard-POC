import type { ComponentType } from 'react';
import type { WidgetData, WidgetType } from '@dashboard/contracts';
import { CategoricalWidget } from './widgets/CategoricalWidget';
import { TemporalWidget } from './widgets/TemporalWidget';
import { HierarchicalWidget } from './widgets/HierarchicalWidget';
import { RelationalWidget } from './widgets/RelationalWidget';

export type WidgetRendererProps<T extends WidgetData = WidgetData> = { data: T };
type RegistryEntry = { label: string; component: ComponentType<any> };

class WidgetRegistry {
  private readonly entries = new Map<WidgetType, RegistryEntry>();
  register(type: WidgetType, entry: RegistryEntry) { this.entries.set(type, entry); return this; }
  get(type: WidgetType) { const entry = this.entries.get(type); if (!entry) throw new Error(`No widget renderer registered for ${type}`); return entry; }
  list() { return [...this.entries.entries()].map(([type, entry]) => ({ type, label: entry.label })); }
}

export const widgetRegistry = new WidgetRegistry()
  .register('categorical', { label: 'Bar chart', component: CategoricalWidget })
  .register('temporal', { label: 'Line chart', component: TemporalWidget })
  .register('hierarchical', { label: 'Treemap', component: HierarchicalWidget })
  .register('relational', { label: 'Scatter chart', component: RelationalWidget });

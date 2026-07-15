import { dashboardSchema, type DashboardState, type LayoutItem, type WidgetConfig, type WidgetType } from '@dashboard/contracts';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const initialDashboard: DashboardState = {
  version: 1,
  widgets: [
    { id: '11111111-1111-4111-8111-111111111111', type: 'categorical', title: 'Transactions by product', dataSourceId: 'source:products' },
    { id: '22222222-2222-4222-8222-222222222222', type: 'temporal', title: 'Hourly transaction trend', dataSourceId: 'source:transactions' },
    { id: '33333333-3333-4333-8333-333333333333', type: 'hierarchical', title: 'Payment mix', dataSourceId: 'source:payment-mix' },
    { id: '44444444-4444-4444-8444-444444444444', type: 'relational', title: 'Volume vs success rate', dataSourceId: 'source:merchant-correlation' }
  ],
  layout: [
    { i: '11111111-1111-4111-8111-111111111111', x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3 },
    { i: '22222222-2222-4222-8222-222222222222', x: 6, y: 0, w: 6, h: 4, minW: 3, minH: 3 },
    { i: '33333333-3333-4333-8333-333333333333', x: 0, y: 4, w: 6, h: 4, minW: 3, minH: 3 },
    { i: '44444444-4444-4444-8444-444444444444', x: 6, y: 4, w: 6, h: 4, minW: 3, minH: 3 }
  ]
};

type Store = DashboardState & {
  updateLayout: (layout: LayoutItem[]) => void;
  addWidget: (type: WidgetType) => void;
  removeWidget: (id: string) => void;
  resetDashboard: () => void;
};

const titles: Record<WidgetType, string> = { categorical: 'Categorical comparison', temporal: 'Time-series trend', hierarchical: 'Hierarchy breakdown', relational: 'Correlation view' };

export const useDashboardStore = create<Store>()(persist((set) => ({
  ...initialDashboard,
  updateLayout: layout => set({ layout }),
  addWidget: type => set(state => {
    const id = crypto.randomUUID();
    const widget: WidgetConfig = { id, type, title: titles[type], dataSourceId: `source:${type}-${Date.now()}` };
    return { widgets: [...state.widgets, widget], layout: [...state.layout, { i: id, x: 0, y: Infinity, w: 6, h: 4, minW: 3, minH: 3 }] };
  }),
  removeWidget: id => set(state => ({ widgets: state.widgets.filter(item => item.id !== id), layout: state.layout.filter(item => item.i !== id) })),
  resetDashboard: () => set(initialDashboard)
}), {
  name: 'dashboard-builder:v1',
  storage: createJSONStorage(() => localStorage),
  partialize: state => ({ version: state.version, widgets: state.widgets, layout: state.layout }),
  merge: (persisted, current) => {
    const parsed = dashboardSchema.safeParse(persisted);
    return parsed.success ? { ...current, ...parsed.data } : current;
  }
}));

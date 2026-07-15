import { useMemo } from 'react';
import GridLayout, {
  WidthProvider,
  type Layout,
} from 'react-grid-layout';
import { useQuery } from '@tanstack/react-query';
import type {
  LayoutItem,
  WidgetType,
} from '@dashboard/contracts';

import { fetchWidgetBatch } from '../../lib/api';
import { WidgetCard } from '../widgets/WidgetCard';
import { widgetRegistry } from '../widgets/widgetRegistry';
import { useDashboardStore } from './dashboardStore';

const ResponsiveGrid = WidthProvider(GridLayout);

export function DashboardShell() {
  const widgets = useDashboardStore((state) => state.widgets);
  const layout = useDashboardStore((state) => state.layout);
  const updateLayout = useDashboardStore(
    (state) => state.updateLayout,
  );
  const addWidget = useDashboardStore((state) => state.addWidget);
  const removeWidget = useDashboardStore(
    (state) => state.removeWidget,
  );
  const resetDashboard = useDashboardStore(
    (state) => state.resetDashboard,
  );

  const requestPayload = useMemo(
    () => ({
      requests: widgets.map(
        ({ id, type, dataSourceId }) => ({
          widgetId: id,
          type,
          dataSourceId,
        }),
      ),
    }),
    [widgets],
  );

  const query = useQuery({
    queryKey: ['widget-batch', requestPayload],
    queryFn: () => fetchWidgetBatch(requestPayload),
    enabled: widgets.length > 0,
    staleTime: 30_000,
    refetchInterval: 60_000,
    retry: 1,
  });

  const resultById = useMemo(
    () =>
      new Map(
        query.data?.results.map((item) => [
          item.widgetId,
          item,
        ]),
      ),
    [query.data],
  );

  const saveLayout = (nextLayout: Layout[]) => {
    const normalizedLayout: LayoutItem[] = nextLayout.map(
      (item) => ({
        i: item.i,
        x: item.x,
        y: item.y,
        w: item.w,
        h: item.h,
        minW: item.minW,
        minH: item.minH,
      }),
    );

    updateLayout(normalizedLayout);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">
            Scalable Dashboard Builder
          </p>

          <h1>Operations overview</h1>

          <p className="subtitle">
            Drag, resize and extend independently rendered
            widgets.
          </p>
        </div>

        <div className="toolbar">
          <select
            aria-label="Add widget"
            defaultValue=""
            onChange={(event) => {
              if (event.target.value) {
                addWidget(
                  event.target.value as WidgetType,
                );
              }

              event.target.value = '';
            }}
          >
            <option value="" disabled>
              Add widget
            </option>

            {widgetRegistry.list().map((item) => (
              <option
                key={item.type}
                value={item.type}
              >
                {item.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="secondary-button"
            onClick={() => query.refetch()}
          >
            Refresh data
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={resetDashboard}
          >
            Reset layout
          </button>
        </div>
      </header>

      {query.isError && (
        <div className="page-error">
          The dashboard service is unreachable. Existing
          layout changes remain safely stored in your browser.
        </div>
      )}

      {widgets.length === 0 ? (
        <section className="empty-state">
          <h2>Your dashboard is empty</h2>
          <p>
            Add a widget from the toolbar to begin.
          </p>
        </section>
      ) : (
        <ResponsiveGrid
          className="layout"
          layout={layout}
          cols={12}
          rowHeight={82}
          margin={[18, 18]}
          containerPadding={[0, 0]}
          draggableHandle=".widget-header"
          draggableCancel=".icon-button"
          isDraggable={true}
          isResizable={true}
          resizeHandles={['se']}
          onDragStop={(nextLayout) => {
            saveLayout(nextLayout);
          }}
          onResizeStop={(nextLayout) => {
            saveLayout(nextLayout);
          }}
        >
          {widgets.map((widget) => {
            const result = resultById.get(widget.id);

            return (
              <div key={widget.id}>
                <WidgetCard
                  config={widget}
                  isLoading={query.isLoading}
                  data={
                    result?.ok
                      ? result.data
                      : undefined
                  }
                  error={
                    result && !result.ok
                      ? result.error
                      : query.isError
                        ? 'Unable to contact the data service.'
                        : undefined
                  }
                  onRemove={() =>
                    removeWidget(widget.id)
                  }
                />
              </div>
            );
          })}
        </ResponsiveGrid>
      )}
    </main>
  );
}
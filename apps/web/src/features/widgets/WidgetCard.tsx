import { memo } from 'react';
import type { WidgetConfig, WidgetData } from '@dashboard/contracts';
import { widgetRegistry } from './widgetRegistry';

interface Props { config: WidgetConfig; data?: WidgetData | undefined; isLoading: boolean; error?: string | undefined; onRemove: () => void; }

export const WidgetCard = memo(({ config, data, isLoading, error, onRemove }: Props) => {
  const Renderer = widgetRegistry.get(config.type).component;
  const validData = data?.kind === config.type ? data : undefined;
  return <article className="widget-card">
    <header className="widget-header"><div><span className="widget-kicker">{widgetRegistry.get(config.type).label}</span><h2>{config.title}</h2></div><button
  type="button"
  className="icon-button"
  onMouseDown={(event) => {
    event.stopPropagation();
  }}
  onClick={onRemove}
  aria-label={`Remove ${config.title}`}
>
</button></header>
    <div className="widget-body">
      {isLoading && <div className="state-message"><span className="spinner"/>Loading data…</div>}
      {!isLoading && error && <div className="state-message error"><strong>Widget unavailable</strong><span>{error}</span></div>}
      {!isLoading && !error && !validData && <div className="state-message error"><strong>Invalid widget payload</strong><span>The response shape does not match this renderer.</span></div>}
      {!isLoading && !error && validData && <Renderer data={validData}/>} 
    </div>
  </article>;
});

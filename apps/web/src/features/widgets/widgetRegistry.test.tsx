import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { widgetRegistry } from './widgetRegistry';

describe('widget registry integration', () => {
  it('resolves and renders every registered widget type', () => {
    const samples: Record<string, any> = {
      categorical: { kind: 'categorical', items: [{ label: 'A', value: 1 }] },
      temporal: { kind: 'temporal', points: [{ timestamp: '2026-01-01T10:00:00.000Z', value: 1 }, { timestamp: '2026-01-01T11:00:00.000Z', value: 2 }] },
      hierarchical: { kind: 'hierarchical', root: { name: 'Root', children: [{ name: 'A', value: 1 }] } },
      relational: { kind: 'relational', points: [{ id: 'one', x: 1, y: 2 }] }
    };
    for (const item of widgetRegistry.list()) {
      const Renderer = widgetRegistry.get(item.type).component;
      expect(() => render(<div style={{ width: 400, height: 300 }}><Renderer data={samples[item.type]}/></div>)).not.toThrow();
    }
  });
});

# Scalable Dashboard Builder POC

A full-stack TypeScript proof of concept for composing, resizing and persisting independently rendered data-visualization widgets.

## What is included

- Plugin-style widget registry; the dashboard shell has no chart-specific conditionals.
- Four data shapes and visualizations: categorical bar, temporal line, hierarchical treemap and relational scatter.
- Zustand-persisted widget/layout state and TanStack Query remote state.
- Shared Zod contracts used by React and Express.
- Concurrent batch data endpoint with per-widget failure isolation.
- Unit tests for transformation logic and an integration test for registry rendering.
- Docker and local development workflows.

## Architecture

```text
React Dashboard Shell
  |-- Zustand: widget configuration + grid layout -> LocalStorage
  |-- TanStack Query: batched remote data + cache/retry
  |-- Widget Registry -> renderer + widget-owned transform
                         |
                         v
Express /api/data/batch -> Promise.allSettled -> MockDataEngine
                         -> shared Zod validation
```

## Run locally

Requirements: Node.js 22+ and npm 10+.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:4000`.

## Run with Docker

```bash
docker compose up --build
```

Open `http://localhost:8080`.

## Quality checks

```bash
npm run typecheck
npm test
npm run build
```

## Add a fifth widget type

1. Extend `widgetTypeSchema` and add its discriminated data schema in `packages/contracts`.
2. Add a generator method to `MockDataEngine`.
3. Create a renderer and transformation function in `apps/web/src/features/widgets`.
4. Register it once in `widgetRegistry.tsx`.

The grid and dashboard shell remain unchanged.

## Resilience and performance

- `Promise.allSettled` keeps batch requests independent.
- Zod validates request, response and persisted state boundaries.
- Each widget has loading, malformed-data and source-error states.
- Memoized renderers, selector-based Zustand subscriptions and memoized request/result maps reduce re-renders.
- React Query controls caching, retry and background refresh.

## Decisions and production considerations

- [ADR: state management and charting](docs/ADR-001-state-and-charts.md)
- [Data drift strategy](docs/DATA_DRIFT.md)

## Suggested two-minute walkthrough

1. Drag and resize a widget, refresh the browser and show persistence.
2. Add another chart from the registry-driven menu.
3. Explain the shared discriminated schemas and batch endpoint.
4. Temporarily change a widget source to `source:unavailable` and demonstrate isolated failure handling.

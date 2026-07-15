# ADR-001: Zustand for dashboard state and Recharts for visualization

## Status
Accepted.

## Context
The dashboard has two kinds of state with different lifecycles. Layout and widget configuration are client-owned, durable preferences. Remote datasets are server-owned, asynchronous and cacheable. Keeping both in one global store would mix persistence, retry and invalidation concerns.

The visualization layer must support four different data shapes and make a fifth renderer easy to add without changing the dashboard shell.

## Decision
Use Zustand with its persistence middleware for widget configuration and grid layout. Use TanStack Query for server state, batching, caching, retries and refresh. Shared Zod schemas provide runtime validation in addition to TypeScript compile-time checks.

Use Recharts because it provides responsive React primitives for bar, line, treemap and scatter charts, while still allowing each widget to own its transformation and presentation. Renderers are accessed through a registry keyed by the discriminated `WidgetType` union.

## Consequences
The dashboard shell only knows widget IDs, layout, query state and registry lookup. Widget-specific chart logic stays isolated. LocalStorage corruption is handled by parsing persisted state before merging it. The trade-off is two state libraries, but each has a narrow responsibility and avoids custom cache or persistence code.

import { z } from 'zod';

export const widgetTypeSchema = z.enum(['categorical', 'temporal', 'hierarchical', 'relational']);
export type WidgetType = z.infer<typeof widgetTypeSchema>;

export const categoricalDatumSchema = z.object({ label: z.string().min(1), value: z.number().finite() }).strict();
export const categoricalDataSchema = z.object({ kind: z.literal('categorical'), items: z.array(categoricalDatumSchema).min(1) }).strict();

export const temporalDatumSchema = z.object({ timestamp: z.string().datetime({ offset: true }), value: z.number().finite() }).strict();
export const temporalDataSchema = z.object({ kind: z.literal('temporal'), points: z.array(temporalDatumSchema).min(2) }).strict();

export type HierarchyNode = { name: string; value?: number | undefined; children?: HierarchyNode[] | undefined };
export const hierarchyNodeSchema: z.ZodType<HierarchyNode> = z.lazy(() => z.object({
  name: z.string().min(1),
  value: z.number().nonnegative().optional(),
  children: z.array(hierarchyNodeSchema).min(1).optional()
}).strict().refine(node => node.value !== undefined || node.children !== undefined, {
  message: 'A hierarchy node must contain a value or children'
}));
export const hierarchicalDataSchema = z.object({ kind: z.literal('hierarchical'), root: hierarchyNodeSchema }).strict();

export const relationalDatumSchema = z.object({
  id: z.string().min(1),
  x: z.number().finite(),
  y: z.number().finite(),
  magnitude: z.number().positive().optional(),
  group: z.string().optional()
}).strict();
export const relationalDataSchema = z.object({ kind: z.literal('relational'), points: z.array(relationalDatumSchema).min(1) }).strict();

export const widgetDataSchema = z.discriminatedUnion('kind', [
  categoricalDataSchema,
  temporalDataSchema,
  hierarchicalDataSchema,
  relationalDataSchema
]);
export type WidgetData = z.infer<typeof widgetDataSchema>;

export const layoutItemSchema = z.object({
  i: z.string(), x: z.number().int().nonnegative(), y: z.number().int().nonnegative(),
  w: z.number().int().positive(), h: z.number().int().positive(),
  minW: z.number().int().positive().optional(), minH: z.number().int().positive().optional()
}).strict();
export type LayoutItem = z.infer<typeof layoutItemSchema>;

export const widgetConfigSchema = z.object({
  id: z.string().uuid(),
  type: widgetTypeSchema,
  title: z.string().min(1).max(80),
  dataSourceId: z.string().min(1),
  refreshIntervalMs: z.number().int().min(5_000).max(300_000).optional()
}).strict();
export type WidgetConfig = z.infer<typeof widgetConfigSchema>;

export const dashboardSchema = z.object({
  version: z.literal(1),
  widgets: z.array(widgetConfigSchema),
  layout: z.array(layoutItemSchema)
}).strict();
export type DashboardState = z.infer<typeof dashboardSchema>;

export const widgetDataRequestSchema = z.object({ widgetId: z.string().uuid(), type: widgetTypeSchema, dataSourceId: z.string().min(1) }).strict();
export const batchDataRequestSchema = z.object({ requests: z.array(widgetDataRequestSchema).min(1).max(25) }).strict();
export type BatchDataRequest = z.infer<typeof batchDataRequestSchema>;

export const widgetDataResultSchema = z.discriminatedUnion('ok', [
  z.object({ ok: z.literal(true), widgetId: z.string().uuid(), data: widgetDataSchema }).strict(),
  z.object({ ok: z.literal(false), widgetId: z.string().uuid(), error: z.string() }).strict()
]);
export const batchDataResponseSchema = z.object({ results: z.array(widgetDataResultSchema) }).strict();
export type BatchDataResponse = z.infer<typeof batchDataResponseSchema>;

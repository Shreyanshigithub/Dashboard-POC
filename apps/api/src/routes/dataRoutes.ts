import { Router } from 'express';
import { batchDataRequestSchema, batchDataResponseSchema } from '@dashboard/contracts';
import { MockDataEngine } from '../services/mockDataEngine.js';

export const createDataRouter = (engine = new MockDataEngine()) => {
  const router = Router();

  router.post('/batch', async (request, response, next) => {
    try {
      const input = batchDataRequestSchema.parse(request.body);
      const settled = await Promise.allSettled(
        input.requests.map(async item => ({ widgetId: item.widgetId, data: await engine.generate(item.type, item.dataSourceId) }))
      );

      const results = settled.map((result, index) => {
        const widgetId = input.requests[index]!.widgetId;
        return result.status === 'fulfilled'
          ? { ok: true as const, widgetId, data: result.value.data }
          : { ok: false as const, widgetId, error: result.reason instanceof Error ? result.reason.message : 'Unknown data-source error' };
      });

      response.json(batchDataResponseSchema.parse({ results }));
    } catch (error) {
      next(error);
    }
  });

  return router;
};

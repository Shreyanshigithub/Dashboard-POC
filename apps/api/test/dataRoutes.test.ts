import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

const ids = ['11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222222'];

describe('POST /api/data/batch', () => {
  it('returns independent results when one source fails', async () => {
    const response = await request(createApp()).post('/api/data/batch').send({ requests: [
      { widgetId: ids[0], type: 'categorical', dataSourceId: 'source:channels' },
      { widgetId: ids[1], type: 'temporal', dataSourceId: 'source:unavailable' }
    ]});

    expect(response.status).toBe(200);
    expect(response.body.results).toHaveLength(2);
    expect(response.body.results[0].ok).toBe(true);
    expect(response.body.results[1]).toMatchObject({ ok: false, widgetId: ids[1] });
  });

  it('rejects a mismatched request schema', async () => {
    const response = await request(createApp()).post('/api/data/batch').send({ requests: [{ type: 'unknown' }] });
    expect(response.status).toBe(400);
  });
});

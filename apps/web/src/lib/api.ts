import { batchDataResponseSchema, type BatchDataRequest, type BatchDataResponse } from '@dashboard/contracts';

export async function fetchWidgetBatch(payload: BatchDataRequest): Promise<BatchDataResponse> {
  const response = await fetch('/api/data/batch', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(`Dashboard API returned ${response.status}`);
  return batchDataResponseSchema.parse(await response.json());
}

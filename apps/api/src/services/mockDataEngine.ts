import {
  categoricalDataSchema,
  hierarchicalDataSchema,
  relationalDataSchema,
  temporalDataSchema,
  type WidgetData,
  type WidgetType
} from '@dashboard/contracts';

const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const hash = (value: string) => [...value].reduce((total, char) => ((total * 31) + char.charCodeAt(0)) >>> 0, 17);
const round = (value: number) => Math.round(value * 100) / 100;

export class MockDataEngine {
  async generate(type: WidgetType, dataSourceId: string): Promise<WidgetData> {
    await pause(40 + (hash(dataSourceId) % 110));
    if (dataSourceId === 'source:unavailable') throw new Error('Data source is temporarily unavailable');

    switch (type) {
      case 'categorical': return categoricalDataSchema.parse(this.categorical(dataSourceId));
      case 'temporal': return temporalDataSchema.parse(this.temporal(dataSourceId));
      case 'hierarchical': return hierarchicalDataSchema.parse(this.hierarchical(dataSourceId));
      case 'relational': return relationalDataSchema.parse(this.relational(dataSourceId));
    }
  }

  private categorical(seed: string) {
    const base = 50 + (hash(seed) % 70);
    return { kind: 'categorical' as const, items: ['API', 'Checkout', 'Payout', 'Refund', 'Webhook'].map((label, index) => ({ label, value: base + ((index * 23) % 65) })) };
  }

  private temporal(seed: string) {
    const start = Date.now() - (11 * 60 * 60 * 1000);
    const base = 280 + (hash(seed) % 90);
    return {
      kind: 'temporal' as const,
      points: Array.from({ length: 12 }, (_, index) => ({
        timestamp: new Date(start + index * 60 * 60 * 1000).toISOString(),
        value: round(base + Math.sin(index / 1.7) * 55 + index * 7)
      }))
    };
  }

  private hierarchical(seed: string) {
    const delta = hash(seed) % 20;
    return {
      kind: 'hierarchical' as const,
      root: {
        name: 'Transactions',
        children: [
          { name: 'Payments', children: [{ name: 'Cards', value: 48 + delta }, { name: 'UPI', value: 76 + delta }, { name: 'Net Banking', value: 31 + delta }] },
          { name: 'Disbursements', children: [{ name: 'IMPS', value: 44 + delta }, { name: 'NEFT', value: 28 + delta }, { name: 'RTGS', value: 14 + delta }] },
          { name: 'Adjustments', children: [{ name: 'Refunds', value: 22 + delta }, { name: 'Chargebacks', value: 9 + delta }] }
        ]
      }
    };
  }

  private relational(seed: string) {
    const offset = hash(seed) % 8;
    return {
      kind: 'relational' as const,
      points: Array.from({ length: 18 }, (_, index) => ({
        id: `merchant-${index + 1}`,
        x: round(40 + index * 3.1 + offset),
        y: round(98.5 - (index % 6) * 0.35 + Math.sin(index) * 0.18),
        magnitude: 8 + (index % 5) * 4,
        group: index % 2 === 0 ? 'Enterprise' : 'Growth'
      }))
    };
  }
}

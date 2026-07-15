# Handling data drift in a production stream

Data drift is treated as both a contract problem and a statistical problem.

1. **Version every event and API contract.** Producers include a schema version. The ingestion boundary validates payloads and routes known versions through explicit adapters. Unknown versions go to a quarantine stream instead of reaching widgets.
2. **Measure validation failures.** Record rejected fields, missing dimensions, type changes and parse failures by source. Alert on rate changes rather than only absolute failures.
3. **Track distribution drift.** Maintain rolling baselines for null rates, category cardinality, numeric ranges, quantiles and timestamp lag. Compare current windows using PSI, Jensen-Shannon divergence or domain-specific thresholds.
4. **Protect rendering.** The API returns a per-widget result envelope. A malformed source produces an isolated error state and does not fail the batch. Last-known-good data can be served with a stale marker for high-value dashboards.
5. **Use controlled schema evolution.** Additive fields are tolerated, breaking changes require a new version and migration adapter. Contract tests run in producer and consumer pipelines.
6. **Provide operational visibility.** Dashboards show freshness, source version and quality status. Alerts link to sampled invalid events and the owning data producer.

This design prevents silent chart corruption while allowing gradual evolution of live data sources.

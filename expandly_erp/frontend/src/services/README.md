# services

The data layer. Components use hooks (`src/hooks`), hooks call `services`, and `services` is either the mock or the Frappe adapter (`VITE_DATA_SOURCE`).

- `contracts/`: TypeScript types + zod schemas = the API contract. One file per feature.
- `mock/`: in-memory adapters with fake latency (used by `yarn dev` and tests).
- `frappe/`: adapters calling whitelisted `expandly_erp.api.*` methods.

Rule: the shape of every response is defined once, in `contracts/`. Document each contract in `docs/api-contracts/`.

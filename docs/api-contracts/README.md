# API contracts

One file per feature, written while the frontend feature is built. The TypeScript/zod definition lives in `expandly_erp/frontend/src/services/contracts/`; this folder explains what the backend must provide.

## Template

- **Purpose**
- **Endpoint** (`expandly_erp.api.<module>.<method>`), HTTP method, guest access?
- **Parameters**
- **Response** (reference the zod schema)
- **Errors**
- **Permissions / roles**
- **DocTypes touched** (for the backend phase)

# Session

- **Purpose:** identify the current user and detect a guest.
- **Endpoint:** `expandly_erp.api.expandly_core.whoami` (GET, `allow_guest=True`). Exists today.
- **Response:** `{ user: string, app: string }`. `user` is `"Guest"` when not logged in. Schema: `contracts/session.ts`.
- **Planned extension (backend phase):** full name, roles, enabled modules, onboarding state. The UI will read enabled modules from here to build the navigation.
- **Permissions:** none (public by design).

# Where does it go?

| I want to add...                              | Put it in                                                           |
| --------------------------------------------- | ------------------------------------------------------------------- |
| A new DocType / Report / Page                 | expandly_erp/<module>/ (via Desk, developer mode)                   |
| An API the React app calls                    | expandly_erp/api/<module>.py (with @frappe.whitelist)               |
| Business logic used by many modules           | expandly_erp/services/                                              |
| A change to an ERPNext/HRMS DocType           | expandly_erp/hooks.py (doc_events / overrides) + fixtures/          |
| A data migration                              | expandly_erp/patches/ + patches.txt                                 |
| A React screen / component for one feature    | expandly_erp/frontend/src/features/<feature>/ (mapping below)       |
| A UI component used by many features          | expandly_erp/frontend/src/components/                               |
| The provisioning worker script                | services/provisioning/ (repo root, outside the package)             |
| A diagram                                     | docs/diagrams/                                                      |
| A response shape / API contract used by React | expandly_erp/frontend/src/services/contracts/ + docs/api-contracts/ |
| A mock implementation of an API               | expandly_erp/frontend/src/services/mock/                            |

## Frontend structure

Frontend features are named after what the user sees, not after backend modules. Core ERP screens (invoices, stock, ...) stay in Frappe Desk; React is used for the new screens.

| Frontend feature                               | Backend                                   |
| ---------------------------------------------- | ----------------------------------------- |
| auth, onboarding, modules, dashboard, settings | Expandly Core (`api/expandly_core.py`)    |
| simulator                                      | new module (backend phase)                |
| employee                                       | HR and Payroll via Frappe HR (to confirm) |
| assistant                                      | AI Assistant (`api/ai_assistant.py`)      |
| chat                                           | Expandly Chat (Raven-based, to confirm)   |
| marketing                                      | none (static pages)                       |

Rules:

1. Code used by one feature stays inside that feature. Move it to `components/` or `hooks/` only when a second feature needs it.
2. Features never import from each other. Shared code goes in `components/`, `hooks/` or `services/`.
3. Pages stay thin: logic in hooks, data only through `services`. No `fetch` in components.
4. A feature starts flat; add subfolders only past ~7 files.
5. No barrel files (`index.ts` re-exports).
6. Imports: `@/...` for other folders, `./...` for siblings.

## Naming rules

- Module "Core" belongs to Frappe, so ours is "Expandly Core" (folder expandly_core).
- ERPNext already has a Workspace called "Accounting": every Workspace we create must start with "Expandly " (e.g. "Expandly Accounting").
- A new module = a folder with **init**.py + a line in modules.txt (human name: "AI Assistant" -> folder ai_assistant) + bench migrate.

After every pull that adds a module or DocType: bench --site <your-site> migrate

Note: there are TWO folders called "services". services/ (repo root) = provisioning worker, runs outside Frappe. expandly_erp/services/ = business logic inside the app.

New frontend route (e.g. /reports): add expandly_erp/www/reports.html + reports.py (copy dashboard.\*) and a rule in website_route_rules in hooks.py. Do NOT put a README.md inside www/ (Frappe would serve it as a page).

Current frontend routes: / (home, public), /dashboard, /onboarding. Each route = www/<name>.html + www/<name>.py + a rule in website_route_rules (home is served through home_page = "home" in hooks.py).

# Where does it go?

| I want to add...                              | Put it in                                                           |
| --------------------------------------------- | ------------------------------------------------------------------- |
| A new DocType / Report / Page                 | expandly_erp/<module>/ (via Desk, developer mode)                   |
| An API the React app calls                    | expandly_erp/api/<module>.py (with @frappe.whitelist)               |
| Business logic used by many modules           | expandly_erp/services/                                              |
| A change to an ERPNext/HRMS DocType           | expandly_erp/hooks.py (doc_events / overrides) + fixtures/          |
| A data migration                              | expandly_erp/patches/ + patches.txt                                 |
| A React page/component for a module           | expandly_erp/frontend/src/features/<module>/                        |
| A UI component used by many features          | expandly_erp/frontend/src/components/                               |
| The provisioning worker script                | services/provisioning/ (repo root, outside the package)             |
| A diagram                                     | docs/diagrams/                                                      |
| A response shape / API contract used by React | expandly_erp/frontend/src/services/contracts/ + docs/api-contracts/ |
| A mock implementation of an API               | expandly_erp/frontend/src/services/mock/                            |

Backend and frontend use the SAME module name:
expandly_erp/accounting/ <-> expandly_erp/api/accounting.py <-> expandly_erp/frontend/src/features/accounting/

## Naming rules

- Module "Core" belongs to Frappe, so ours is "Expandly Core" (folder expandly_core).
- ERPNext already has a Workspace called "Accounting": every Workspace we create must start with "Expandly " (e.g. "Expandly Accounting").
- A new module = a folder with **init**.py + a line in modules.txt (human name: "AI Assistant" -> folder ai_assistant) + bench migrate.

After every pull that adds a module or DocType: bench --site <your-site> migrate

Note: there are TWO folders called "services". services/ (repo root) = provisioning worker, runs outside Frappe. expandly_erp/services/ = business logic inside the app.

New frontend route (e.g. /reports): add expandly_erp/www/reports.html + reports.py (copy dashboard.\*) and a rule in website_route_rules in hooks.py. Do NOT put a README.md inside www/ (Frappe would serve it as a page).

Current frontend routes: / (home, public), /dashboard, /onboarding. Each route = www/<name>.html + www/<name>.py + a rule in website_route_rules (home is served through home_page = "home" in hooks.py).

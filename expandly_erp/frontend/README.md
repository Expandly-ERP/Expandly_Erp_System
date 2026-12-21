# frontend

The React app of Expandly ERP (React 19, TypeScript, Vite, Tailwind CSS 4). It is currently a minimal shell: home, dashboard and onboarding pages with placeholder content.

## Commands

Run these from this folder:

```bash
yarn install --frozen-lockfile   # install dependencies
yarn typecheck                   # TypeScript check
yarn lint                        # run ESLint
yarn build                       # type-check, then build into ../public
yarn dev                         # Vite dev server (not connected to the Frappe backend yet)
```

After `yarn build`, run `bench --site development.localhost clear-cache`.

## How it is served

The build writes `js/expandly_frontend.js` and `css/expandly_frontend.css` into `expandly_erp/public`. The pages `/dashboard` and `/onboarding` (in `expandly_erp/www`) load these two files. Build output is not committed.

## Structure

| Folder                   | Contents                                              |
| ------------------------ | ----------------------------------------------------- |
| `src/app`                | Providers, router, layouts, route guards              |
| `src/features/<feature>` | Screens and feature-specific components               |
| `src/components`         | `ui/` primitives and composites shared by 2+ features |
| `src/hooks`              | Cross-feature hooks                                   |
| `src/lib`                | Pure utilities and the low-level Frappe fetch         |
| `src/services`           | `contracts/`, `mock/` and `frappe/` data adapters     |
| `src/styles`             | Design tokens                                         |
| `src/test`               | Test setup and helpers                                |

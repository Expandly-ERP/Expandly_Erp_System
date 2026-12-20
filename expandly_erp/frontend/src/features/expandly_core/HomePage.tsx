import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import type { WhoAmI } from "../../types/api";

const MODULES = [
  ["Accounting", "Chart of accounts, journals and reports across the group."],
  ["Consolidation", "One dashboard for every company in the group."],
  ["Construction", "Projects, subcontractors and site progress."],
  ["Retail", "Stores, stock and sales."],
  ["AI Assistant", "Ask questions about your own data."],
  ["Provisioning", "Spin up a new company workspace in minutes."],
];

export default function HomePage() {
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    api<WhoAmI>("expandly_erp.api.expandly_core.whoami")
      .then((r) => setUser(r.user))
      .catch(() => setUser(null));
  }, []);

  const loggedIn = user && user !== "Guest";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold tracking-tight">
          Expandly <span className="text-indigo-600">ERP</span>
        </span>
        {loggedIn ? (
          <Link
            to="/dashboard"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Open dashboard
          </Link>
        ) : (
          <a
            href="/login?redirect-to=/dashboard"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-white"
          >
            Log in
          </a>
        )}
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            One ERP for every company in your group
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Run accounting, projects and operations for all your subsidiaries
            from a single web app, and switch on only the modules each company
            needs.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              to="/onboarding"
              className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
            >
              Get started
            </Link>
            <a
              href="#modules"
              className="rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-white"
            >
              See modules
            </a>
          </div>
        </section>

        <section
          id="modules"
          className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-3"
        >
          {MODULES.map(([name, text]) => (
            <div
              key={name}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Expandly ERP &middot; graduation project
      </footer>
    </div>
  );
}

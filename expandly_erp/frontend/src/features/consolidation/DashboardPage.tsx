import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import type { WhoAmI } from "../../types/api";

const NAV = [
  "Overview",
  "Accounting",
  "Construction",
  "Retail",
  "AI Assistant",
  "Provisioning",
];
const KPIS = [
  ["Companies", "4"],
  ["Open projects", "18"],
  ["Revenue (month)", "2.4M"],
  ["Pending approvals", "7"],
];
const COMPANIES = [
  ["Contracting Co.", "Active", "1.1M"],
  ["Construction Co.", "Active", "0.8M"],
  ["Finishing Co.", "Active", "0.3M"],
  ["Project Management Co.", "Onboarding", "0.2M"],
];

type MeState = { status: "loading" | "ok" | "error"; user: string };

export default function DashboardPage() {
  const [me, setMe] = useState<MeState>({ status: "loading", user: "" });

  useEffect(() => {
    api<WhoAmI>("expandly_erp.api.expandly_core.whoami")
      .then((r) => {
        if (r.user === "Guest")
          window.location.href = "/login?redirect-to=/dashboard";
        else setMe({ status: "ok", user: r.user });
      })
      .catch(() => setMe({ status: "error", user: "" }));
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <aside className="hidden w-60 shrink-0 flex-col gap-1 bg-slate-900 p-4 text-slate-200 md:flex">
        <Link to="/" className="mb-6 px-2 text-lg font-bold text-white">
          Expandly ERP
        </Link>
        {NAV.map((n, i) => (
          <button
            key={n}
            className={`rounded-lg px-3 py-2 text-left text-sm ${i === 0 ? "bg-slate-800 text-white" : "hover:bg-slate-800"}`}
          >
            {n}
          </button>
        ))}
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <h1 className="text-lg font-semibold">Group overview</h1>
          <div className="flex items-center gap-4 text-sm">
            <a href="/app" className="text-indigo-600 hover:underline">
              Open Desk
            </a>
            <span className="rounded-full bg-slate-100 px-3 py-1">
              {me.user || "..."}
            </span>
          </div>
        </header>

        <main className="space-y-6 p-6">
          {me.status === "error" && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
              Backend not reachable (whoami failed). The layout below is still
              sample data.
            </div>
          )}

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {KPIS.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-bold">{value}</p>
              </div>
            ))}
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-semibold">
              Companies{" "}
              <span className="text-xs font-normal text-slate-400">
                (sample data)
              </span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-slate-500">
                  <tr>
                    <th className="pb-2">Company</th>
                    <th className="pb-2">Status</th>
                    <th className="pb-2">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPANIES.map(([name, status, revenue]) => (
                    <tr key={name} className="border-t border-slate-100">
                      <td className="py-2">{name}</td>
                      <td className="py-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="py-2">{revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold">Backend connection</h2>
            <p className="mt-2 text-sm text-slate-600">
              {me.status === "ok" && (
                <>
                  Connected to Frappe as <b>{me.user}</b>.
                </>
              )}
              {me.status === "loading" && "Checking..."}
              {me.status === "error" &&
                "No response from expandly_erp.api.expandly_core.whoami."}
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}

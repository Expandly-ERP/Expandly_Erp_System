import { Link } from "react-router-dom";

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold">Onboarding</h1>
        <p className="mt-3 text-slate-600">
          The company setup wizard will live here.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block text-indigo-600 hover:underline"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

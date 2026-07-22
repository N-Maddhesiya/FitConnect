import { Link } from 'react-router-dom';

export default function OwnerDashboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Gym Owner Dashboard</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          View trainers, search by skill or location, and send a simple hire/request action.
          This dashboard is intentionally lightweight and easy to deploy.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/search" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800">
            Search trainers
          </Link>
          <Link to="/" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

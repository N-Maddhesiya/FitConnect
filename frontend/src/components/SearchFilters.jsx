export default function SearchFilters({ filters, setFilters, onSearch }) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-4">
      <input
        value={filters.skill}
        onChange={(e) => setFilters((prev) => ({ ...prev, skill: e.target.value }))}
        placeholder="Search by skill"
        className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
      />
      <input
        value={filters.location}
        onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
        placeholder="Location"
        className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
      />
      <select
        value={filters.verified}
        onChange={(e) => setFilters((prev) => ({ ...prev, verified: e.target.value }))}
        className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
      >
        <option value="">All trainers</option>
        <option value="true">Verified only</option>
        <option value="false">Unverified only</option>
      </select>
      <button
        onClick={onSearch}
        className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800"
      >
        Search
      </button>
    </div>
  );
}

import { useCallback, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import StatCards from '../components/StatCards.jsx';
import EquipmentTable, { STATUSES } from '../components/EquipmentTable.jsx';
import EquipmentModal from '../components/EquipmentModal.jsx';
import { useEquipment } from '../context/EquipmentContext.jsx';

export default function Dashboard() {
  const { query, setFilter, types, pages, total, error } = useEquipment();
  const [modal, setModal] = useState(null);
  const close = useCallback(() => setModal(null), []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-slate-500">Changes sync across your open tabs.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ mode: 'add' })}><Plus className="size-4" /> Add Equipment</button>
      </div>

      <StatCards />
      {error && <p role="alert" className="animate-fade-up rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-3 p-4 sm:grid-cols-[1fr_180px_180px]">
          <label className="relative">
            <Search className="absolute top-3 left-3 size-4 text-slate-400" />
            <input className="input pl-9" placeholder="Search by name" value={query.search} onChange={(e) => setFilter({ search: e.target.value })} />
          </label>
          <select aria-label="Filter by type" className="input" value={query.type} onChange={(e) => setFilter({ type: e.target.value })}>
            <option value="">All types</option>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select aria-label="Filter by status" className="input" value={query.status} onChange={(e) => setFilter({ status: e.target.value })}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <EquipmentTable onOpen={setModal} />

        <div className="flex items-center justify-between border-t border-slate-100 p-3 text-sm text-slate-500">
          <span>{total} result(s)</span>
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost" disabled={query.page <= 1} onClick={() => setFilter({ page: query.page - 1 })}>Previous</button>
            <span>{query.page} / {pages}</span>
            <button className="btn btn-ghost" disabled={query.page >= pages} onClick={() => setFilter({ page: query.page + 1 })}>Next</button>
          </div>
        </div>
      </section>

      {modal && <EquipmentModal {...modal} onClose={close} />}
    </div>
  );
}
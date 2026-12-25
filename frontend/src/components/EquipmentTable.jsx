import { Eye, PackageOpen, Pencil, Trash2 } from 'lucide-react';
import { useEquipment } from '../context/EquipmentContext.jsx';

export const STATUSES = ['Available', 'In Use', 'Maintenance'];
const badge = {
  Available: 'bg-emerald-100 text-emerald-700',
  'In Use': 'bg-blue-100 text-blue-700',
  Maintenance: 'bg-orange-100 text-orange-700',
};

export default function EquipmentTable({ onOpen }) {
  const { items, loading, setStatus } = useEquipment();

  if (loading)
    return <div className="space-y-3 p-5">{[1, 2, 3].map((n) => <div key={n} className="h-10 animate-pulse rounded-lg bg-slate-100" />)}</div>;
  if (!items.length)
    return <div className="animate-fade-up p-12 text-center text-slate-400"><PackageOpen className="mx-auto mb-2 size-10" />No equipment found</div>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
          <tr>{['Name', 'Type', 'Status', 'Last Updated', 'Actions'].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            // key includes updatedAt so a changed row animates again
            <tr key={item._id + item.updatedAt} style={{ animationDelay: `${i * 40}ms` }} className="animate-fade-up border-t border-slate-100 hover:bg-indigo-50/50">
              <td className="px-4 py-3 font-semibold">{item.name}</td>
              <td className="px-4 py-3">{item.type}</td>
              <td className="px-4 py-3">
                <select aria-label={`Status of ${item.name}`} value={item.status} onChange={(e) => setStatus(item._id, e.target.value)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ${badge[item.status]}`}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-slate-500">{new Date(item.updatedAt).toLocaleString()}</td>
              <td className="px-4 py-3">
                <div className="flex">
                  {[['view', Eye], ['edit', Pencil], ['delete', Trash2]].map(([mode, Icon]) => (
                    <button key={mode} aria-label={`${mode} ${item.name}`} onClick={() => onOpen({ mode, item })} className="btn btn-ghost p-2 hover:scale-110">
                      <Icon className="size-4" />
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
import { Activity, Boxes, CircleCheck, Wrench } from 'lucide-react';
import { useEquipment } from '../context/EquipmentContext.jsx';

const cards = [
  ['total', 'Total Equipment', Boxes, 'bg-indigo-100 text-indigo-600'],
  ['Available', 'Available', CircleCheck, 'bg-emerald-100 text-emerald-600'],
  ['In Use', 'In Use', Activity, 'bg-blue-100 text-blue-600'],
  ['Maintenance', 'Under Maintenance', Wrench, 'bg-orange-100 text-orange-600'],
];

export default function StatCards() {
  const { stats } = useEquipment();
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map(([key, label, Icon, color], i) => (
        <div key={key} style={{ animationDelay: `${i * 80}ms` }} className="animate-fade-up">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl">
            <div className={`mb-3 inline-block rounded-xl p-2 ${color}`}><Icon className="size-5" /></div>
            <p key={stats[key]} className="animate-pop text-3xl font-bold">{stats[key] ?? 0}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
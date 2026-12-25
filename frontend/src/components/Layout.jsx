import { useState } from 'react';
import { LayoutDashboard, LogOut, Menu, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useEquipment } from '../context/EquipmentContext.jsx';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const { live } = useEquipment();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:pl-60">
      {open && <div className="fixed inset-0 z-20 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-60 flex-col bg-slate-900 p-4 text-white transition-transform duration-300 md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center gap-2 text-lg font-bold"><Wrench className="text-indigo-400" /> EquipTrack</div>
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-medium"><LayoutDashboard className="size-4" /> Dashboard</a>
        <button onClick={logout} className="btn mt-auto justify-start text-slate-300 hover:bg-slate-800"><LogOut className="size-4" /> Logout</button>
      </aside>

      <header id="top" className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur">
        <button className="btn btn-ghost p-2 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        <span className="ml-auto flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className={`size-2.5 rounded-full ${live ? 'animate-pulse bg-emerald-500' : 'bg-rose-500'}`} />
          {live ? 'Live' : 'Reconnecting'}
        </span>
        <span className="text-sm font-semibold">{user.username}</span>
      </header>
      <main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main>
    </div>
  );
}
import { useState } from 'react';
import Modal from './Modal.jsx';
import { STATUSES } from './EquipmentTable.jsx';
import { useEquipment } from '../context/EquipmentContext.jsx';

export default function EquipmentModal({ mode, item, onClose }) {
  const { save, remove } = useEquipment();
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: item?.name ?? '', type: item?.type ?? '',
    status: item?.status ?? 'Available', description: item?.description ?? '',
  });
  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const finish = async (action) => {
    setBusy(true);
    if (await action()) onClose();
    else setBusy(false);
  };

  if (mode === 'view')
    return (
      <Modal title={item.name} onClose={onClose}>
        <dl className="space-y-2 text-sm">
          {[['Type', item.type], ['Status', item.status], ['Description', item.description || 'None'], ['Created', new Date(item.createdAt).toLocaleString()]].map(([k, v]) => (
            <div key={k}><dt className="text-slate-400">{k}</dt><dd className="font-medium break-words">{v}</dd></div>
          ))}
        </dl>
      </Modal>
    );

  if (mode === 'delete')
    return (
      <Modal title="Delete equipment?" onClose={onClose}>
        <p className="mb-5 text-sm text-slate-600">“{item.name}” will be permanently removed.</p>
        <div className="flex justify-end gap-2">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn bg-rose-600 text-white hover:bg-rose-700" disabled={busy} onClick={() => finish(() => remove(item._id))}>Delete</button>
        </div>
      </Modal>
    );

  return (
    <Modal title={mode === 'edit' ? 'Edit equipment' : 'Add equipment'} onClose={onClose}>
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); finish(() => save(form, item?._id)); }}>
        <input className="input" placeholder="Name" required maxLength={100} autoFocus {...bind('name')} />
        <input className="input" placeholder="Type (e.g. Camera, Sensor)" required maxLength={60} {...bind('type')} />
        <select className="input" {...bind('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <textarea className="input" placeholder="Description (optional)" rows={3} maxLength={500} {...bind('description')} />
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
      </form>
    </Modal>
  );
}
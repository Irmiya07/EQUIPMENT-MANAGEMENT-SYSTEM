import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import api, { errorText } from '../services/api.js';
import { createSocket } from '../services/socket.js';
import { useToast } from './ToastContext.jsx';

const EquipmentContext = createContext(null);
export const useEquipment = () => useContext(EquipmentContext);

const EVENTS = {
  'equipment:created': 'added',
  'equipment:updated': 'updated',
  'equipment:statusChanged': 'changed status',
  'equipment:deleted': 'deleted',
};
const empty = { items: [], total: 0, pages: 1, types: [], stats: {} };

export function EquipmentProvider({ children }) {
  const toast = useToast();
  const [query, setQuery] = useState({ search: '', type: '', status: '', page: 1 });
  const [data, setData] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [live, setLive] = useState(false);
  const request = useRef(0);

  const load = useCallback(async () => {
    const id = ++request.current;
    try {
      const res = await api.get('/equipment', { params: query });
      if (id !== request.current) return; // ignore stale responses
      const next = res.data.data;
      if (query.page > next.pages) return setQuery((q) => ({ ...q, page: next.pages }));
      setData(next);
      setError('');
    } catch (err) {
      if (id === request.current) setError(errorText(err));
    } finally {
      if (id === request.current) setLoading(false);
    }
  }, [query]);

  const loadRef = useRef(load);
  useEffect(() => {
    loadRef.current = load;
    const timer = setTimeout(load, 250); // debounce search typing
    return () => clearTimeout(timer);
  }, [load]);

  useEffect(() => {
    const socket = createSocket();
    socket.on('connect', () => { setLive(true); loadRef.current(); }); // resync after reconnect
    socket.on('disconnect', (reason) => {
      setLive(false);
      if (reason === 'io server disconnect') socket.connect();
    });
    socket.on('connect_error', (err) => {
      setLive(false);
      if (err.message === 'Unauthorized') window.dispatchEvent(new Event('auth:expired'));
    });
    Object.entries(EVENTS).forEach(([event, verb]) =>
      socket.on(event, (item) => { toast(`${item.name} ${verb}`); loadRef.current(); }));
    return () => { socket.removeAllListeners(); socket.disconnect(); };
  }, [toast]);

  const run = async (action) => {
    try {
      await action();
      await loadRef.current();
      return true;
    } catch (err) {
      toast(errorText(err), true);
      return false;
    }
  };

  const value = {
    ...data, query, loading, error, live,
    setFilter: (changes) => setQuery((q) => ({ ...q, page: 1, ...changes })),
    save: (form, id) => run(() => (id ? api.put(`/equipment/${id}`, form) : api.post('/equipment', form))),
    setStatus: (id, status) => run(() => api.patch(`/equipment/${id}/status`, { status })),
    remove: (id) => run(() => api.delete(`/equipment/${id}`)),
  };

  return <EquipmentContext.Provider value={value}>{children}</EquipmentContext.Provider>;
}
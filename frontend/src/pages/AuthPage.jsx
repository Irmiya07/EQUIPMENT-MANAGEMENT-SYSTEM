import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { errorText } from '../services/api.js';

export default function AuthPage({ isRegister = false }) {
  const { login, register } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (isRegister && form.password !== form.confirm) return toast('Passwords do not match', true);
    setBusy(true);
    try {
      await (isRegister ? register : login)(form);
    } catch (err) {
      toast(errorText(err), true);
      setBusy(false);
    }
  };

  const field = (name, label, type = 'text', extra = {}) => (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input className="input mt-1" type={type} required value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })} {...extra} />
    </label>
  );

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 p-4">
      <form onSubmit={submit} className="w-full max-w-sm animate-pop space-y-4 rounded-3xl bg-white p-8 shadow-2xl">
        <Wrench className="mx-auto size-10 text-indigo-600" />
        <h1 className="text-center text-2xl font-bold">{isRegister ? 'Create account' : 'Welcome back'}</h1>
        {isRegister && field('username', 'Username')}
        {field('email', 'Email', 'email')}
        {field('password', 'Password', 'password', { minLength: isRegister ? 8 : undefined })}
        {isRegister && field('confirm', 'Confirm password', 'password')}
        <button className="btn btn-primary w-full" disabled={busy}>
          {busy ? 'Please wait…' : isRegister ? 'Register' : 'Login'}
        </button>
        <p className="text-center text-sm text-slate-500">
          <Link className="font-semibold text-indigo-600 hover:underline" to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Have an account? Login' : 'New here? Register'}
          </Link>
        </p>
      </form>
    </main>
  );
}
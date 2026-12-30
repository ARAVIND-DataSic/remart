import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, UserRound } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const [values, setValues] = useState({ name: '', phone: '', location: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { if (user) setValues({ name: user.name || '', phone: user.phone || '', location: user.location || '' }); }, [user]);
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault(); setLoading(true);
    try { const updated = await userService.update(values); setUser(updated || values); toast.success('Profile updated'); } catch { /* handled */ } finally { setLoading(false); }
  };
  return <><Navbar /><main className="mx-auto max-w-3xl px-4 py-10 lg:px-6"><div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft md:p-8"><div className="flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary"><UserRound size={28} /></span><div><p className="text-xs font-bold uppercase tracking-wide text-slate-400">ReMart profile</p><h1 className="mt-1 text-2xl font-extrabold text-ink">{user?.name || 'Your profile'}</h1></div></div><form onSubmit={submit} className="mt-8 space-y-5"><div><label className="text-sm font-bold">Name</label><input value={values.name} onChange={set('name')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" /></div><div><label className="text-sm font-bold">Phone</label><input value={values.phone} onChange={set('phone')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" /></div><div><label className="text-sm font-bold">Location</label><input value={values.location} onChange={set('location')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" /></div><div className="flex flex-col gap-3 pt-2 sm:flex-row"><button disabled={loading} className="h-12 rounded-xl bg-primary px-6 text-sm font-extrabold text-white disabled:opacity-60">{loading ? 'Saving...' : 'Save changes'}</button><button type="button" onClick={() => { logout(); navigate('/'); }} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-red-100 px-5 text-sm font-bold text-red-600"><LogOut size={17} /> Log out</button></div></form></div></main><Footer /></>;
}

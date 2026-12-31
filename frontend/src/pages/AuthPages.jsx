import { useState } from 'react';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';

function PasswordField({ value, onChange, placeholder = 'Password', name = 'password' }) {
  const [show, setShow] = useState(false);
  return <div className="relative"><input type={show ? 'text' : 'password'} name={name} value={value} onChange={onChange} placeholder={placeholder} className="h-12 w-full rounded-xl border border-slate-200 px-4 pr-12 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" /><button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>;
}

export function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email';
    if (!values.password) next.password = 'Password is required';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      await login(values);
      toast.success('Welcome back!');
      navigate(location.state?.from?.pathname || '/');
    } catch (error) {
      if (error.message) setErrors({ form: error.message });
    } finally { setLoading(false); }
  };
  return (
    <main className="grid min-h-screen bg-canvas lg:grid-cols-2">
      <div className="hidden bg-primary p-10 lg:flex lg:flex-col lg:justify-between"><Logo light /><div className="mb-16"><p className="text-5xl font-extrabold leading-tight text-white">Great finds<br />start here.</p><p className="mt-5 max-w-md text-lg text-teal-100">Buy thoughtfully and give pre-owned products a better next chapter.</p></div></div>
      <div className="grid place-items-center px-4 py-10"><div className="w-full max-w-md"><Link to="/" className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-500"><ArrowLeft size={16} /> Back to marketplace</Link><div className="lg:hidden mb-8"><Logo /></div><h1 className="text-3xl font-extrabold text-ink">Welcome back</h1><p className="mt-2 text-sm text-slate-500">Log in to manage listings and wishlist.</p><form onSubmit={submit} className="mt-8 space-y-5"><div><label className="text-sm font-bold">Email</label><input type="email" value={values.email} onChange={set('email')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" />{errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}</div><div><label className="text-sm font-bold">Password</label><div className="mt-2"><PasswordField value={values.password} onChange={set('password')} /></div>{errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}</div>{errors.form && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">{errors.form}</p>}<button disabled={loading} className="h-12 w-full rounded-xl bg-primary text-sm font-extrabold text-white disabled:opacity-60">{loading ? 'Signing in...' : 'Log in'}</button></form><p className="mt-6 text-center text-sm text-slate-500">New to ReMart? <Link to="/register" className="font-extrabold text-primary">Create account</Link></p></div></div>
    </main>
  );
}

export function RegisterPage() {
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '', location: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email';
    if (values.password.length < 8 || values.password.length > 72) next.password = 'Use 8 to 72 characters';
    if (values.password !== values.confirmPassword) next.confirmPassword = 'Passwords do not match';
    if (!values.phone.trim()) next.phone = 'Phone is required';
    if (!values.location.trim()) next.location = 'Location is required';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      await register(values);
      toast.success('Account created. Please log in.');
      navigate('/login');
    } catch (error) {
      const fieldErrors = error?.response?.data?.errors;
      if (fieldErrors) setErrors(fieldErrors);
      else setErrors({ form: error?.response?.data?.message || error.message || 'Unable to create account.' });
    } finally { setLoading(false); }
  };
  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-6 shadow-soft md:p-8">
        <Logo /><h1 className="mt-7 text-3xl font-extrabold text-ink">Create your account</h1><p className="mt-2 text-sm text-slate-500">Join the local second-hand marketplace.</p>
        <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="text-sm font-bold">Name</label><input value={values.name} onChange={set('name')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" />{errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}</div>
          <div className="sm:col-span-2"><label className="text-sm font-bold">Email</label><input type="email" value={values.email} onChange={set('email')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" />{errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}</div>
          <div><label className="text-sm font-bold">Password</label><div className="mt-2"><PasswordField value={values.password} onChange={set('password')} /></div>{errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}</div>
          <div><label className="text-sm font-bold">Confirm password</label><div className="mt-2"><PasswordField name="confirmPassword" value={values.confirmPassword} onChange={set('confirmPassword')} placeholder="Confirm password" /></div>{errors.confirmPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>}</div>
          <div><label className="text-sm font-bold">Phone</label><input type="tel" value={values.phone} onChange={set('phone')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" />{errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}</div>
          <div><label className="text-sm font-bold">Location</label><input value={values.location} onChange={set('location')} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm" />{errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}</div>
          {errors.form && <p className="sm:col-span-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">{errors.form}</p>}
          <button disabled={loading} className="sm:col-span-2 mt-2 h-12 rounded-xl bg-primary text-sm font-extrabold text-white disabled:opacity-60">{loading ? 'Creating account...' : 'Create account'}</button>
        </form><p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-extrabold text-primary">Log in</Link></p>
      </div>
    </main>
  );
}

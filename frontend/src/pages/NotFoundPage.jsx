import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/common/Logo';
export default function NotFoundPage() {
  return <main className="grid min-h-screen place-items-center bg-canvas px-4"><div className="text-center"><div className="mx-auto w-fit"><Logo /></div><p className="mt-10 text-8xl font-extrabold text-primary/20">404</p><h1 className="mt-2 text-3xl font-extrabold text-ink">Page not found</h1><p className="mt-3 text-sm text-slate-500">This page may have moved or no longer exists.</p><Link to="/" className="mx-auto mt-7 flex h-12 w-fit items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white"><ArrowLeft size={16} /> Back to home</Link></div></main>;
}

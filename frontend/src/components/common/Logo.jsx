import { RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="ReMart home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white shadow-sm">
        <RefreshCcw size={20} strokeWidth={2.5} />
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        Re<span className="text-primary">Mart</span>
      </span>
    </Link>
  );
}

import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({ compact = false, defaultValue = '' }) {
  const [value, setValue] = useState(defaultValue);
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    navigate(`/products${value.trim() ? `?search=${encodeURIComponent(value.trim())}` : ''}`);
  };
  return (
    <form onSubmit={submit} className={`relative ${compact ? 'w-full' : 'hidden w-full max-w-xl md:block'}`}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search furniture, phones, bikes..."
        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
        aria-label="Search products"
      />
    </form>
  );
}

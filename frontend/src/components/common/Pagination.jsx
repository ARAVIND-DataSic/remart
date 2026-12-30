export default function Pagination({ page = 0, totalPages = 0, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Pagination">
      <button disabled={page <= 0} onClick={() => onChange(page - 1)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold disabled:opacity-40">Previous</button>
      {Array.from({ length: totalPages }, (_, index) => index).filter((index) => index === 0 || index === totalPages - 1 || Math.abs(index - page) <= 1).map((index, position, all) => (
        <span key={index} className="flex items-center">
          {position > 0 && index - all[position - 1] > 1 && <span className="px-1 text-slate-400">…</span>}
          <button onClick={() => onChange(index)} className={`h-9 min-w-9 rounded-lg text-sm font-bold ${page === index ? 'bg-primary text-white' : 'border border-slate-200 text-slate-700'}`}>{index + 1}</button>
        </span>
      ))}
      <button disabled={page >= totalPages - 1} onClick={() => onChange(page + 1)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold disabled:opacity-40">Next</button>
    </nav>
  );
}

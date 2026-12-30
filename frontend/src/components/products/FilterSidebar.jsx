export default function FilterSidebar({ filters, onChange, categories = [], onClear }) {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  return (
    <aside className="space-y-5">
      <div>
        <label className="mb-2 block text-xs font-extrabold uppercase tracking-wide text-slate-500">Category</label>
        <select value={filters.category || ''} onChange={(e) => set('category', e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-primary">
          <option value="">All categories</option>
          {categories.map((category) => <option key={category.id || category.name} value={category.id || category.name}>{category.name || category.categoryName}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs font-extrabold uppercase tracking-wide text-slate-500">Price range</label>
        <div className="grid grid-cols-2 gap-2">
          <input type="number" min="0" placeholder="Min" value={filters.minPrice || ''} onChange={(e) => set('minPrice', e.target.value)} className="h-11 rounded-xl border border-slate-200 px-3 text-sm" />
          <input type="number" min="0" placeholder="Max" value={filters.maxPrice || ''} onChange={(e) => set('maxPrice', e.target.value)} className="h-11 rounded-xl border border-slate-200 px-3 text-sm" />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-xs font-extrabold uppercase tracking-wide text-slate-500">Location</label>
        <input value={filters.location || ''} onChange={(e) => set('location', e.target.value)} placeholder="City or area" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" />
      </div>
      <div>
        <label className="mb-2 block text-xs font-extrabold uppercase tracking-wide text-slate-500">Condition</label>
        <select value={filters.condition || ''} onChange={(e) => set('condition', e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">
          <option value="">Any condition</option>
          <option>Like New</option><option>Excellent</option><option>Good</option><option>Fair</option>
        </select>
      </div>
      <button onClick={onClear} className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50">Clear filters</button>
    </aside>
  );
}

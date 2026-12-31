import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ProductCard from '../components/products/ProductCard';
import FilterSidebar from '../components/products/FilterSidebar';
import Pagination from '../components/common/Pagination';
import { ProductSkeleton } from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import { asList } from '../services/api';

export default function ListingPage() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [drawer, setDrawer] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState({
    search: params.get('search') || '', category: params.get('category') || '',
    minPrice: params.get('minPrice') || '', maxPrice: params.get('maxPrice') || '',
    location: params.get('location') || '', condition: params.get('condition') || '',
    sort: params.get('sort') || 'newest',
  });

  useEffect(() => {
    categoryService.list().then((data) => setCategories(asList(data))).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true); setError('');
    const apiParams = { page, size: 12, search: filters.search, category: filters.category, minPrice: filters.minPrice, maxPrice: filters.maxPrice, location: filters.location, condition: filters.condition, sort: filters.sort };
    const nextParams = Object.fromEntries(Object.entries(apiParams).filter(([, value]) => value !== '' && value != null && value !== 'newest').map(([key, value]) => [key, String(value)]));
    setParams(nextParams, { replace: true });
    productService.list(apiParams)
      .then((data) => {
        const items = asList(data);
        setProducts(items);
        setTotalPages(data?.totalPages ?? (items.length > 0 ? 1 : 0));
      })
      .catch((err) => setError(err?.response?.data?.message || 'Could not load products.'))
      .finally(() => setLoading(false));
  }, [filters, page]);

  const clear = () => { setFilters({ search: '', category: '', minPrice: '', maxPrice: '', location: '', condition: '', sort: 'newest' }); setPage(0); };
  const updateFilters = (next) => { setFilters(next); setPage(0); };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Marketplace</p><h1 className="mt-2 text-3xl font-extrabold text-ink">Find your next great buy</h1></div><button onClick={() => setDrawer(true)} className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold lg:hidden"><SlidersHorizontal size={17} /> Filters</button></div>
        <div className="mt-6 flex gap-6">
          <div className="hidden w-64 shrink-0 rounded-2xl border border-slate-100 bg-white p-5 lg:block"><FilterSidebar filters={filters} onChange={updateFilters} categories={categories} onClear={clear} /></div>
          <div className="min-w-0 flex-1">
            <div className="mb-5 flex gap-3">
              <div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input value={filters.search} onChange={(e) => updateFilters({ ...filters, search: e.target.value })} placeholder="Search products" className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-primary" /></div>
              <select value={filters.sort} onChange={(e) => updateFilters({ ...filters, sort: e.target.value })} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold"><option value="newest">Newest</option><option value="priceAsc">Price: low to high</option><option value="priceDesc">Price: high to low</option></select>
            </div>
            {loading ? <ProductSkeleton /> : error ? <ErrorState message={error} onRetry={() => setPage((current) => current)} /> : products.length ? <><div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-5">{products.map((product) => <ProductCard key={product.id || product.productId} product={product} />)}</div><Pagination page={page} totalPages={totalPages} onChange={setPage} /></> : <EmptyState title="No matching products" description="Try clearing filters or searching with a broader term." action={<button onClick={clear} className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white">Clear filters</button>} />}
          </div>
        </div>
        {drawer && <div className="fixed inset-0 z-50 bg-slate-950/40"><div className="absolute right-0 h-full w-[min(360px,90%)] overflow-y-auto bg-white p-5"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-extrabold">Filters</h2><button onClick={() => setDrawer(false)} className="grid h-9 w-9 place-items-center rounded-lg border"><X size={18} /></button></div><FilterSidebar filters={filters} onChange={updateFilters} categories={categories} onClear={clear} /><button onClick={() => setDrawer(false)} className="mt-5 h-11 w-full rounded-xl bg-primary text-sm font-bold text-white">Show results</button></div></div>}
      </main>
      <Footer />
    </>
  );
}

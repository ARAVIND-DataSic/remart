import { useEffect, useState } from 'react';
import { ArrowRight, BadgeCheck, ShieldCheck, Recycle, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import SearchBar from '../components/common/SearchBar';
import CategoryCard from '../components/products/CategoryCard';
import ProductCard from '../components/products/ProductCard';
import { ProductSkeleton } from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    Promise.all([categoryService.list(), productService.list({ page: 0, size: 8 })])
      .then(([categoryData, productData]) => {
        setCategories(categoryData?.content || categoryData || []);
        setProducts(productData?.content || productData || []);
      })
      .catch((err) => setError(err?.response?.data?.message || 'Could not load marketplace data.'))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  return (
    <>
      <Navbar />
      <main>
        <section className="overflow-hidden border-b border-slate-100 bg-canvas">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.05fr_.95fr] lg:px-6 lg:py-16">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-extrabold text-primary"><BadgeCheck size={14} /> Better deals, locally</span>
              <h1 className="mt-5 max-w-xl text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">Buy Smart.<br /><span className="text-primary">Sell Easy.</span></h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">Discover great deals on pre-owned products near you.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link to="/products" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-extrabold text-white shadow-card">Explore products <ArrowRight size={17} /></Link>
                <Link to="/sell" className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-extrabold text-ink">Sell your product</Link>
              </div>
              <div className="mt-8 max-w-md md:hidden"><SearchBar compact /></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55 }} className="relative mx-auto h-[360px] w-full max-w-lg rounded-[2.5rem] bg-[#dff3ef] p-6 sm:h-[430px]">
              <div className="absolute -left-5 top-16 rounded-2xl bg-white p-4 shadow-soft"><Recycle className="text-primary" /><p className="mt-2 text-xs font-extrabold">Second life</p></div>
              <div className="absolute bottom-5 right-[-12px] rounded-2xl bg-white p-4 shadow-soft"><ShieldCheck className="text-accent" /><p className="mt-2 text-xs font-extrabold">Local & trusted</p></div>
              <div className="grid h-full place-items-center rounded-[2rem] border border-white/70 bg-white/40">
                <Store size={150} strokeWidth={1} className="text-primary/70" />
                <p className="absolute bottom-16 text-sm font-extrabold tracking-[0.2em] text-primary">REUSE · RESTYLE · REMART</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
          <div className="flex items-end justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Browse</p><h2 className="mt-2 text-2xl font-extrabold text-ink md:text-3xl">Popular categories</h2></div></div>
          {loading ? <div className="mt-6 h-36 animate-pulse rounded-2xl bg-slate-100" /> : categories.length ? (
            <div className="mt-6 flex gap-3 overflow-x-auto pb-3">{categories.map((category) => <CategoryCard key={category.id || category.name} category={category} />)}</div>
          ) : <p className="mt-6 rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">Categories will appear when the backend category endpoint is available.</p>}
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-10 lg:px-6">
          <div className="flex items-end justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Just arrived</p><h2 className="mt-2 text-2xl font-extrabold text-ink md:text-3xl">Fresh listings</h2></div><Link to="/products" className="flex items-center gap-1 text-sm font-extrabold text-primary">View all <ArrowRight size={16} /></Link></div>
          <div className="mt-6">
            {loading ? <ProductSkeleton count={8} /> : error ? <ErrorState message={error} onRetry={load} /> : products.length ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">{products.map((product) => <ProductCard key={product.id || product.productId} product={product} />)}</div>
            ) : <EmptyState title="No fresh listings" description="New products will appear here as soon as sellers publish them." action={<Link to="/sell" className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white">Sell the first item</Link>} />}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

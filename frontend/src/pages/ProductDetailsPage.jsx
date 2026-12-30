import { useEffect, useState } from 'react';
import { Heart, MapPin, Phone, ShieldCheck, Clock } from 'lucide-react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ImageGallery from '../components/products/ImageGallery';
import ErrorState from '../components/common/ErrorState';
import { ProductSkeleton } from '../components/common/LoadingSkeleton';
import { productService } from '../services/productService';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice, postedDate } from '../utils/format';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [phone, setPhone] = useState('');
  const [contactLoading, setContactLoading] = useState(false);
  const { isWishlisted, toggle } = useWishlist();
  const { isAuthenticated } = useAuth();

  const load = () => {
    setLoading(true); setError('');
    productService.getById(id).then(setProduct).catch((err) => setError(err?.response?.data?.message || 'Could not load this product.')).finally(() => setLoading(false));
  };
  useEffect(load, [id]);

  const contact = async () => {
    if (!isAuthenticated) { toast.error('Please log in to contact the seller.'); return; }
    setContactLoading(true);
    try {
      const data = await productService.contactSeller(id);
      setPhone(data?.phone || data?.sellerPhone || data?.data?.phone || 'Phone unavailable');
    } finally { setContactLoading(false); }
  };

  const wished = product ? isWishlisted(product.id || product.productId) : false;
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        {loading ? <div className="h-[520px] animate-pulse rounded-3xl bg-slate-100" /> : error ? <ErrorState message={error} onRetry={load} /> : product && (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
            <ImageGallery images={product.images || product.imageUrls || []} />
            <div className="lg:pl-2">
              {product.sold && <span className="inline-flex rounded-full bg-slate-950 px-3 py-1.5 text-xs font-extrabold text-white">Sold</span>}
              <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink">{product.title}</h1>
              <p className="mt-4 text-3xl font-extrabold text-primary">{formatPrice(product.price)}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 bg-white p-4"><p className="text-xs text-slate-500">Condition</p><p className="mt-1 font-extrabold text-ink">{product.condition || 'Pre-owned'}</p></div>
                <div className="rounded-xl border border-slate-100 bg-white p-4"><p className="text-xs text-slate-500">Used for</p><p className="mt-1 font-extrabold text-ink">{product.usageMonths != null ? `${product.usageMonths} months` : 'Not specified'}</p></div>
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm text-slate-600"><MapPin size={17} className="text-primary" /> {product.location || 'Location unavailable'}<span className="ml-auto flex items-center gap-1 text-xs"><Clock size={14} /> {postedDate(product.createdAt || product.postedDate)}</span></div>
              <div className="mt-6 border-t border-slate-100 pt-6"><h2 className="font-extrabold text-ink">Description</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">{product.description || 'No description provided.'}</p></div>
              <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5">
                <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 font-extrabold text-primary">{(product.sellerName || product.seller?.name || 'S').slice(0, 1).toUpper()}</span><div><p className="text-xs text-slate-500">Seller</p><p className="font-extrabold text-ink">{product.sellerName || product.seller?.name || 'ReMart seller'}</p></div></div>
                {phone && <p className="mt-4 rounded-xl bg-primary/10 px-4 py-3 text-sm font-extrabold text-primary"><Phone className="mr-2 inline" size={16} /> {phone}</p>}
              </div>
              <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
                <button onClick={contact} disabled={contactLoading || product.sold} className="h-12 rounded-xl bg-accent text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50">{contactLoading ? 'Loading...' : 'Contact seller'}</button>
                <button onClick={() => toggle(product.id || product.productId)} aria-label="Wishlist" className={`grid h-12 w-12 place-items-center rounded-xl border ${wished ? 'border-accent bg-accent text-white' : 'border-slate-200 bg-white text-slate-600'}`}><Heart size={20} fill={wished ? 'currentColor' : 'none'} /></button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={15} className="text-primary" /> Meet in a safe public place and verify the item before payment.</p>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

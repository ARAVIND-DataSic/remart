import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Trash2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import { ProductSkeleton } from '../components/common/LoadingSkeleton';
import { productService } from '../services/productService';
import { assetUrl, formatPrice } from '../utils/format';
import { asList } from '../services/api';

export default function MyListingsPage() {
  const [tab, setTab] = useState('available');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialog, setDialog] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const load = () => {
    setLoading(true);
    productService.mine({ status: tab }).then((data) => setProducts(asList(data))).catch(() => setProducts([])).finally(() => setLoading(false));
  };
  useEffect(load, [tab]);

  const confirmAction = async () => {
    if (!dialog) return;
    setActionLoading(true);
    try {
      if (dialog.action === 'delete') await productService.delete(dialog.product.id);
      else await productService.markSold(dialog.product.id);
      toast.success(dialog.action === 'delete' ? 'Listing deleted' : 'Listing marked as sold');
      setDialog(null); load();
    } catch { /* handled */ } finally { setActionLoading(false); }
  };

  return <><Navbar /><main className="mx-auto max-w-6xl px-4 py-8 lg:px-6"><div className="flex items-end justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Seller centre</p><h1 className="mt-2 text-3xl font-extrabold text-ink">My listings</h1></div><Link to="/sell" className="rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white">Add product</Link></div><div className="mt-7 flex gap-2 border-b border-slate-200">{['available', 'sold'].map((value) => <button key={value} onClick={() => setTab(value)} className={`border-b-2 px-4 py-3 text-sm font-bold capitalize ${tab === value ? 'border-primary text-primary' : 'border-transparent text-slate-500'}`}>{value}</button>)}</div><div className="mt-6">{loading ? <ProductSkeleton count={4} /> : products.length ? <div className="space-y-3">{products.map((product) => {
    const image = (product.images || product.imageUrls || [])[0];
    const imageUrl = typeof image === 'string' ? image : image?.url || image?.imageUrl;
    return <article key={product.id} className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm"><div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">{imageUrl && <img src={assetUrl(imageUrl)} alt="" className="h-full w-full object-cover" />}</div><div className="min-w-0 flex-1 py-1"><p className="truncate font-extrabold text-ink">{product.title}</p><p className="mt-2 text-lg font-extrabold text-primary">{formatPrice(product.price)}</p><p className="mt-1 text-xs text-slate-500">{product.location}</p></div><div className="flex shrink-0 flex-col justify-center gap-2 sm:flex-row"><Link to={`/edit-product/${product.id}`} className="grid h-9 w-9 place-items-center rounded-lg border text-slate-600" aria-label="Edit"><Edit3 size={16} /></Link>{tab === 'available' && <button onClick={() => setDialog({ action: 'sold', product })} className="grid h-9 w-9 place-items-center rounded-lg border text-primary" aria-label="Mark sold"><CheckCircle2 size={16} /></button>}<button onClick={() => setDialog({ action: 'delete', product })} className="grid h-9 w-9 place-items-center rounded-lg border text-red-600" aria-label="Delete"><Trash2 size={16} /></button></div></article>;
  })}</div> : <EmptyState title={`No ${tab} listings`} description={tab === 'available' ? 'Publish a product to start selling.' : 'Products marked as sold will appear here.'} />}</div></main><ConfirmDialog open={Boolean(dialog)} title={dialog?.action === 'delete' ? 'Delete listing?' : 'Mark as sold?'} description={dialog?.action === 'delete' ? 'This will permanently remove the listing.' : 'This listing will no longer be available to buyers.'} confirmLabel={dialog?.action === 'delete' ? 'Delete' : 'Mark sold'} loading={actionLoading} onClose={() => setDialog(null)} onConfirm={confirmAction} /><Footer /></>;
}

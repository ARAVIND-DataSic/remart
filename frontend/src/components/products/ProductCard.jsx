import { Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl, formatPrice, postedDate } from '../../utils/format';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

export default function ProductCard({ product }) {
  const { isWishlisted, toggle } = useWishlist();
  const { isAuthenticated } = useAuth();
  const id = product.id || product.productId;
  const images = product.images || product.imageUrls || [];
  const image = typeof images === 'string' ? images : images[0]?.url || images[0]?.imageUrl || images[0];
  const wished = isWishlisted(id);
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link to={`/products/${id}`} className="block overflow-hidden bg-slate-100">
        {image ? (
          <img src={assetUrl(image)} alt={product.title} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="grid aspect-[4/3] place-items-center bg-slate-100 text-sm font-bold text-slate-400">No image</div>
        )}
      </Link>
      <button
        onClick={() => toggle(id)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full shadow-md backdrop-blur ${wished ? 'bg-accent text-white' : 'bg-white/95 text-slate-600'}`}
      >
        <Heart size={17} fill={wished ? 'currentColor' : 'none'} />
      </button>
      {product.sold && <span className="absolute left-3 top-3 rounded-full bg-slate-950 px-2.5 py-1 text-xs font-bold text-white">Sold</span>}
      <div className="p-4">
        <span className="inline-flex rounded-md bg-primary/10 px-2 py-1 text-[11px] font-extrabold uppercase tracking-wide text-primary">{product.condition || 'Pre-owned'}</span>
        <Link to={`/products/${id}`}><h3 className="mt-2 line-clamp-2 min-h-11 text-sm font-bold leading-5 text-ink group-hover:text-primary">{product.title}</h3></Link>
        <p className="mt-2 text-lg font-extrabold text-ink">{formatPrice(product.price)}</p>
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="flex min-w-0 items-center gap-1"><MapPin size={13} className="shrink-0" /><span className="truncate">{product.location || 'Location unavailable'}</span></span>
          <span className="shrink-0">{postedDate(product.createdAt || product.postedDate)}</span>
        </div>
      </div>
    </article>
  );
}

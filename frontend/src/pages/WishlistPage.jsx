import { useEffect, useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ProductCard from '../components/products/ProductCard';
import EmptyState from '../components/common/EmptyState';
import { ProductSkeleton } from '../components/common/LoadingSkeleton';
import { wishlistService } from '../services/wishlistService';
import { Link } from 'react-router-dom';
import { asList } from '../services/api';

export default function WishlistPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    wishlistService.list().then((data) => setProducts(asList(data))).catch(() => setProducts([])).finally(() => setLoading(false));
  }, []);
  return <><Navbar /><main className="mx-auto max-w-7xl px-4 py-8 lg:px-6"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Saved for later</p><h1 className="mt-2 text-3xl font-extrabold text-ink">My wishlist</h1><div className="mt-7">{loading ? <ProductSkeleton /> : products.length ? <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">{products.map((item) => <ProductCard key={item.id || item.productId} product={item.product || item} />)}</div> : <EmptyState title="Your wishlist is empty" description="Save products you love and find them here later." action={<Link to="/products" className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white">Explore products</Link>} />}</div></main><Footer /></>;
}

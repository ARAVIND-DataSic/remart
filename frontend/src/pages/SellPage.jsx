import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ProductForm from '../components/products/ProductForm';
import { productService } from '../services/productService';

export default function SellPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const submit = async (formData) => {
    setLoading(true);
    try {
      const product = await productService.create(formData);
      toast.success('Product published');
      navigate(`/products/${product.id || product.productId}`);
    } catch { /* API interceptor handles error */ } finally { setLoading(false); }
  };
  return <><Navbar /><main className="mx-auto max-w-6xl px-4 py-8 lg:px-6"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Seller centre</p><h1 className="mt-2 text-3xl font-extrabold text-ink">Sell your product</h1><p className="mt-2 text-sm text-slate-500">Add clear details and photos to attract more buyers.</p><div className="mt-7"><ProductForm submitLabel="Publish product" onSubmit={submit} loading={loading} /></div></main><Footer /></>;
}

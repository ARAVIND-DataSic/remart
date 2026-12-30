import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ProductForm from '../components/products/ProductForm';
import ErrorState from '../components/common/ErrorState';
import { productService } from '../services/productService';

export default function EditProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    productService.getById(id).then(setProduct).catch((err) => setError(err?.response?.data?.message || 'Could not load product.'));
  }, [id]);
  const submit = async (formData) => {
    setLoading(true);
    try { await productService.update(id, formData); toast.success('Listing updated'); navigate('/my-listings'); } catch { /* handled */ } finally { setLoading(false); }
  };
  return <><Navbar /><main className="mx-auto max-w-6xl px-4 py-8 lg:px-6"><h1 className="text-3xl font-extrabold text-ink">Edit listing</h1><div className="mt-7">{error ? <ErrorState message={error} /> : product ? <ProductForm initial={product} edit submitLabel="Save changes" onSubmit={submit} loading={loading} /> : <div className="h-96 animate-pulse rounded-3xl bg-slate-100" />}</div></main><Footer /></>;
}

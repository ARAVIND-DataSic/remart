import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import ImageUploader from './ImageUploader';
import { categoryService } from '../../services/categoryService';
import { asList } from '../../services/api';

const empty = { title: '', description: '', categoryId: '', price: '', condition: '', usageMonths: '', location: '' };

export default function ProductForm({ initial, submitLabel = 'Publish product', onSubmit, loading = false, edit = false }) {
  const [values, setValues] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [files, setFiles] = useState([]);
  const [existing, setExisting] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    categoryService.list().then((data) => setCategories(asList(data))).catch(() => setCategories([]));
  }, []);
  useEffect(() => {
    if (initial) {
      setValues({
        title: initial.title || '', description: initial.description || '',
        categoryId: initial.categoryId || initial.category?.id || '', price: initial.price || '',
        condition: initial.condition || '', usageMonths: initial.usageMonths ?? '',
        location: initial.location || '',
      });
      setExisting(initial.images || initial.imageUrls || []);
    }
  }, [initial]);

  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const validate = () => {
    const next = {};
    if (!values.title.trim()) next.title = 'Title is required';
    if (!values.description.trim()) next.description = 'Description is required';
    if (!values.categoryId) next.categoryId = 'Category is required';
    if (!values.price || Number(values.price) <= 0) next.price = 'Enter a valid price';
    if (!values.condition) next.condition = 'Condition is required';
    if (!values.location.trim()) next.location = 'Location is required';
    if (!edit && existing.length === 0 && files.length === 0) next.images = 'Add at least one product image';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      toast.error('Please complete the required fields.');
      return;
    }
    const formData = new FormData();
    const productBlob = new Blob([JSON.stringify(values)], { type: 'application/json' });
    formData.append('product', productBlob);
    files.forEach((file) => formData.append('images', file));
    if (edit) existing.forEach((image) => formData.append('existingImages', typeof image === 'string' ? image : image.url || image.imageUrl));
    onSubmit(formData);
  };

  const field = 'mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10';
  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 md:p-7">
          <h2 className="text-lg font-extrabold text-ink">Product details</h2>
          <div className="mt-5 space-y-5">
            <div><label className="text-sm font-bold text-ink">Title</label><input value={values.title} onChange={(e) => set('title', e.target.value)} maxLength={120} className={field} placeholder="What are you selling?" />{errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}</div>
            <div><label className="text-sm font-bold text-ink">Description</label><textarea value={values.description} onChange={(e) => set('description', e.target.value)} rows={5} className="mt-2 w-full resize-none rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" placeholder="Describe condition, features and reason for selling..." />{errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}</div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="text-sm font-bold text-ink">Category</label><select value={values.categoryId} onChange={(e) => set('categoryId', e.target.value)} className={field}><option value="">Select category</option>{categories.map((category) => <option key={category.id || category.name} value={category.id || category.name}>{category.name || category.categoryName}</option>)}</select>{errors.categoryId && <p className="mt-1 text-xs text-red-600">{errors.categoryId}</p>}</div>
              <div><label className="text-sm font-bold text-ink">Price (₹)</label><input type="number" min="1" value={values.price} onChange={(e) => set('price', e.target.value)} className={field} />{errors.price && <p className="mt-1 text-xs text-red-600">{errors.price}</p>}</div>
              <div><label className="text-sm font-bold text-ink">Condition</label><select value={values.condition} onChange={(e) => set('condition', e.target.value)} className={field}><option value="">Select condition</option><option>Like New</option><option>Excellent</option><option>Good</option><option>Fair</option></select>{errors.condition && <p className="mt-1 text-xs text-red-600">{errors.condition}</p>}</div>
              <div><label className="text-sm font-bold text-ink">Usage duration (months)</label><input type="number" min="0" value={values.usageMonths} onChange={(e) => set('usageMonths', e.target.value)} className={field} /></div>
            </div>
            <div><label className="text-sm font-bold text-ink">Location</label><input value={values.location} onChange={(e) => set('location', e.target.value)} className={field} placeholder="Area or city" />{errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}</div>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-5 md:p-6">
        <h2 className="text-lg font-extrabold text-ink">Photos</h2>
        <p className="mt-1 text-xs text-slate-500">Clear photos build buyer trust.</p>
        <div className="mt-5"><ImageUploader files={files} existing={existing} onChange={setFiles} onRemoveExisting={(index) => setExisting((current) => current.filter((_, i) => i !== index))} error={errors.images} /></div>
        <button disabled={loading} className="mt-6 h-12 w-full rounded-xl bg-accent text-sm font-extrabold text-white shadow-sm disabled:opacity-60">{loading ? 'Please wait...' : submitLabel}</button>
      </div>
    </form>
  );
}

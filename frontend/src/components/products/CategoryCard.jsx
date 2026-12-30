import { Link } from 'react-router-dom';
import { Smartphone, Sofa, Shirt, Bike, BookOpen, Laptop, Armchair, Package } from 'lucide-react';
const icons = { smartphone: Smartphone, electronics: Laptop, furniture: Sofa, sofa: Armchair, clothing: Shirt, fashion: Shirt, bike: Bike, books: BookOpen };
export default function CategoryCard({ category }) {
  const name = category.name || category.categoryName || String(category);
  const Icon = icons[name.toLowerCase()] || Package;
  return (
    <Link to={`/products?category=${encodeURIComponent(category.id || name)}`} className="group flex min-w-28 flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-primary/20 hover:shadow-card">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white"><Icon size={23} /></span>
      <span className="mt-3 text-sm font-extrabold text-ink">{name}</span>
    </Link>
  );
}

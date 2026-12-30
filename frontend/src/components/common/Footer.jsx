import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-100 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 lg:px-6">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">Good things deserve a second life. Buy and sell locally with confidence.</p>
        </div>
        <div><h3 className="font-bold text-white">Marketplace</h3><div className="mt-4 space-y-3 text-sm"><Link to="/products">Browse products</Link><br /><Link to="/sell">Sell on ReMart</Link></div></div>
        <div><h3 className="font-bold text-white">Account</h3><div className="mt-4 space-y-3 text-sm"><Link to="/wishlist">Wishlist</Link><br /><Link to="/my-listings">My listings</Link></div></div>
        <div><h3 className="font-bold text-white">Support</h3><p className="mt-4 text-sm text-slate-400">Safe exchanges. Fair prices. A better local marketplace.</p></div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} ReMart. Built for better reuse.</div>
    </footer>
  );
}

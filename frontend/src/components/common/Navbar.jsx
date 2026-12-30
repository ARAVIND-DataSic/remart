import { useState } from 'react';
import { Heart, MapPin, Menu, Plus, UserRound, X, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = user?.location || 'Near you';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 lg:px-6">
        <Logo />
        <button className="hidden items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 lg:flex" aria-label="Select location">
          <MapPin size={17} className="text-primary" />
          <span className="max-w-28 truncate">{location}</span>
          <ChevronDown size={14} />
        </button>
        <SearchBar />
        <nav className="ml-auto hidden items-center gap-2 md:flex">
          <Link to="/wishlist" className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100" aria-label="Wishlist">
            <Heart size={21} />
          </Link>
          {isAuthenticated ? (
            <div className="relative">
              <button onClick={() => setProfile(!profile)} className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-bold text-ink">
                <UserRound size={18} /> <span className="max-w-24 truncate">{user?.name || 'Profile'}</span>
              </button>
              {profile && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-soft">
                  <Link onClick={() => setProfile(false)} to="/profile" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">My profile</Link>
                  <Link onClick={() => setProfile(false)} to="/my-listings" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">My listings</Link>
                  <button onClick={() => { logout(); setProfile(false); navigate('/'); }} className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50">Log out</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="rounded-xl px-3 py-2.5 text-sm font-bold text-ink hover:bg-slate-50">Login</Link>
          )}
          <Link to="/sell" className="flex h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600">
            <Plus size={18} /> Sell
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="ml-auto grid h-10 w-10 place-items-center rounded-xl border border-slate-200 md:hidden" aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <SearchBar compact />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link onClick={() => setOpen(false)} to="/wishlist" className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold">Wishlist</Link>
            <Link onClick={() => setOpen(false)} to="/sell" className="rounded-xl bg-accent px-4 py-3 text-center text-sm font-bold text-white">Sell a product</Link>
            {isAuthenticated ? (
              <>
                <Link onClick={() => setOpen(false)} to="/profile" className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold">Profile</Link>
                <Link onClick={() => setOpen(false)} to="/my-listings" className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold">My listings</Link>
              </>
            ) : (
              <Link onClick={() => setOpen(false)} to="/login" className="col-span-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-white">Login</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

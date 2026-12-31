import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import { wishlistService } from '../services/wishlistService';
import { asList } from '../services/api';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [ids, setIds] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setIds([]);
      return;
    }
    setLoading(true);
    wishlistService.list()
      .then((data) => setIds(asList(data).map((item) => item.id || item.productId)))
      .catch(() => setIds([]))
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  const toggle = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Please log in to save products.');
      return false;
    }
    const exists = ids.includes(productId);
    setIds((current) => exists ? current.filter((id) => id !== productId) : [...current, productId]);
    try {
      exists ? await wishlistService.remove(productId) : await wishlistService.add(productId);
      toast.success(exists ? 'Removed from wishlist' : 'Added to wishlist');
      return true;
    } catch {
      setIds((current) => exists ? [...current, productId] : current.filter((id) => id !== productId));
      return false;
    }
  };

  return (
    <WishlistContext.Provider value={{ ids, loading, toggle, isWishlisted: (id) => ids.includes(id) }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);

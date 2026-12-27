import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const WishlistContext = createContext();
const STORAGE_KEY = 'vedara_wishlist';

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    } catch (err) {
      console.error('Failed to save wishlist:', err);
    }
  }, [wishlist]);

  const isWishlisted = (productId) => wishlist.some((item) => item._id === productId);

  const toggleWishlist = (product) => {
    const exists = isWishlisted(product._id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item._id !== product._id));
      toast('Removed from Wishlist');
    } else {
      setWishlist((prev) => [
        ...prev,
        {
          _id: product._id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          categorySlug: product.categorySlug,
          price: product.price,
          discountPrice: product.discountPrice,
          images: product.images,
          sizes: product.sizes,
          colors: product.colors,
          averageRating: product.averageRating,
          reviewCount: product.reviewCount,
        },
      ]);
      toast.success('Saved to Wishlist');
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item._id !== productId));
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);

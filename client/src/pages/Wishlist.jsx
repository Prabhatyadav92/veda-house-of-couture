import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatINR, getEffectivePrice } from '../utils/formatters';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToBag } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="border-b border-[#E5DDD3] pb-6 mb-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] mb-2">
          Saved Pieces
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2C221E]">
          Your Wishlist ({wishlist.length})
        </h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="border border-[#E5DDD3] bg-[#F2ECE4]/50 p-16 text-center">
          <Heart className="w-10 h-10 text-[#B89758] mx-auto mb-4" strokeWidth={1.3} />
          <h2 className="font-serif text-3xl text-[#2C221E] mb-2">No saved pieces yet</h2>
          <p className="text-xs text-[#6E625B] max-w-md mx-auto mb-8">
            Tap the heart icon on any silhouette to save it here for your wardrobe curation.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#2C221E] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div key={product._id} className="group flex flex-col">
              <div className="relative aspect-[3/4] bg-[#F2ECE4] overflow-hidden mb-3">
                <Link to={`/product/${product.slug || product._id}`}>
                  <img
                    src={product.images?.[0]?.url}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <button
                  onClick={() => removeFromWishlist(product._id)}
                  aria-label="Remove from wishlist"
                  className="absolute top-3 right-3 p-2 bg-[#FAF8F5]/90 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[10px] uppercase tracking-[0.18em] text-[#6E625B]">
                {product.category?.name || product.categorySlug?.replace('-', ' ')}
              </p>
              <Link
                to={`/product/${product.slug || product._id}`}
                className="font-serif text-lg text-[#2C221E] hover:text-[#B89758] line-clamp-1 mt-0.5"
              >
                {product.name}
              </Link>
              <p className="text-sm font-medium text-[#2C221E] mt-1 mb-3">
                {formatINR(getEffectivePrice(product))}
              </p>

              <button
                onClick={() => {
                  addToBag(product);
                  removeFromWishlist(product._id);
                }}
                className="mt-auto w-full border border-[#2C221E] text-[#2C221E] hover:bg-[#2C221E] hover:text-[#FAF8F5] py-2.5 text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

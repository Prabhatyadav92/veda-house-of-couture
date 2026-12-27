import { createContext, useContext, useEffect, useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import { getEffectivePrice } from '../utils/formatters';

const CartContext = createContext();
const STORAGE_KEY = 'vedara_bag';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error('Failed to save bag:', err);
    }
  }, [items]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const addToBag = (product, { size, color, quantity = 1 } = {}) => {
    const selectedSize = size || product.sizes?.[0] || 'M';
    const selectedColor = color || product.colors?.[0]?.name || 'As Shown';

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item._id === product._id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          _id: product._id,
          slug: product.slug,
          name: product.name,
          categoryName: product.category?.name || product.categorySlug || '',
          price: product.price,
          discountPrice: product.discountPrice,
          images: product.images || [],
          sizes: product.sizes || ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
          colors: product.colors || [],
          selectedSize,
          selectedColor,
          quantity,
        },
      ];
    });

    toast.success(`Added ${product.name} to your bag`);
    setIsDrawerOpen(true);
  };

  const removeFromBag = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, quantity) => {
    if (quantity < 1) {
      removeFromBag(index);
      return;
    }
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity } : item))
    );
  };

  const updateItemVariant = (index, { selectedSize, selectedColor }) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              selectedSize: selectedSize ?? item.selectedSize,
              selectedColor: selectedColor ?? item.selectedColor,
            }
          : item
      )
    );
  };

  const clearBag = () => setItems([]);

  const { itemCount, subtotal, originalTotal } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        const effPrice = getEffectivePrice(item);
        acc.itemCount += item.quantity;
        acc.subtotal += effPrice * item.quantity;
        acc.originalTotal += (item.price || effPrice) * item.quantity;
        return acc;
      },
      { itemCount: 0, subtotal: 0, originalTotal: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToBag,
        removeFromBag,
        updateQuantity,
        updateItemVariant,
        clearBag,
        itemCount,
        subtotal,
        originalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export const formatINR = (amount) => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

export const getDiscountPercentage = (price, discountPrice) => {
  if (!discountPrice || discountPrice >= price) return 0;
  return Math.round(((price - discountPrice) / price) * 100);
};

export const getEffectivePrice = (product) => {
  if (product?.discountPrice && product.discountPrice < product.price) {
    return product.discountPrice;
  }
  return product?.price || 0;
};

export const buildBagWhatsAppUrl = (items, whatsappNumber = '919820011223') => {
  const cleanNumber = String(whatsappNumber || '919820011223').replace(/[^0-9]/g, '');
  let total = 0;

  const lines = [
    'Namaste VEDA — House of Couture,',
    '',
    'I would like to enquire about placing an order for the following curated pieces from my bag:',
    '',
  ];

  items.forEach((item, index) => {
    const unitPrice = getEffectivePrice(item);
    const lineTotal = unitPrice * item.quantity;
    total += lineTotal;
    lines.push(
      `${index + 1}. *${item.name}*`,
      `   Size: ${item.selectedSize || 'Standard'} | Color: ${item.selectedColor || 'As shown'} | Qty: ${item.quantity}`,
      `   Price: ${formatINR(lineTotal)}`,
      ''
    );
  });

  lines.push(`*Estimated Total:* ${formatINR(total)}`, '', 'Please share availability, custom sizing options, and next steps.');

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
};

export const buildProductWhatsAppUrl = (
  product,
  { selectedSize, selectedColor, whatsappNumber = '919820011223' } = {}
) => {
  const cleanNumber = String(whatsappNumber || '919820011223').replace(/[^0-9]/g, '');
  const price = formatINR(getEffectivePrice(product));
  const productUrl = typeof window !== 'undefined' ? window.location.href : '';

  const text = [
    'Namaste VEDA — House of Couture,',
    '',
    `I am interested in *${product.name}*`,
    `• Price: ${price}`,
    selectedSize ? `• Preferred Size: ${selectedSize}` : null,
    selectedColor ? `• Preferred Color: ${selectedColor}` : null,
    productUrl ? `• Link: ${productUrl}` : null,
    '',
    'Could you assist me with availability and bespoke sizing?',
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
};

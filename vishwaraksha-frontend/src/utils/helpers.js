// Currency formatting
export const formatCurrency = (amount) => {
  if (amount == null || isNaN(amount)) return '₹0.00';
  return `₹${Number(amount).toFixed(2)}`;
};

// Date formatting
export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Text truncation
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Discount calculation in percentage
export const calculateDiscount = (originalPrice, discountedPrice) => {
  if (!originalPrice || !discountedPrice) return 0;
  const discount = ((originalPrice - discountedPrice) / originalPrice) * 100;
  return Math.round(discount);
};

// Debounce function for search/input
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Weight formatting
export const formatWeight = (weight) => {
  if (!weight) return '—';
  return `${weight} gm`;
};

// ✅ Product image URL helper
export const getProductImageUrl = (image) => {
  const BASE_URL = "http://localhost:8082"; // your backend URL
  if (!image) return "https://via.placeholder.com/100"; // fallback placeholder
  return image.startsWith("http") ? image : `${BASE_URL}${image}`;
};

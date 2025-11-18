import React from 'react';
import { Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, formatWeight } from '../../utils/helpers';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  // -----------------------
  // IMAGE HANDLING
  // -----------------------
  const imageUrl = (() => {
    if (item.images && item.images.length > 0) return item.images[0];
    if (item.imageUrl) return item.imageUrl;
    if (item.imagePath) return item.imagePath;
    if (item.image) return item.image;
    // fallback placeholder
    return `https://via.placeholder.com/100x100/90EE90/000000?text=${encodeURIComponent(item.name.slice(0, 10))}`;
  })();

  return (
    <div className="flex items-center space-x-4 border-b pb-4">
      <div className="w-20 h-20 bg-gray-200 rounded flex-shrink-0 overflow-hidden">
        <img src={imageUrl} alt={item.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 line-clamp-2">{item.name}</h3>
        <p className="text-sm text-gray-500">{formatWeight(item.weight)}</p>
        <p className="text-green-600 font-bold mt-1">{formatCurrency(item.price)}</p>

        <div className="flex items-center space-x-2 mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="w-7 h-7 border rounded flex items-center justify-center hover:bg-gray-100 text-sm"
          >
            -
          </button>
          <span className="w-8 text-center font-medium">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-7 h-7 border rounded flex items-center justify-center hover:bg-gray-100 text-sm"
          >
            +
          </button>
          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

import React from 'react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/helpers';

const CartSummary = () => {
  const { getCartTotal, cart } = useCart();
  const subtotal = getCartTotal();
  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-gray-600">
        <span>Subtotal ({cart.length} items):</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex justify-between text-gray-600">
        <span>Shipping:</span>
        <span>{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
      </div>
      {subtotal < 500 && (
        <p className="text-xs text-green-600">
          Add {formatCurrency(500 - subtotal)} more for FREE shipping!
        </p>
      )}
      <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
        <span>Total:</span>
        <span className="text-green-600">{formatCurrency(total)}</span>
      </div>
    </div>
  );
};

export default CartSummary;

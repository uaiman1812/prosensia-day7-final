import { useCartStore } from '../store/cartStore';
import { useState } from 'react';
import CartSidebar from './CartSidebar';

export default function CartIcon() {
  const totalItems = useCartStore((state) => state.totalItems);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="cart-icon"
      >
        <span className="text-2xl">🛒</span>
        {totalItems > 0 && (
          <span className="cart-count">{totalItems}</span>
        )}
      </button>
      <CartSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
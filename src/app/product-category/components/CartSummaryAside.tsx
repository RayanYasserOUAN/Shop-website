'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

export default function CartSummaryAside() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const loadCart = () => {
    try {
      const stored = localStorage.getItem('shophub_cart');
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      setCartItems(items);
      setTotalItems(items.reduce((s, i) => s + i.quantity, 0));
      setTotalPrice(items.reduce((s, i) => s + i.price * i.quantity, 0));
    } catch {
      setCartItems([]);
      setTotalItems(0);
      setTotalPrice(0);
    }
  };

  useEffect(() => {
    loadCart();
    window.addEventListener('storage', loadCart);
    window.addEventListener('cart-updated', loadCart);
    return () => {
      window.removeEventListener('storage', loadCart);
      window.removeEventListener('cart-updated', loadCart);
    };
  }, []);

  const removeItem = (id: number) => {
    try {
      const stored = localStorage.getItem('shophub_cart');
      const cart: CartItem[] = stored ? JSON.parse(stored) : [];
      const updated = cart.filter((i) => i.id !== id);
      localStorage.setItem('shophub_cart', JSON.stringify(updated));
      window.dispatchEvent(new Event('cart-updated'));
      loadCart();
    } catch {}
  };

  const updateQuantity = (id: number, qty: number) => {
    if (qty < 1) { removeItem(id); return; }
    try {
      const stored = localStorage.getItem('shophub_cart');
      const cart: CartItem[] = stored ? JSON.parse(stored) : [];
      const item = cart.find((i) => i.id === id);
      if (item) item.quantity = qty;
      localStorage.setItem('shophub_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cart-updated'));
      loadCart();
    } catch {}
  };

  return (
    <aside className="aside-panel" aria-label="Cart summary">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="ShoppingCartIcon" size={16} className="text-primary" />
          <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">
            Cart Summary
          </h2>
        </div>
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
          style={{ background: 'var(--primary)' }}
        >
          {totalItems}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <Icon name="ShoppingCartIcon" size={28} className="text-muted-foreground opacity-40" />
          <p className="text-xs text-muted-foreground">Your cart is empty</p>
          <p className="text-xs text-muted-foreground opacity-60">Add products to get started</p>
        </div>
      ) : (
        <div className="space-y-2 mb-4 max-h-52 overflow-y-auto pr-1">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-start gap-2 p-2 rounded-lg border border-border/40" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-card-foreground truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-border/50 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Icon name="MinusIcon" size={10} />
                </button>
                <span className="text-xs font-bold text-foreground w-5 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-border/50 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Icon name="PlusIcon" size={10} />
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-red-400 transition-colors ml-1"
                  aria-label={`Remove ${item.name}`}
                >
                  <Icon name="XMarkIcon" size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Totals */}
      <div className="border-t border-border pt-3 space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Subtotal ({totalItems} items)</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Shipping</span>
          <span className="text-accent font-semibold">{totalPrice > 50 ? 'FREE' : '$4.99'}</span>
        </div>
        <div className="flex justify-between text-sm font-extrabold text-foreground pt-1 border-t border-border">
          <span>Total</span>
          <span className="text-primary">${(totalPrice + (totalPrice > 50 ? 0 : 4.99)).toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout button */}
      <Link
        href="/authentication"
        className="btn-primary w-full justify-center mt-4 text-xs py-3"
        style={{ borderRadius: '0.75rem' }}
      >
        <Icon name="LockClosedIcon" size={13} />
        Proceed to Checkout
      </Link>
    </aside>
  );
}
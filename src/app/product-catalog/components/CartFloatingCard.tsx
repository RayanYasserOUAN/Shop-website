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

export default function CartFloatingCard() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const loadCart = () => {
      try {
        const stored = localStorage.getItem('shophub_cart');
        const items: CartItem[] = stored ? JSON.parse(stored) : [];
        setCartItems(items.slice(0, 2)); // Show only first 2 items
        setTotalItems(items.reduce((s, i) => s + i.quantity, 0));
        setTotalPrice(items.reduce((s, i) => s + i.price * i.quantity, 0));
      } catch {
        setCartItems([]);
      }
    };

    loadCart();
    window.addEventListener('storage', loadCart);
    window.addEventListener('cart-updated', loadCart);
    return () => {
      window.removeEventListener('storage', loadCart);
      window.removeEventListener('cart-updated', loadCart);
    };
  }, []);

  return (
    <div className="absolute top-[35%] right-[-24px] glass-card p-5 rounded-2xl w-60 shadow-2xl animate-float border border-border z-20">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          My Cart
        </span>
        <div className="flex items-center gap-1.5">
          <Icon name="ShoppingCartIcon" size={14} className="text-primary" />
          <span className="text-xs font-bold text-primary">{totalItems} items</span>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-2">Cart is empty</p>
      ) : (
        <div className="space-y-2 mb-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <span className="text-xs text-foreground font-medium truncate max-w-[110px]">{item.name}</span>
              <span className="text-xs text-muted-foreground">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between p-2.5 rounded-xl border border-border bg-muted/30 mb-3">
        <span className="text-xs text-muted-foreground">Total</span>
        <span className="text-sm font-bold text-primary">${totalPrice.toFixed(2)}</span>
      </div>

      <Link
        href="/product-category"
        className="flex items-center gap-1.5 text-xs font-semibold w-max px-2.5 py-1 rounded-lg text-accent"
        style={{ background: 'rgba(0,201,167,0.12)' }}
      >
        <Icon name="CheckCircleIcon" size={12} />
        Continue Shopping
      </Link>
    </div>
  );
}
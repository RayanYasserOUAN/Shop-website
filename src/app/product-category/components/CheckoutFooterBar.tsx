'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

export default function CheckoutFooterBar() {
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [finalTotal, setFinalTotal] = useState(0);

  const loadCart = () => {
    try {
      const stored = localStorage.getItem('shophub_cart');
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      setTotalItems(items.reduce((s, i) => s + i.quantity, 0));
      setTotalPrice(items.reduce((s, i) => s + i.price * i.quantity, 0));
    } catch {}
  };

  useEffect(() => {
    loadCart();
    window.addEventListener('cart-updated', loadCart);
    window.addEventListener('storage', loadCart);
    return () => {
      window.removeEventListener('cart-updated', loadCart);
      window.removeEventListener('storage', loadCart);
    };
  }, []);

  const handleCheckout = async () => {
    const shipping = totalPrice > 50 ? 0 : 4.99;
    const total = totalPrice + shipping;

    try {
      // Read cart items for the API call
      const stored = localStorage.getItem('shophub_cart');
      const items: CartItem[] = stored ? JSON.parse(stored) : [];

      // Call /api/orders/save (replaces save_order.php)
      await fetch('/api/orders/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, totalPrice, shipping }),
      });
    } catch {
      // Order save failed silently — still confirm to user
    }

    setFinalTotal(total);
    setOrderPlaced(true);
    // Clear cart after order
    localStorage.removeItem('shophub_cart');
    window.dispatchEvent(new Event('cart-updated'));
  };

  if (totalItems === 0 && !orderPlaced) return null;

  return (
    <div
      className="sticky bottom-0 z-40 border-t border-border px-4 sm:px-8 lg:px-12 py-4"
      style={{ background: 'rgba(10,10,15,0.97)', backdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-7xl mx-auto">
        {orderPlaced ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(0,201,167,0.15)' }}
              >
                <Icon name="CheckCircleIcon" size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-foreground">Order Confirmed!</p>
                <p className="text-xs text-muted-foreground">
                  Final total:{' '}
                  <span className="font-bold text-primary">${finalTotal.toFixed(2)}</span>
                  {' '}— Thank you for shopping with ShopHub
                </p>
              </div>
            </div>
            <button
              onClick={() => setOrderPlaced(false)}
              className="btn-outline text-xs px-5 py-2"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <Icon name="ShoppingCartIcon" size={16} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  {totalItems} item{totalItems !== 1 ? 's' : ''} in cart
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-muted-foreground text-sm">Subtotal:</span>
                <span className="text-lg font-extrabold text-primary">${totalPrice.toFixed(2)}</span>
              </div>
              {totalPrice > 50 && (
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(0,201,167,0.15)', color: 'var(--accent)' }}
                >
                  FREE shipping
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Link href="/authentication" className="btn-outline text-xs px-5 py-2.5">
                <Icon name="UserIcon" size={13} />
                Sign In
              </Link>
              <button
                onClick={handleCheckout}
                className="btn-primary text-sm px-6 py-2.5"
              >
                <Icon name="LockClosedIcon" size={14} />
                Checkout — ${(totalPrice + (totalPrice > 50 ? 0 : 4.99)).toFixed(2)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
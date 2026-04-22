'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface CartItem {
  id: number;
  quantity: number;
}

const navLinks = [
  { label: 'Home', href: '/product-catalog' },
  { label: 'Electronics', href: '/product-category?cat=electronics' },
  { label: 'Clothing', href: '/product-category?cat=clothing' },
  { label: 'Books', href: '/product-category?cat=books' },
];

export default function Header() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const loadCartCount = () => {
    try {
      const stored = localStorage.getItem('shophub_cart');
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      setCartCount(items.reduce((s, i) => s + i.quantity, 0));
    } catch {
      setCartCount(0);
    }
  };

  useEffect(() => {
    loadCartCount();
    window.addEventListener('cart-updated', loadCartCount);
    window.addEventListener('storage', loadCartCount);
    return () => {
      window.removeEventListener('cart-updated', loadCartCount);
      window.removeEventListener('storage', loadCartCount);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
        style={{
          background: scrolled ? 'rgba(10,10,15,0.95)' : 'rgba(10,10,15,0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/product-catalog" className="flex items-center gap-2.5 group">
            <AppLogo size={36} />
            <span className="text-xl font-extrabold tracking-tight text-foreground group-hover:text-primary transition-colors hidden sm:block">
              ShopHub
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link text-sm font-semibold ${
                  pathname === link.href.split('?')[0] ? 'active' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Cart icon */}
            <Link
              href="/product-category"
              className="relative p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <Icon name="ShoppingCartIcon" size={20} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center"
                  style={{ background: 'var(--primary)', fontSize: '10px' }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Sign In CTA */}
            <Link
              href="/authentication"
              className="hidden sm:flex btn-primary text-xs px-4 py-2"
              style={{ borderRadius: '0.625rem' }}
            >
              <Icon name="UserIcon" size={13} />
              Sign In
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 md:hidden transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ background: 'var(--secondary)', borderLeft: '1px solid var(--border)' }}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-border">
          <span className="font-extrabold text-foreground">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground"
            aria-label="Close menu"
          >
            <Icon name="XMarkIcon" size={20} />
          </button>
        </div>
        <nav className="flex flex-col p-5 gap-1" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === link.href.split('?')[0]
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/40'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t border-border mt-3 pt-3">
            <Link
              href="/authentication"
              className="btn-primary w-full justify-center py-3"
              style={{ borderRadius: '0.75rem' }}
            >
              <Icon name="UserIcon" size={14} />
              Sign In to Checkout
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
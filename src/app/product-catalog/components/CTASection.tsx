import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-8 lg:px-12 relative overflow-hidden border-b border-border">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(232,80,10,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-5">
          Ready to start shopping?
        </h2>
        <p className="text-muted-foreground font-light text-lg mb-10 leading-relaxed">
          Join thousands of satisfied customers. Browse our full catalog across Electronics, Clothing, and Books.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/product-category" className="btn-primary text-base px-8 py-3.5 justify-center">
            <Icon name="ShoppingBagIcon" size={18} />
            Shop All Products
          </Link>
          <Link href="/authentication" className="btn-outline text-base px-8 py-3.5 justify-center">
            <Icon name="UserIcon" size={18} />
            Sign In to Checkout
          </Link>
        </div>

        <p className="text-muted-foreground text-xs mt-6">
          Free shipping on orders over $50 · 30-day returns · Secure checkout
        </p>
      </div>
    </section>
  );
}
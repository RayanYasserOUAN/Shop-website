import React, { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CategoryHero from './components/CategoryHero';
import ProductGrid from './components/ProductGrid';
import ReturnPolicyAside from './components/ReturnPolicyAside';
import CartSummaryAside from './components/CartSummaryAside';
import CheckoutFooterBar from './components/CheckoutFooterBar';

function ProductCategoryContent() {
  return (
    <main className="flex-1 pt-16">
      <CategoryHero />

      {/* Main content + asides layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main product sections */}
          <div className="flex-1 min-w-0">
            <ProductGrid />
          </div>

          {/* Sticky asides */}
          <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0 flex flex-col gap-6">
            <ReturnPolicyAside />
            <CartSummaryAside />
          </aside>
        </div>
      </div>

      <CheckoutFooterBar />
    </main>
  );
}

export default function ProductCategoryPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <Suspense fallback={<div className="flex-1 pt-16" />}>
        <ProductCategoryContent />
      </Suspense>
      <Footer />
    </div>
  );
}
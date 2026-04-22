import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import CategoryBentoGrid from './components/CategoryBentoGrid';
import StatsTrustBar from './components/StatsTrustBar';
import FeaturedProducts from './components/FeaturedProducts';
import CTASection from './components/CTASection';

export default function ProductCatalogPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsTrustBar />
        <CategoryBentoGrid />
        <FeaturedProducts />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
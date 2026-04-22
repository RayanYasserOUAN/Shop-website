'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import CartFloatingCard from './CartFloatingCard';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Cursor parallax effect on blobs
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xRatio = (clientX / innerWidth - 0.5) * 2;
      const yRatio = (clientY / innerHeight - 0.5) * 2;

      const blob1 = hero.querySelector('.hero-blob-1') as HTMLElement;
      const blob2 = hero.querySelector('.hero-blob-2') as HTMLElement;
      if (blob1) blob1.style.transform = `translate(${xRatio * 20}px, ${yRatio * 20}px)`;
      if (blob2) blob2.style.transform = `translate(${xRatio * -15}px, ${yRatio * -15}px)`;
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-8 lg:px-12 border-b border-border">

      {/* Atmospheric blobs */}
      <div
        className="hero-blob-1 absolute top-[-5%] left-[-8%] w-[480px] h-[480px] blob-primary opacity-50 transition-transform duration-700 ease-out pointer-events-none"
        aria-hidden="true" />

      <div
        className="hero-blob-2 absolute bottom-[-10%] right-[-5%] w-[380px] h-[380px] blob-accent opacity-40 transition-transform duration-700 ease-out pointer-events-none"
        aria-hidden="true" />


      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`
        }}
        aria-hidden="true" />


      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left column — 5 cols */}
        <div className="lg:col-span-5 flex flex-col gap-7">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 self-start glass-card px-3 py-1.5 rounded-full border border-border">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs font-semibold text-muted-foreground tracking-wide uppercase">
              New Arrivals — Spring 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-foreground">
            Shop Bold,{' '}
            <span className="gradient-text">Shop Smart.</span>
          </h1>

          <p className="text-lg font-light leading-relaxed text-muted-foreground max-w-lg">
            Discover thousands of products across Electronics, Clothing, and Books — all in one vibrant marketplace built for modern shoppers.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mt-1">
            <Link href="/product-catalog#categories" className="btn-primary text-base h-13 px-8 py-3.5 justify-center">
              <Icon name="ShoppingBagIcon" size={18} />
              Browse Categories
            </Link>
            <Link href="/product-category" className="btn-outline text-base h-13 px-8 py-3.5 justify-center">
              <Icon name="SparklesIcon" size={18} />
              View All Products
            </Link>
          </div>

          {/* Social proof avatars */}
          <div className="flex items-center gap-4 pt-4 border-t border-border/50 mt-2">
            <div className="flex -space-x-3">
              {[
              'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop',
              'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop',
              'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop'].
              map((src, i) =>
              <div key={i} className="w-9 h-9 rounded-full border-2 overflow-hidden" style={{ borderColor: 'var(--background)' }}>
                  <AppImage
                  src={src}
                  alt={`Happy ShopHub customer ${i + 1}`}
                  width={36}
                  height={36}
                  className="w-full h-full object-cover" />

                </div>
              )}
              <div
                className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold text-foreground bg-muted"
                style={{ borderColor: 'var(--background)' }}>

                +5k
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 stars">
                {[...Array(5)].map((_, i) =>
                <Icon key={i} name="StarIcon" size={13} variant="solid" className="text-yellow-400" />
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">Trusted by 5,000+ shoppers</p>
            </div>
          </div>
        </div>

        {/* Right column — 7 cols */}
        <div className="lg:col-span-7 relative h-[480px] lg:h-[560px] w-full hidden lg:block">
          <div className="grid grid-cols-12 grid-rows-6 gap-4 h-full w-full">
            {/* Tall main image */}
            <div className="col-span-5 row-span-6 rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-2xl">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1f9964772-1775296689211.png"
                alt="Vibrant electronics and gadgets displayed on dark shelving in a modern retail store"
                width={400}
                height={560}
                className="w-full h-full object-cover img-grayscale group-hover:scale-105 transition-transform duration-700"
                priority />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>Electronics</p>
                <h3 className="text-lg font-bold tracking-tight">Latest Gadgets</h3>
              </div>
            </div>

            {/* Top right wide image */}
            <div className="col-span-7 row-span-3 rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-2xl">
              <AppImage
                src="https://images.unsplash.com/photo-1632486336131-78b3f72f3eb3"
                alt="Bright and airy clothing store with colorful garments on racks, well-lit open space"
                width={560}
                height={280}
                className="w-full h-full object-cover img-grayscale group-hover:scale-105 transition-transform duration-700" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 right-4 glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-semibold text-white">Trending</span>
              </div>
              <div className="absolute bottom-4 left-5">
                <p className="text-sm font-bold text-white">Fashion & Clothing</p>
              </div>
            </div>

            {/* Bottom right image */}
            <div className="col-span-4 row-span-3 rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-2xl">
              <AppImage
                src="https://images.unsplash.com/photo-1724665411259-22df6ca40030"
                alt="Well-lit bookstore with colorful book spines arranged on wooden shelves"
                width={280}
                height={280}
                className="w-full h-full object-cover img-grayscale group-hover:scale-105 transition-transform duration-700" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-sm font-bold text-white">Books</p>
              </div>
            </div>

            {/* Spinning circular element */}
            <div className="col-span-3 row-span-3 flex items-center justify-center relative">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg
                  className="w-full h-full absolute animate-spin-slow text-muted-foreground"
                  viewBox="0 0 100 100"
                  aria-hidden="true">

                  <path
                    id="heroCircle"
                    d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="transparent" />

                  <text className="text-[7px] uppercase font-bold tracking-widest fill-current">
                    <textPath href="#heroCircle">
                      • Shop Now • Discover • ShopHub • Shop Now • Discover •
                    </textPath>
                  </text>
                </svg>
                <Link
                  href="/product-catalog#categories"
                  className="w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg z-10"
                  style={{ background: 'var(--primary)' }}
                  aria-label="Browse categories">

                  <Icon name="ArrowUpRightIcon" size={22} className="text-white" />
                </Link>
              </div>
            </div>
          </div>

          {/* Floating cart summary card */}
          <CartFloatingCard />
        </div>
      </div>
    </section>);

}
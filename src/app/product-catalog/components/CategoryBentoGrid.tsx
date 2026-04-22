import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

/**
 * BENTO GRID AUDIT
 * Array has 4 items: [Electronics(cs-2), Clothing(cs-1), Books(cs-1), ShopFeature(cs-2)]
 *
 * Grid map (3-col, auto-rows-[360px]):
 * Row 1: [col-1+2: Electronics cs-2 rs-1] [col-3: Clothing cs-1 rs-1]
 * Row 2: [col-1: Books cs-1 rs-1]         [col-2+3: ShopFeature cs-2 rs-1]
 *
 * Placed 4/4 cards ✓
 */

const categories = [
{
  id: 'electronics',
  name: 'Electronics',
  tagline: 'Gadgets & Tech',
  description: 'Latest smartphones, laptops, headphones, and smart home devices at competitive prices.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f9964772-1775296689211.png",
  imageAlt: 'Vibrant electronics store display with bright screens, gadgets, and colorful LED lighting in a modern retail setting',
  href: '/product-category?cat=electronics',
  colSpan: 'md:col-span-2',
  accentColor: '#00C9A7',
  itemCount: '420+ items'
},
{
  id: 'clothing',
  name: 'Clothing',
  tagline: 'Fashion & Style',
  description: 'Trending outfits, seasonal collections, and everyday essentials.',
  image: "https://images.unsplash.com/photo-1621261027519-a71ac66d5a68",
  imageAlt: 'Bright airy clothing boutique with colorful garments on display racks, natural light streaming in',
  href: '/product-category?cat=clothing',
  colSpan: 'md:col-span-1',
  accentColor: '#E8500A',
  itemCount: '350+ items'
},
{
  id: 'books',
  name: 'Books',
  tagline: 'Knowledge & Stories',
  description: 'From bestsellers to academic titles — every genre, every topic.',
  image: "https://images.unsplash.com/photo-1677498398073-a5c336c47c97",
  imageAlt: 'Colorful bookstore interior with bright spines arranged on well-lit wooden shelves',
  href: '/product-category?cat=books',
  colSpan: 'md:col-span-1',
  accentColor: '#A78BFA',
  itemCount: '280+ items'
}];


export default function CategoryBentoGrid() {
  return (
    <section id="categories" className="py-20 px-4 sm:px-8 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-5">
          <div>
            <span className="text-primary font-bold tracking-wide text-xs mb-2 block uppercase">
              Shop by Category
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Three Worlds to Explore
            </h2>
          </div>
          <Link
            href="/product-category"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group font-medium">

            View all products
            <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[360px]">
          {/* Row 1: Electronics (col-span-2) + Clothing (col-span-1) */}
          {/* Row 2: Books (col-span-1) + Feature card (col-span-2) */}

          {/* Card: Electronics — col-span-2 */}
          <article className={`${categories?.[0]?.colSpan} relative rounded-2xl overflow-hidden group cursor-pointer border border-border/50 p-0`}>
            <AppImage
              src={categories?.[0]?.image}
              alt={categories?.[0]?.imageAlt}
              fill
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 66vw" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-0 p-7 w-full">
              <div className="flex justify-between items-end">
                <div>
                  <span
                    className="category-badge mb-2"
                    style={{ background: `${categories?.[0]?.accentColor}22`, color: categories?.[0]?.accentColor }}>

                    <Icon name="BoltIcon" size={10} variant="solid" />
                    {categories?.[0]?.tagline}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mb-1.5">{categories?.[0]?.name}</h3>
                  <p className="text-neutral-300 text-sm font-light line-clamp-2 max-w-sm">{categories?.[0]?.description}</p>
                </div>
                <Link
                  href={categories?.[0]?.href}
                  className="glass-card px-4 py-2 rounded-full text-sm font-bold text-white hover:bg-white/20 transition-colors flex-shrink-0 ml-4">

                  {categories?.[0]?.itemCount}
                </Link>
              </div>
            </div>
          </article>

          {/* Card: Clothing — col-span-1 */}
          <article className={`${categories?.[1]?.colSpan} relative rounded-2xl overflow-hidden group cursor-pointer border border-border/50 p-0`}>
            <AppImage
              src={categories?.[1]?.image}
              alt={categories?.[1]?.imageAlt}
              fill
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 p-6 w-full">
              <span
                className="category-badge mb-2"
                style={{ background: `${categories?.[1]?.accentColor}22`, color: categories?.[1]?.accentColor }}>

                <Icon name="HeartIcon" size={10} variant="solid" />
                {categories?.[1]?.tagline}
              </span>
              <h3 className="text-xl font-extrabold text-white">{categories?.[1]?.name}</h3>
              <p className="text-neutral-400 text-xs uppercase tracking-wider mt-0.5">{categories?.[1]?.itemCount}</p>
            </div>
          </article>

          {/* Card: Books — col-span-1 */}
          <article className={`${categories?.[2]?.colSpan} relative rounded-2xl overflow-hidden group cursor-pointer border border-border/50 p-0`}>
            <AppImage
              src={categories?.[2]?.image}
              alt={categories?.[2]?.imageAlt}
              fill
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 p-6 w-full">
              <span
                className="category-badge mb-2"
                style={{ background: `${categories?.[2]?.accentColor}22`, color: categories?.[2]?.accentColor }}>

                <Icon name="BookOpenIcon" size={10} variant="solid" />
                {categories?.[2]?.tagline}
              </span>
              <h3 className="text-xl font-extrabold text-white">{categories?.[2]?.name}</h3>
              <p className="text-neutral-400 text-xs uppercase tracking-wider mt-0.5">{categories?.[2]?.itemCount}</p>
            </div>
          </article>

          {/* Feature card — col-span-2 */}
          <div
            className="md:col-span-2 relative rounded-2xl overflow-hidden glass-card p-8 md:p-10 flex flex-col justify-center items-start group hover:bg-white/5 transition-colors border border-border">

            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
              style={{ background: 'rgba(232,80,10,0.15)' }}>

              <Icon name="ShieldCheckIcon" size={22} className="text-primary" />
            </div>
            <h3 className="text-2xl font-extrabold text-foreground mb-3">
              Secure Checkout & Easy Returns
            </h3>
            <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-lg">
              Every purchase is protected. Shop with confidence — 30-day hassle-free returns, encrypted payments, and dedicated customer support available 7 days a week.
            </p>
            <Link
              href="/product-category"
              className="mt-6 text-foreground font-bold text-sm flex items-center gap-2 group/link hover:gap-3 transition-all">

              Start shopping
              <Icon name="ArrowRightIcon" size={14} className="group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}
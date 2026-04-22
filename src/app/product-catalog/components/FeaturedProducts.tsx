'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const featuredProducts = [
{
  id: 101,
  name: 'Sony WH-1000XM5 Headphones',
  category: 'Electronics',
  categoryColor: '#00C9A7',
  price: 349.99,
  originalPrice: 399.99,
  rating: 4.9,
  reviews: 1240,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_13c1b7db7-1772147463184.png",
  imageAlt: 'Premium black wireless headphones on a clean white background, studio product shot',
  badge: 'Best Seller'
},
{
  id: 102,
  name: 'Classic Oxford Shirt — Navy',
  category: 'Clothing',
  categoryColor: '#E8500A',
  price: 59.99,
  originalPrice: 89.99,
  rating: 4.7,
  reviews: 580,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b057bb86-1772302879817.png",
  imageAlt: 'Neatly folded navy blue oxford shirt on a bright light background',
  badge: 'Sale'
},
{
  id: 103,
  name: 'Atomic Habits — James Clear',
  category: 'Books',
  categoryColor: '#A78BFA',
  price: 14.99,
  originalPrice: 24.99,
  rating: 4.8,
  reviews: 3200,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_163c2d52d-1771151553058.png",
  imageAlt: 'Colorful bestselling self-help book cover on a bright bookstore shelf',
  badge: 'Top Rated'
},
{
  id: 104,
  name: 'iPad Air M2 — 11 inch',
  category: 'Electronics',
  categoryColor: '#00C9A7',
  price: 599.99,
  originalPrice: 649.99,
  rating: 4.8,
  reviews: 890,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d6c5caa2-1771365654925.png",
  imageAlt: 'Sleek modern tablet device with colorful interface on bright background',
  badge: 'New'
}];


export default function FeaturedProducts() {
  const [addedIds, setAddedIds] = useState<number[]>([]);

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
    try {
      const stored = localStorage.getItem('shophub_cart');
      const cart = stored ? JSON.parse(stored) : [];
      const existing = cart.find((i: {id: number;}) => i.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1, category: product.category });
      }
      localStorage.setItem('shophub_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cart-updated'));
      setAddedIds((prev) => [...prev, product.id]);
      setTimeout(() => setAddedIds((prev) => prev.filter((id) => id !== product.id)), 1500);
    } catch {}
  };

  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-5">
          <div>
            <span className="text-accent font-bold tracking-wide text-xs mb-2 block uppercase">
              Hand-Picked for You
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Featured Products
            </h2>
          </div>
          <Link
            href="/product-category"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group font-medium">

            View all products
            <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product, idx) =>
          <article key={product.id} className="product-card flex flex-col" style={{ animationDelay: `${idx * 0.1}s` }}>
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <AppImage
                src={product.image}
                alt={product.imageAlt}
                fill
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />

                {/* Badge */}
                <div
                className="absolute top-3 left-3 category-badge"
                style={{ background: `${product.categoryColor}22`, color: product.categoryColor }}>

                  {product.badge}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-4 gap-2.5">
                <span className="text-xs font-bold uppercase tracking-wide" style={{ color: product.categoryColor }}>
                  {product.category}
                </span>
                <h3 className="text-sm font-bold text-card-foreground leading-snug">{product.name}</h3>

                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) =>
                  <Icon
                    key={i}
                    name="StarIcon"
                    size={11}
                    variant={i < Math.floor(product.rating) ? 'solid' : 'outline'}
                    className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-muted-foreground'} />

                  )}
                  </div>
                  <span className="text-xs text-muted-foreground">({product.reviews.toLocaleString()})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mt-auto">
                  <span className="text-lg font-extrabold text-primary">${product.price.toFixed(2)}</span>
                  <span className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                </div>

                {/* Add to cart */}
                <button
                onClick={() => handleAddToCart(product)}
                className="btn-primary w-full justify-center text-xs py-2.5"
                style={{ borderRadius: '0.625rem' }}>

                  {addedIds.includes(product.id) ?
                <>
                      <Icon name="CheckIcon" size={13} />
                      Added!
                    </> :

                <>
                      <Icon name="ShoppingCartIcon" size={13} />
                      Add to Cart
                    </>
                }
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}
'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
  imageAlt: string;
  rating: number;
  reviews: number;
  category: string;
  badge?: string;
}

const allProducts: Record<string, Product[]> = {
  electronics: [
  {
    id: 1,
    name: 'Sony WH-1000XM5 Headphones',
    price: 349.99,
    originalPrice: 399.99,
    description: 'Industry-leading noise cancellation with 30-hour battery life and premium sound quality. Foldable design for portability.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1119295e3-1765076790006.png",
    imageAlt: 'Premium black wireless over-ear headphones on clean white background, studio shot',
    rating: 4.9,
    reviews: 1240,
    category: 'Electronics',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Samsung Galaxy Tab S9',
    price: 499.99,
    originalPrice: 549.99,
    description: 'Powerful Android tablet with AMOLED display, S Pen included. Perfect for work, study, and entertainment.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d6c5caa2-1771365654925.png",
    imageAlt: 'Modern Android tablet with colorful screen on bright white surface',
    rating: 4.7,
    reviews: 680,
    category: 'Electronics',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Logitech MX Master 3S Mouse',
    price: 99.99,
    originalPrice: 119.99,
    description: 'Ultra-precise tracking, customizable buttons, and ergonomic design for all-day comfort and productivity.',
    image: "https://images.unsplash.com/photo-1615946093254-f2a117fbba29",
    imageAlt: 'Sleek dark ergonomic computer mouse on bright desk surface',
    rating: 4.8,
    reviews: 2100,
    category: 'Electronics'
  },
  {
    id: 4,
    name: 'Apple AirPods Pro (3rd Gen)',
    price: 249.99,
    originalPrice: 279.99,
    description: 'Active noise cancellation, Transparency mode, and Adaptive Audio. Up to 30 hours total listening time.',
    image: "https://images.unsplash.com/photo-1727174659485-0567349669d2",
    imageAlt: 'White wireless earbuds in charging case on bright background, product shot',
    rating: 4.9,
    reviews: 3400,
    category: 'Electronics',
    badge: 'Top Rated'
  },
  {
    id: 5,
    name: 'Anker 65W USB-C Charger',
    price: 39.99,
    originalPrice: 49.99,
    description: 'Fast charging for laptops, tablets, and phones simultaneously. Compact foldable design.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13690ee6a-1766347158726.png",
    imageAlt: 'Compact white USB-C charger on bright clean surface',
    rating: 4.6,
    reviews: 870,
    category: 'Electronics'
  },
  {
    id: 6,
    name: 'Mechanical Keyboard — RGB',
    price: 129.99,
    originalPrice: 159.99,
    description: 'Tactile Cherry MX switches, per-key RGB lighting, and aluminum frame for a premium typing experience.',
    image: "https://images.unsplash.com/photo-1679533662330-457ca8447e7d",
    imageAlt: 'Colorful RGB mechanical keyboard glowing on dark desk surface',
    rating: 4.7,
    reviews: 430,
    category: 'Electronics',
    badge: 'Sale'
  }],

  clothing: [
  {
    id: 7,
    name: 'Classic Oxford Shirt — Navy',
    price: 59.99,
    originalPrice: 89.99,
    description: 'Premium 100% cotton Oxford weave. Timeless fit, perfect for casual and semi-formal occasions.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b057bb86-1772302879817.png",
    imageAlt: 'Neatly folded navy blue oxford button-down shirt on bright white background',
    rating: 4.7,
    reviews: 580,
    category: 'Clothing',
    badge: 'Sale'
  },
  {
    id: 8,
    name: 'Slim Fit Chino Pants — Khaki',
    price: 49.99,
    originalPrice: 69.99,
    description: 'Stretch chino fabric with a modern slim fit. Versatile for work and weekend wear.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f83aa4fa-1764678418915.png",
    imageAlt: 'Khaki slim fit chino pants laid flat on clean bright surface',
    rating: 4.5,
    reviews: 320,
    category: 'Clothing'
  },
  {
    id: 9,
    name: 'Graphic Tee — "Explore"',
    price: 24.99,
    originalPrice: 34.99,
    description: 'Soft 100% organic cotton tee with a bold minimalist print. Unisex sizing available.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b5444226-1772983259328.png",
    imageAlt: 'White graphic t-shirt with minimal bold print on bright studio background',
    rating: 4.6,
    reviews: 210,
    category: 'Clothing',
    badge: 'Popular'
  },
  {
    id: 10,
    name: 'Puffer Jacket — Midnight Black',
    price: 119.99,
    originalPrice: 149.99,
    description: 'Lightweight yet warm puffer jacket with water-resistant shell. Perfect for autumn and winter.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19fcaf449-1767009663850.png",
    imageAlt: 'Black puffer winter jacket on bright clean display background',
    rating: 4.8,
    reviews: 460,
    category: 'Clothing',
    badge: 'New'
  },
  {
    id: 11,
    name: 'Running Sneakers — White',
    price: 89.99,
    originalPrice: 119.99,
    description: 'Breathable mesh upper with responsive cushioning. Ideal for daily runs and gym sessions.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_198ff7d26-1772712886080.png",
    imageAlt: 'Clean white running sneakers on bright background, side view',
    rating: 4.7,
    reviews: 890,
    category: 'Clothing'
  },
  {
    id: 12,
    name: 'Wool Beanie — Charcoal',
    price: 19.99,
    originalPrice: 29.99,
    description: 'Soft merino wool blend beanie. Stretchy fit, available in 8 colors.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1708f80fb-1772207130667.png",
    imageAlt: 'Charcoal gray knit beanie on bright clean background',
    rating: 4.4,
    reviews: 145,
    category: 'Clothing'
  }],

  books: [
  {
    id: 13,
    name: 'Atomic Habits — James Clear',
    price: 14.99,
    originalPrice: 24.99,
    description: 'The #1 New York Times bestseller. A proven framework for improving every day through tiny changes.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_100b16b89-1772863843580.png",
    imageAlt: 'Orange and black bestselling self-help book on colorful bookshelf background',
    rating: 4.8,
    reviews: 3200,
    category: 'Books',
    badge: 'Top Rated'
  },
  {
    id: 14,
    name: 'Clean Code — Robert C. Martin',
    price: 39.99,
    originalPrice: 49.99,
    description: 'A handbook of agile software craftsmanship. Essential reading for every professional developer.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1558fe120-1766762151261.png",
    imageAlt: 'Technical programming book with colorful code on screen in background',
    rating: 4.9,
    reviews: 2100,
    category: 'Books',
    badge: 'Dev Pick'
  },
  {
    id: 15,
    name: 'The Alchemist — Paulo Coelho',
    price: 12.99,
    originalPrice: 18.99,
    description: 'A magical tale about following your dreams. One of the most beloved novels of all time.',
    image: "https://images.unsplash.com/photo-1652221749388-119e6dab7e2c",
    imageAlt: 'Gold and teal classic novel book on warm wooden table surface',
    rating: 4.7,
    reviews: 4800,
    category: 'Books'
  },
  {
    id: 16,
    name: 'Sapiens — Yuval Noah Harari',
    price: 16.99,
    originalPrice: 22.99,
    description: 'A brief history of humankind. From the Stone Age to the present, a sweeping narrative of our species.',
    image: "https://images.unsplash.com/photo-1712086286629-6abc445867f6",
    imageAlt: 'Colorful history book on well-lit bookstore shelf surrounded by other books',
    rating: 4.8,
    reviews: 2900,
    category: 'Books',
    badge: 'Popular'
  },
  {
    id: 17,
    name: 'Deep Work — Cal Newport',
    price: 13.99,
    originalPrice: 19.99,
    description: 'Rules for focused success in a distracted world. A must-read for anyone seeking peak productivity.',
    image: "https://images.unsplash.com/photo-1708265648819-eb917a7172c4",
    imageAlt: 'Blue productivity book on clean bright desk with coffee cup',
    rating: 4.6,
    reviews: 1400,
    category: 'Books'
  },
  {
    id: 18,
    name: 'Introduction to Algorithms (CLRS)',
    price: 79.99,
    originalPrice: 99.99,
    description: 'The definitive computer science textbook. Comprehensive coverage of algorithms and data structures.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bc798293-1766765831662.png",
    imageAlt: 'Large academic computer science textbook on bright study desk',
    rating: 4.9,
    reviews: 870,
    category: 'Books',
    badge: 'Academic'
  }]

};

const categoryColors: Record<string, string> = {
  electronics: '#00C9A7',
  clothing: '#E8500A',
  books: '#A78BFA'
};

export default function ProductGrid() {
  const searchParams = useSearchParams();
  const [cat, setCat] = useState('electronics');
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  useEffect(() => {
    const param = searchParams.get('cat') || 'electronics';
    const resolved = param in allProducts ? param : 'electronics';
    setCat(resolved);
    // Initialize quantities
    const qMap: Record<number, number> = {};
    (allProducts[resolved] || []).forEach((p) => {qMap[p.id] = 1;});
    setQuantities(qMap);
  }, [searchParams]);

  const products = allProducts[cat] ?? allProducts['electronics'];
  const accentColor = categoryColors[cat] ?? '#E8500A';

  const handleQuantityChange = (id: number, val: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, val) }));
  };

  const handleAddToCart = (product: Product) => {
    const qty = quantities[product.id] ?? 1;
    try {
      const stored = localStorage.getItem('shophub_cart');
      const cart = stored ? JSON.parse(stored) : [];
      const existing = cart.find((i: {id: number;}) => i.id === product.id);
      if (existing) {
        existing.quantity += qty;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: qty,
          category: product.category
        });
      }
      localStorage.setItem('shophub_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cart-updated'));
      setAddedIds((prev) => [...prev, product.id]);
      setTimeout(() => setAddedIds((prev) => prev.filter((id) => id !== product.id)), 1800);
    } catch {}
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-extrabold text-foreground">
          {products.length} Products
        </h2>
        <span className="text-xs text-muted-foreground font-medium">
          Sorted by: Best Match
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((product) =>
        <article key={product.id} className="product-card flex flex-col">
            {/* Image */}
            <div className="relative overflow-hidden h-52">
              <AppImage
              src={product.image}
              alt={product.imageAlt}
              fill
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />

              {/* Badge */}
              {product.badge &&
            <div
              className="absolute top-3 left-3 category-badge"
              style={{ background: `${accentColor}22`, color: accentColor }}>

                  {product.badge}
                </div>
            }
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-4 gap-2">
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
                <span className="text-xs text-muted-foreground">
                  {product.rating} ({product.reviews.toLocaleString()})
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mt-0.5">
                {product.description}
              </p>

              {/* Price */}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg font-extrabold text-primary">${product.price.toFixed(2)}</span>
                <span className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="text-xs font-bold" style={{ color: accentColor }}>
                  -{Math.round((product.originalPrice - product.price) / product.originalPrice * 100)}%
                </span>
              </div>

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-3 mt-auto pt-2">
                <div className="flex items-center gap-2">
                  <label htmlFor={`qty-${product.id}`} className="text-xs text-muted-foreground font-semibold">
                    Qty:
                  </label>
                  <input
                  id={`qty-${product.id}`}
                  type="number"
                  min={1}
                  value={quantities[product.id] ?? 1}
                  onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value, 10) || 1)}
                  className="qty-input"
                  aria-label={`Quantity for ${product.name}`} />

                </div>
                <button
                onClick={() => handleAddToCart(product)}
                className="btn-primary flex-1 justify-center text-xs py-2.5"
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
            </div>
          </article>
        )}
      </div>
    </section>);

}
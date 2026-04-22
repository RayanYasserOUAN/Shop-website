'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

const categoryMeta: Record<string, {
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  bg: string;
}> = {
  electronics: {
    name: 'Electronics',
    tagline: 'Gadgets & Tech',
    description: 'The latest smartphones, laptops, audio gear, and smart home devices.',
    icon: 'BoltIcon',
    color: '#00C9A7',
    bg: 'rgba(0,201,167,0.08)',
  },
  clothing: {
    name: 'Clothing',
    tagline: 'Fashion & Style',
    description: 'Trending outfits, seasonal collections, and everyday wardrobe essentials.',
    icon: 'HeartIcon',
    color: '#E8500A',
    bg: 'rgba(232,80,10,0.08)',
  },
  books: {
    name: 'Books',
    tagline: 'Knowledge & Stories',
    description: 'Bestsellers, academic titles, fiction, non-fiction, and everything in between.',
    icon: 'BookOpenIcon',
    color: '#A78BFA',
    bg: 'rgba(167,139,250,0.08)',
  },
};

export default function CategoryHero() {
  const searchParams = useSearchParams();
  const [cat, setCat] = useState('electronics');

  useEffect(() => {
    const param = searchParams.get('cat') || 'electronics';
    setCat(param in categoryMeta ? param : 'electronics');
  }, [searchParams]);

  const meta = categoryMeta[cat] ?? categoryMeta['electronics'];

  return (
    <section
      className="px-4 sm:px-8 lg:px-12 py-10 border-b border-border relative overflow-hidden"
      style={{ background: meta.bg }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `${meta.color}22` }}
            >
              <Icon name={meta.icon as 'BoltIcon'} size={18} style={{ color: meta.color }} />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: meta.color }}>
              {meta.tagline}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-2">
            {meta.name}
          </h1>
          <p className="text-muted-foreground text-sm max-w-lg">{meta.description}</p>
        </div>

        {/* Category switcher */}
        <nav className="flex gap-2 flex-wrap" aria-label="Product categories">
          {Object.entries(categoryMeta).map(([key, val]) => (
            <Link
              key={key}
              href={`/product-category?cat=${key}`}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                cat === key
                  ? 'text-white shadow-md'
                  : 'glass-card text-muted-foreground hover:text-foreground'
              }`}
              style={cat === key ? { background: val.color } : {}}
            >
              {val.name}
            </Link>
          ))}
          <Link
            href="/product-catalog"
            className="px-4 py-2 rounded-full text-xs font-bold glass-card text-muted-foreground hover:text-foreground transition-all flex items-center gap-1.5"
          >
            <Icon name="HomeIcon" size={11} />
            Catalog
          </Link>
        </nav>
      </div>
    </section>
  );
}
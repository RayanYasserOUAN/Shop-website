import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border px-4 sm:px-8 lg:px-12 py-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo + brand */}
        <div className="flex items-center gap-2.5">
          <AppLogo size={32} />
          <span className="font-extrabold text-base tracking-tight text-foreground hidden sm:block">
            ShopHub
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2" aria-label="Footer navigation">
          <Link href="/product-catalog" className="nav-link text-sm font-medium">
            Catalog
          </Link>
          <Link href="/product-category?cat=electronics" className="nav-link text-sm font-medium">
            Electronics
          </Link>
          <Link href="/product-category?cat=clothing" className="nav-link text-sm font-medium">
            Clothing
          </Link>
          <Link href="/product-category?cat=books" className="nav-link text-sm font-medium">
            Books
          </Link>
          <Link href="/authentication" className="nav-link text-sm font-medium">
            Sign In
          </Link>
        </nav>

        {/* Social + copyright */}
        <div className="flex items-center gap-5">
          <div className="flex gap-3">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              <Icon name="HeartIcon" size={18} />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <Icon name="ChatBubbleLeftIcon" size={18} />
            </a>
          </div>
          <span className="text-muted-foreground text-xs">
            © 2026 ShopHub
          </span>
        </div>
      </div>

      {/* Student info (per assignment requirements) */}
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-border/50">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span>👤</span>
            <span className="font-medium">Student Full Name</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>📧</span>
            <span>student@umbb.dz</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>🆔</span>
            <span>Group / Section — UMBB · Dept. Computer Science</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
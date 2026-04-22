import React from 'react';
import Icon from '@/components/ui/AppIcon';

const stats = [
  { value: '15k+', label: 'Products Listed', icon: 'TagIcon' as const },
  { value: '24k', label: 'Happy Customers', icon: 'FaceSmileIcon' as const },
  { value: '3', label: 'Product Categories', icon: 'Squares2X2Icon' as const },
  { value: '4.9★', label: 'Average Rating', icon: 'StarIcon' as const },
];

export default function StatsTrustBar() {
  return (
    <section
      className="border-y border-border"
      style={{ background: 'rgba(18,18,30,0.5)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center md:items-start gap-1.5">
              <div className="flex items-center gap-2">
                <Icon name={stat.icon} size={16} className="text-primary" />
                <span className="text-2xl font-extrabold tracking-tight text-foreground">
                  {stat.value}
                </span>
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
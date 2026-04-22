import React from 'react';
import Icon from '@/components/ui/AppIcon';

const policyItems = [
  { icon: 'TruckIcon' as const, title: 'Free Shipping', text: 'On all orders over $50. Standard delivery 3-5 business days.' },
  { icon: 'ArrowPathIcon' as const, title: '30-Day Returns', text: 'Not satisfied? Return any item within 30 days for a full refund — no questions asked.' },
  { icon: 'ShieldCheckIcon' as const, title: 'Secure Payments', text: 'All transactions are encrypted with 256-bit SSL. Your data is always protected.' },
  { icon: 'ChatBubbleLeftRightIcon' as const, title: '24/7 Support', text: 'Our support team is available around the clock via chat, email, or phone.' },
  { icon: 'GiftIcon' as const, title: 'Gift Wrapping', text: 'Add a personal touch — gift wrapping available for $4.99 per item.' },
  { icon: 'CreditCardIcon' as const, title: 'Flexible Payment', text: 'Pay in 4 interest-free installments with ShopHub Pay. No hidden fees.' },
  { icon: 'TruckIcon' as const, title: 'Express Delivery', text: 'Need it fast? Express shipping available for next-day delivery in select areas.' },
  { icon: 'ArrowPathIcon' as const, title: 'Easy Exchanges', text: 'Wrong size or color? Exchange items for free within 15 days of purchase.' },
];

// Duplicate for seamless auto-scroll loop
const scrollItems = [...policyItems, ...policyItems];

export default function ReturnPolicyAside() {
  return (
    <aside className="aside-panel" aria-label="Shopping guidelines and return policy">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="InformationCircleIcon" size={16} className="text-accent" />
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">
          Shopping Guidelines
        </h2>
      </div>

      {/* Auto-scrolling policy text */}
      <div className="auto-scroll-container rounded-xl overflow-hidden border border-border/50" style={{ background: 'rgba(0,201,167,0.04)' }}>
        <div className="auto-scroll-text">
          {scrollItems.map((item, idx) => (
            <div key={idx} className="flex gap-3 p-3 border-b border-border/30 last:border-b-0">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(0,201,167,0.12)' }}
              >
                <Icon name={item.icon} size={12} className="text-accent" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground mb-0.5">{item.title}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
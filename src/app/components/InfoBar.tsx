import React from 'react';
import Icon from '@/components/ui/AppIcon';

const infoItems = [
  {
    icon: 'PhoneIcon' as const,
    label: 'Call Us',
    value: '095033 25744',
    href: 'tel:+919503325744',
  },
  {
    icon: 'MapPinIcon' as const,
    label: 'Location',
    value: 'Kharbi, Nagpur, Maharashtra 440034',
    href: 'https://maps.app.goo.gl/sqefKJb7gXWJj8bBA',
  },
  {
    icon: 'ClockIcon' as const,
    label: 'Hours',
    value: 'Open Daily · Closes 10:30 PM',
    href: null,
  },
  {
    icon: 'StarIcon' as const,
    label: 'Rating',
    value: '5.0 Stars · 61+ Reviews',
    href: null,
  },
];

export default function InfoBar() {
  return (
    <div className="bg-primary text-primary-foreground py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {infoItems.map((item) => {
            const content = (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary-foreground/10 flex items-center justify-center shrink-0">
                  <Icon name={item.icon} size={18} variant="solid" className="text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-primary-foreground/60 uppercase tracking-wide">{item.label}</p>
                  <p className="text-sm font-semibold text-primary-foreground truncate">{item.value}</p>
                </div>
              </div>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="hover:bg-primary-foreground/10 rounded-xl p-2 transition-colors"
              >
                {content}
              </a>
            ) : (
              <div key={item.label} className="p-2">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
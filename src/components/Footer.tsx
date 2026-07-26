import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + Brand */}
          <div className="flex items-center gap-2">
            <AppLogo size={28} />
            <span className="font-bold text-sm text-primary">ANAND Speciality Clinic</span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="/services" className="hover:text-foreground transition-colors">Services</Link>
            <Link href="/appointment" className="hover:text-foreground transition-colors">Appointments</Link>
            <Link href="/reviews" className="hover:text-foreground transition-colors">Reviews</Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </nav>

          {/* Social + Copyright */}
          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href="https://wa.me/919503325744"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-1.5 rounded-lg hover:text-accent hover:bg-light-green transition-colors"
            >
              <Icon name="ChatBubbleLeftEllipsisIcon" size={18} />
            </a>
            <a
              href="tel:+919503325744"
              aria-label="Call clinic"
              className="p-1.5 rounded-lg hover:text-primary hover:bg-muted transition-colors"
            >
              <Icon name="PhoneIcon" size={18} />
            </a>
            <span className="text-xs text-muted-foreground ml-2">© 2026 ANAND Clinic</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
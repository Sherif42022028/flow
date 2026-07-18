'use client';

import Link from 'next/link';
import { MessageSquare, ShieldCheck, RefreshCw, Truck } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201035269808';

  return (
    <footer className="bg-bg-secondary border-t border-border mt-auto transition-colors duration-300">
      {/* Trust badges section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-border/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center p-4">
            <Truck className="h-8 w-8 text-gold mb-3 animate-pulse" />
            <h4 className="text-sm font-bold uppercase tracking-wider mb-1">Cash on Delivery</h4>
            <p className="text-xs text-text-secondary">Pay only when you receive and inspect your items.</p>
          </div>
          <div className="flex flex-col items-center p-4">
            <RefreshCw className="h-8 w-8 text-gold mb-3" />
            <h4 className="text-sm font-bold uppercase tracking-wider mb-1">14-Day Returns</h4>
            <p className="text-xs text-text-secondary">Unworn items with tags can be returned within 14 days.</p>
          </div>
          <div className="flex flex-col items-center p-4">
            <ShieldCheck className="h-8 w-8 text-gold mb-3" />
            <h4 className="text-sm font-bold uppercase tracking-wider mb-1">Secure Ordering</h4>
            <p className="text-xs text-text-secondary">Orders processed directly by our team via WhatsApp.</p>
          </div>
        </div>
      </div>

      {/* Main footer contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xl font-bold tracking-widest text-foreground">
              <img src="/logo.png" alt="FLOW Logo" className="h-5 w-auto" />
              FLOW<span className="text-gold">.</span>
            </h3>
            <p className="text-sm text-text-secondary">
              Youth streetwear fashion. Minimalist aesthetics blended with gold detailing. Wear the vibe. No limits.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/flow.brand1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href={`https://wa.me/${whatsAppNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-gold transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-text-secondary hover:text-gold transition-colors">
                  Shop Catalog
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-text-secondary hover:text-gold transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-text-secondary hover:text-gold transition-colors">
                  FAQs & Support
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-text-secondary hover:text-gold transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-text-secondary hover:text-gold transition-colors font-semibold">
                  Admin Portal 🔒
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>Cairo, Egypt</li>
              <li>WhatsApp: +{whatsAppNumber}</li>
              <li>Email: contact@flowlabel.com</li>
              <li className="text-xs italic pt-2">Available Daily 10 AM - 10 PM</li>
            </ul>
          </div>

          {/* Column 4: Newsletter Mockup */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">Stay Gilded</h4>
            <p className="text-sm text-text-secondary">
              Sign up for notifications on new drop releases and exclusive offers.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-l-md focus:outline-none focus:border-gold text-foreground transition-all duration-300"
                required
              />
              <button
                type="submit"
                className="px-4 bg-gold hover:bg-gold-hover text-black font-bold text-xs uppercase tracking-wider rounded-r-md transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center text-xs text-text-secondary space-y-4 md:space-y-0">
          <div>
            &copy; {currentYear} FLOW Label. All rights reserved.
          </div>
          <div className="flex items-center gap-1 bg-background px-3 py-1.5 rounded-full border border-border">
            <span>Made with ❤️ in Egypt</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

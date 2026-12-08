import { useState, type FormEvent } from 'react';
import { MessageSquare } from 'lucide-react';
import type { CategoryFilter } from '../types';
import { FourCircles } from './FourCircles';

interface FooterProps {
  onSelectCategory: (cat: CategoryFilter) => void;
  onOpenSizeGuide: () => void;
  onOpenOrderTrack: () => void;
  onOpenInfoModal: (topic: 'returns' | 'faq' | 'privacy' | 'whatsapp') => void;
}

export function Footer({
  onSelectCategory,
  onOpenSizeGuide,
  onOpenOrderTrack,
  onOpenInfoModal,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  const scrollToCollection = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    const el = document.getElementById('new-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-dark-outline-variant">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="font-display text-headline-md uppercase text-dark-on-surface">
                7 RANE
              </span>
              <FourCircles filled={4} size="sm" theme="dark" />
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
              YOUR YEAR. YOUR IDENTITY. (3YI). Minimalist luxury streetwear crafted for
              individuality, durability, and everyday comfort.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenInfoModal('whatsapp')}
                className="inline-flex items-center gap-2 border border-dark-outline px-4 py-2.5 font-label text-label-md uppercase text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </button>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 flex flex-col gap-3 items-start">
            <h3 className="font-headline text-label-lg uppercase text-dark-on-surface mb-1">
              Shop
            </h3>
            <button
              type="button"
              onClick={() => scrollToCollection('new')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              New Arrivals
            </button>
            <a
              href="#best-sellers"
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              Best Sellers
            </a>
            <button
              type="button"
              onClick={() => scrollToCollection('tees')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              T-Shirts
            </button>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              Size Guide
            </button>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-2 flex flex-col gap-3 items-start">
            <h3 className="font-headline text-label-lg uppercase text-dark-on-surface mb-1">
              Client Care
            </h3>
            <button
              type="button"
              onClick={onOpenOrderTrack}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              Order Tracking
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('returns')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              Returns &amp; Exchanges
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('faq')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('privacy')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-headline text-label-lg uppercase text-dark-on-surface">
              Early Access
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
              Join the 3YI list for private drops and restocks.
            </p>
            <form className="flex gap-0" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for early access"
                className="flex-1 min-w-0 bg-dark-surface-container-low border border-dark-outline-variant px-4 py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-on-surface focus:outline-none"
              />
              <button
                type="submit"
                className="bg-light-surface-container-lowest text-light-on-surface px-6 py-3 font-headline text-label-lg uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                {joined ? 'JOINED' : 'Join'}
              </button>
            </form>
            {joined && (
              <p className="font-label text-label-md text-dark-on-surface-variant">
                Confirmed — you are on the Series 01 private release list.
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-label text-label-md text-dark-on-surface-variant">
            © 2026 7 RANE. ALL RIGHTS RESERVED.
          </p>
          <p className="font-label text-label-md text-dark-on-surface-variant">
            3YI · COD &amp; SECURE CARD CHECKOUT
          </p>
        </div>
      </div>
    </footer>
  );
}

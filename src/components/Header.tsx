import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { FourCircles } from './FourCircles';
import type { CategoryFilter, Product } from '../types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory: (cat: CategoryFilter) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrderTrack: () => void;
  onOpenPaymentInfo: () => void;
  onOpenSizeGuide: () => void;
  matchingProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export function Header({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenOrderTrack,
  onOpenPaymentInfo,
  onOpenSizeGuide,
  matchingProducts,
  onSelectProduct,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (cat: CategoryFilter | null, targetId: string) => {
    if (cat) {
      onSelectCategory(cat);
    }
    setMobileMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant py-2 px-4 sm:px-8">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <FourCircles
              filled={4}
              size="sm"
              theme="dark"
              label="7 RANE Four-Circle Quality Standard"
            />
            <span className="font-label text-label-md uppercase tracking-widest truncate">
              3YI · SERIES 01 HEAVYWEIGHT COLLECTION NOW LIVE
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={onOpenPaymentInfo}
              className="font-label text-label-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              COD &amp; CARD ACCEPTED
            </button>
            <button
              type="button"
              onClick={onOpenOrderTrack}
              className="font-label text-label-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              TRACK ORDER
            </button>
          </div>
        </div>
      </div>

      {/* Primary Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-6">
          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Primary Navigation (Left) */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => handleNavClick('new', 'new-collection')}
              className="font-headline text-label-lg uppercase text-light-on-surface hover:text-light-on-surface-variant transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('tees', 'new-collection')}
              className="font-headline text-label-lg uppercase text-light-on-surface hover:text-light-on-surface-variant transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              T-Shirts
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(null, 'best-sellers')}
              className="font-headline text-label-lg uppercase text-light-on-surface hover:text-light-on-surface-variant transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Best Sellers
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(null, 'brand-story')}
              className="font-headline text-label-lg uppercase text-light-on-surface hover:text-light-on-surface-variant transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
          </nav>

          {/* Center Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
          >
            <span className="font-display text-headline-md tracking-tight text-light-on-surface uppercase">
              7 RANE
            </span>
            <span className="hidden sm:inline-flex">
              <FourCircles filled={4} size="sm" theme="light" />
            </span>
          </a>

          {/* Utility Actions (Right) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenOrderTrack}
              aria-label="Track orders and account"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change relative cursor-pointer"
            >
              <Heart
                className="w-[18px] h-[18px]"
                strokeWidth={1.75}
                fill={wishlistCount > 0 ? 'currentColor' : 'none'}
              />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-light-primary" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className="inline-flex items-center gap-2 px-3 h-10 text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary"
              >
                <span className="font-label text-label-md tabular-nums">{cartCount}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-light-outline-variant bg-light-surface-container-low px-5 sm:px-8 lg:px-12 py-4">
            <div className="max-w-[1440px] mx-auto">
              <div className="flex items-center gap-4">
                <Search className="w-5 h-5 text-light-on-surface-variant shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search heavyweight tees, washed obsidian, 320 GSM..."
                  aria-label="Search garments"
                  className="w-full bg-transparent border-0 p-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-light-on-surface-variant hover:text-light-on-surface p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {searchQuery.trim().length > 0 && (
                <div className="mt-4 pt-4 border-t border-light-outline-variant">
                  {matchingProducts.length === 0 ? (
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      No garments found matching &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      {matchingProducts.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct(item);
                            setSearchOpen(false);
                          }}
                          className="flex items-center gap-3 px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change text-left cursor-pointer"
                        >
                          <span className="font-headline text-label-lg uppercase text-light-on-surface">
                            {item.name}
                          </span>
                          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-5 py-6 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleNavClick('new', 'new-collection')}
              className="text-left font-headline text-title-md uppercase text-light-on-surface py-2 border-b border-light-outline-variant"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('tees', 'new-collection')}
              className="text-left font-headline text-title-md uppercase text-light-on-surface py-2 border-b border-light-outline-variant"
            >
              T-Shirts
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(null, 'best-sellers')}
              className="text-left font-headline text-title-md uppercase text-light-on-surface py-2 border-b border-light-outline-variant"
            >
              Best Sellers
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(null, 'brand-story')}
              className="text-left font-headline text-title-md uppercase text-light-on-surface py-2 border-b border-light-outline-variant"
            >
              About
            </button>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWishlist();
                }}
                className="px-4 py-2.5 border border-light-outline-variant font-label text-label-md uppercase text-light-on-surface"
              >
                Wishlist ({wishlistCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrderTrack();
                }}
                className="px-4 py-2.5 border border-light-outline-variant font-label text-label-md uppercase text-light-on-surface"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSizeGuide();
                }}
                className="px-4 py-2.5 border border-light-outline-variant font-label text-label-md uppercase text-light-on-surface"
              >
                Size Guide
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

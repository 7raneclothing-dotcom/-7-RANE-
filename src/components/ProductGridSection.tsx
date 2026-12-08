import { useState } from 'react';
import { Heart } from 'lucide-react';
import type { CategoryFilter, GarmentSize, Product } from '../types';
import { FourCircles } from './FourCircles';
import { ResilientImage } from './ResilientImage';

interface ProductGridSectionProps {
  products: Product[];
  activeFilter: CategoryFilter;
  onFilterChange: (filter: CategoryFilter) => void;
  searchQuery: string;
  onClearSearch: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, color: string, size: GarmentSize) => void;
  onOpenProduct: (product: Product, selectedColor?: string) => void;
}

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'best', label: 'Best Sellers' },
  { id: 'tees', label: 'T-Shirts' },
];

export function ProductGridSection({
  products,
  activeFilter,
  onFilterChange,
  searchQuery,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
}: ProductGridSectionProps) {
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>({});

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeFilter === 'all' || product.categories.includes(activeFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      product.name.toLowerCase().includes(q) ||
      product.fullName.toLowerCase().includes(q) ||
      product.primaryColor.toLowerCase().includes(q) ||
      `${product.gsm} gsm`.includes(q) ||
      product.swatches.some((s) => s.name.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="new-collection"
      className="py-16 lg:py-24 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-light-outline-variant pb-6 mb-10">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant tracking-widest">
            01. SEASONLESS ARCHIVE
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-light-on-surface text-balance">
            New Collection
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 sm:gap-4"
          role="tablist"
          aria-label="Product categories"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`px-4 py-2 font-headline text-label-lg uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {searchQuery.trim().length > 0 && (
        <div className="mb-8 flex items-center justify-between gap-4 px-4 py-3 bg-light-surface-container-low border border-light-outline-variant">
          <p className="font-body text-body-md text-light-on-surface">
            Showing <span className="font-label tabular-nums">{visibleProducts.length}</span>{' '}
            result{visibleProducts.length === 1 ? '' : 's'} for &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="font-label text-label-md uppercase underline text-light-on-surface hover:text-light-on-surface-variant cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}

      {visibleProducts.length === 0 ? (
        <div className="py-16 px-6 border border-light-outline-variant bg-light-surface-container-low text-center flex flex-col items-center gap-4">
          <FourCircles filled={4} size="md" theme="light" />
          <h3 className="font-headline text-title-lg uppercase text-light-on-surface">
            No matching essentials
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Try resetting your category filter or search terms to browse the full 3YI Seasonless Archive.
          </p>
          <button
            type="button"
            onClick={() => {
              onFilterChange('all');
              onClearSearch();
            }}
            className="px-6 py-3 bg-light-primary text-light-on-primary font-headline text-label-lg uppercase tracking-widest cursor-pointer"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {visibleProducts.map((product) => {
            const activeColor = selectedColors[product.id] ?? product.primaryColor;
            const activeSize: GarmentSize = selectedSizes[product.id] ?? 'L';
            const isWished = wishlistIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-light-surface"
              >
                <div>
                  <div className="relative aspect-[3/4] w-full bg-light-surface-container-low overflow-hidden mb-4">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, activeColor)}
                      aria-label={`View details for ${product.fullName}`}
                      className="w-full h-full block cursor-pointer"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.alt}
                        fallbackTitle={product.name}
                        fallbackSubtitle={`${product.gsm} GSM · ${activeColor}`}
                        className="w-full h-full object-cover transition-transform duration-media-zoom group-hover:scale-[1.03]"
                      />
                    </button>

                    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface uppercase pointer-events-none">
                      <span className="font-label text-label-md">{product.badge}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWished
                          ? `Remove ${product.fullName} from wishlist`
                          : `Add ${product.fullName} to wishlist`
                      }
                      aria-pressed={isWished}
                      className={`absolute top-3 right-3 w-9 h-9 border border-light-outline-variant inline-flex items-center justify-center transition-colors duration-state-change cursor-pointer ${
                        isWished
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest/90 text-light-on-surface hover:bg-light-primary hover:text-light-on-primary'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        strokeWidth={1.75}
                        fill={isWished ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, activeColor)}
                      className="text-left font-headline text-title-md text-light-on-surface hover:underline underline-offset-4 cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {activeColor} · {product.gsm} GSM
                    </p>
                    <FourCircles
                      filled={4}
                      size="sm"
                      theme="light"
                      label="4 out of 4 quality circles"
                    />
                  </div>

                  {/* Interactive Swatches & Size Selector Trigger */}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2" role="group" aria-label="Colorways">
                      {product.swatches.map((swatch) => {
                        const isSelected = activeColor === swatch.name;
                        return (
                          <button
                            key={swatch.name}
                            type="button"
                            onClick={() =>
                              setSelectedColors((prev) => ({
                                ...prev,
                                [product.id]: swatch.name,
                              }))
                            }
                            title={swatch.name}
                            aria-label={`Select ${swatch.name} colorway`}
                            aria-pressed={isSelected}
                            style={{ backgroundColor: swatch.hex }}
                            className={`w-3.5 h-3.5 rounded-full transition-all cursor-pointer ${
                              swatch.bordered ? 'border border-light-outline-variant' : ''
                            } ${
                              isSelected ? 'ring-1 ring-offset-2 ring-light-primary' : ''
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1" role="group" aria-label="Quick size">
                      {(['S', 'M', 'L', 'XL'] as GarmentSize[]).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                          }
                          className={`font-label text-label-sm px-1.5 py-0.5 transition-colors cursor-pointer ${
                            activeSize === sz
                              ? 'bg-light-primary text-light-on-primary'
                              : 'text-light-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onQuickAdd(product, activeColor, activeSize)}
                  className="mt-4 w-full border border-light-primary bg-light-surface-container-lowest text-light-on-surface py-3 font-headline text-label-lg uppercase tracking-widest hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  Quick Add — {activeSize}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

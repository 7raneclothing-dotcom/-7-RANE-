import { useState } from 'react';
import { Heart, Ruler, X } from 'lucide-react';
import { SIZE_GUIDE_ROWS } from '../data/catalog';
import type { GarmentSize, Product } from '../types';
import { FourCircles } from './FourCircles';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  initialColor?: string;
  isWished: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: GarmentSize) => void;
  onBuyNow: (product: Product, color: string, size: GarmentSize) => void;
}

export function ProductDetailModal({
  product,
  initialColor,
  isWished,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState(
    initialColor || product?.primaryColor || ''
  );
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [showSizeTable, setShowSizeTable] = useState(false);

  if (!product) return null;

  const activeColor =
    product.swatches.some((s) => s.name === selectedColor)
      ? selectedColor
      : product.primaryColor;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.fullName}
    >
      <div
        className="fixed inset-0 bg-dark-surface-container-lowest/75"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant grid grid-cols-1 md:grid-cols-2">
        {/* Left Image */}
        <div className="aspect-[3/4] md:aspect-auto bg-light-surface-container-low relative">
          <ResilientImage
            src={product.image}
            alt={product.alt}
            fallbackTitle={product.name}
            fallbackSubtitle={`${product.gsm} GSM · ${activeColor}`}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-4 left-4 px-2.5 py-1 bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md uppercase">
            {product.badge}
          </span>
        </div>

        {/* Right Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  3YI ARCHIVE
                </span>
                <FourCircles filled={4} size="sm" theme="light" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-9 h-9 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {product.fullName}
              </h2>
              <span className="font-label text-title-lg text-light-on-surface tabular-nums shrink-0">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="mt-2 font-label text-label-md text-light-on-surface-variant uppercase">
              {product.fabricSpec}
            </p>

            <p className="mt-4 font-body text-body-md text-light-on-surface-variant text-pretty">
              {product.description}
            </p>

            {/* Colorway Selector */}
            <div className="mt-6 pt-5 border-t border-light-outline-variant">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Colorway: <strong className="text-light-on-surface">{activeColor}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.swatches.map((swatch) => {
                  const active = swatch.name === activeColor;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      aria-label={`Select ${swatch.name}`}
                      style={{ backgroundColor: swatch.hex }}
                      className={`w-6 h-6 rounded-full cursor-pointer ${
                        swatch.bordered ? 'border border-light-outline-variant' : ''
                      } ${active ? 'ring-2 ring-offset-2 ring-light-primary' : ''}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Size: <strong className="text-light-on-surface">{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeTable((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 font-label text-label-md uppercase underline text-light-on-surface hover:text-light-on-surface-variant cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{showSizeTable ? 'Hide Measurements' : 'Size Measurements'}</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 font-label text-label-md uppercase border transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeTable && (
                <div className="mt-4 border border-light-outline-variant bg-light-surface-container-low p-3">
                  <table className="w-full text-left font-label text-label-sm tabular-nums">
                    <thead>
                      <tr className="border-b border-light-outline-variant text-light-on-surface-variant">
                        <th className="py-1.5">SIZE</th>
                        <th className="py-1.5">CHEST</th>
                        <th className="py-1.5">LENGTH</th>
                        <th className="py-1.5">SHOULDER</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_GUIDE_ROWS.map((row) => (
                        <tr
                          key={row.size}
                          className={`border-b border-light-outline-variant/50 last:border-0 ${
                            row.size === selectedSize ? 'font-bold text-light-on-surface' : ''
                          }`}
                        >
                          <td className="py-1.5">{row.size}</td>
                          <td className="py-1.5">{row.chest}</td>
                          <td className="py-1.5">{row.length}</td>
                          <td className="py-1.5">{row.shoulder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="mt-3 font-body text-body-md text-light-on-surface-variant">
                {product.fitNotes}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeColor, selectedSize);
                  onClose();
                }}
                className="flex-1 bg-light-primary text-light-on-primary py-4 px-6 font-headline text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                Add to Bag — {selectedSize}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWished ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-14 border flex items-center justify-center transition-colors duration-state-change cursor-pointer ${
                  isWished
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'border-light-outline-variant text-light-on-surface hover:border-light-primary'
                }`}
              >
                <Heart className="w-5 h-5" fill={isWished ? 'currentColor' : 'none'} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onBuyNow(product, activeColor, selectedSize);
                onClose();
              }}
              className="w-full border border-light-primary bg-light-surface-container-lowest text-light-on-surface py-3.5 font-headline text-label-lg uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
            >
              Buy Now (COD or Card)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

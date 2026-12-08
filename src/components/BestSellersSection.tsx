import type { GarmentSize, Product } from '../types';
import { FourCircles } from './FourCircles';
import { ResilientImage } from './ResilientImage';

interface BestSellersSectionProps {
  signatureProduct: Product;
  secondaryProduct: Product;
  onAddToCart: (product: Product, color: string, size: GarmentSize) => void;
  onBuyNow: (product: Product, color: string, size: GarmentSize) => void;
  onOpenProduct: (product: Product) => void;
}

export function BestSellersSection({
  signatureProduct,
  secondaryProduct,
  onAddToCart,
  onBuyNow,
  onOpenProduct,
}: BestSellersSectionProps) {
  return (
    <section
      id="best-sellers"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant tracking-widest">
              02. MOST REQUESTED
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-light-on-surface">
              Best Sellers
            </h2>
          </div>
          <a
            href="#new-collection"
            className="font-headline text-label-lg uppercase text-light-on-surface underline underline-offset-4 hover:text-light-on-surface-variant whitespace-nowrap shrink-0"
          >
            View All Essentials
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Featured Large Best Seller */}
          <div className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 md:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenProduct(signatureProduct)}
              className="aspect-[3/4] md:aspect-auto bg-light-surface-container overflow-hidden block cursor-pointer"
              aria-label={`Inspect ${signatureProduct.fullName}`}
            >
              <ResilientImage
                src={signatureProduct.image}
                alt={`7 RANE Signature ${signatureProduct.fullName}`}
                fallbackTitle={signatureProduct.name}
                fallbackSubtitle={`${signatureProduct.gsm} GSM`}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-media-zoom"
              />
            </button>
            <div className="p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    SIGNATURE PIECE
                  </span>
                  <FourCircles
                    filled={4}
                    size="md"
                    theme="light"
                    label="4 out of 4 quality circles"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProduct(signatureProduct)}
                  className="text-left font-headline text-headline-md text-light-on-surface hover:underline underline-offset-4 cursor-pointer"
                >
                  {signatureProduct.fullName} — {signatureProduct.gsm} GSM
                </button>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {signatureProduct.description}
                </p>
                <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-4">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    SIZES: XS / S / M / L / XL / XXL
                  </span>
                  <span className="font-label text-title-lg text-light-on-surface tabular-nums shrink-0">
                    ${signatureProduct.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(signatureProduct, signatureProduct.primaryColor, 'L')
                  }
                  className="flex-1 bg-light-primary text-light-on-primary py-4 px-6 font-headline text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onBuyNow(signatureProduct, signatureProduct.primaryColor, 'L')
                  }
                  className="flex-1 border border-light-primary bg-light-surface-container-lowest text-light-on-surface py-4 px-6 font-headline text-label-lg uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Best Seller Card */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between">
            <button
              type="button"
              onClick={() => onOpenProduct(secondaryProduct)}
              className="aspect-[4/3] bg-light-surface-container overflow-hidden block cursor-pointer"
              aria-label={`Inspect ${secondaryProduct.fullName}`}
            >
              <ResilientImage
                src={secondaryProduct.image}
                alt={secondaryProduct.fullName}
                fallbackTitle={secondaryProduct.name}
                fallbackSubtitle={`${secondaryProduct.gsm} GSM`}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-media-zoom"
              />
            </button>
            <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(secondaryProduct)}
                    className="font-headline text-title-lg text-light-on-surface hover:underline underline-offset-4 cursor-pointer text-left"
                  >
                    {secondaryProduct.name}
                  </button>
                  <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                    ${secondaryProduct.price.toFixed(2)}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {secondaryProduct.primaryColor} · {secondaryProduct.gsm} GSM Combed Jersey
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddToCart(secondaryProduct, secondaryProduct.primaryColor, 'L')
                }
                className="w-full bg-light-primary text-light-on-primary py-3.5 font-headline text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

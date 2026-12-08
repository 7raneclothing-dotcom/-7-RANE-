import { useState, type FormEvent } from 'react';
import { PackageCheck, Trash2, X } from 'lucide-react';
import { SIZE_GUIDE_ROWS } from '../data/catalog';
import type { GarmentSize, LookbookPost, OrderRecord, Product } from '../types';
import { FourCircles } from './FourCircles';
import { ResilientImage } from './ResilientImage';

export type UtilityModalType =
  | null
  | 'wishlist'
  | 'track'
  | 'size-guide'
  | 'payment'
  | 'returns'
  | 'faq'
  | 'privacy'
  | 'whatsapp';

interface UtilityModalsProps {
  activeModal: UtilityModalType;
  selectedLook: LookbookPost | null;
  products: Product[];
  wishlistIds: string[];
  orders: OrderRecord[];
  onClose: () => void;
  onCloseLook: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: GarmentSize) => void;
  onOpenProductById: (productId: string) => void;
}

export function UtilityModals({
  activeModal,
  selectedLook,
  products,
  wishlistIds,
  orders,
  onClose,
  onCloseLook,
  onToggleWishlist,
  onAddToCart,
  onOpenProductById,
}: UtilityModalsProps) {
  const [lookupId, setLookupId] = useState(orders[0]?.orderId || '7R-1042');
  const [searchedOrder, setSearchedOrder] = useState<OrderRecord | null>(
    orders[0] || null
  );
  const [notFoundId, setNotFoundId] = useState('');

  if (selectedLook) {
    const linkedProduct = products.find((p) => p.id === selectedLook.featuredProductId);
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label="Lookbook detail"
      >
        <div
          className="fixed inset-0 bg-dark-surface-container-lowest/80"
          onClick={onCloseLook}
        />
        <div className="relative z-10 w-full max-w-3xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="aspect-square bg-light-surface-container-low">
            <ResilientImage
              src={selectedLook.image}
              alt={selectedLook.alt}
              fallbackTitle="7 RANE"
              fallbackSubtitle={selectedLook.handle}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  {selectedLook.handle}
                </span>
                <button
                  type="button"
                  onClick={onCloseLook}
                  aria-label="Close lookbook"
                  className="w-9 h-9 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-4 font-body text-body-lg text-light-on-surface text-pretty">
                {selectedLook.caption}
              </p>
            </div>

            {linkedProduct && (
              <div className="border-t border-light-outline-variant pt-5 flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      Featured Piece
                    </p>
                    <p className="font-headline text-title-md text-light-on-surface">
                      {linkedProduct.fullName}
                    </p>
                  </div>
                  <span className="font-label text-label-md tabular-nums">
                    ${linkedProduct.price.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onCloseLook();
                    onOpenProductById(linkedProduct.id);
                  }}
                  className="w-full bg-light-primary text-light-on-primary py-3.5 font-headline text-label-lg uppercase tracking-widest cursor-pointer"
                >
                  Shop Featured Piece
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!activeModal) return null;

  const wishedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleOrderSearch = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().replace(/^#/, '').toUpperCase();
    const match = orders.find((o) => o.orderId.toUpperCase() === cleaned);
    if (match) {
      setSearchedOrder(match);
      setNotFoundId('');
    } else {
      setSearchedOrder(null);
      setNotFoundId(cleaned);
    }
  };

  const modalTitleMap: Record<Exclude<UtilityModalType, null>, string> = {
    wishlist: 'Saved Wishlist',
    track: 'Track Order',
    'size-guide': '3YI Size Guide',
    payment: 'COD & Secure Card Payment',
    returns: 'Returns & Exchanges',
    faq: 'Frequently Asked Questions',
    privacy: 'Privacy Policy',
    whatsapp: '7 RANE Client Concierge',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={modalTitleMap[activeModal]}
    >
      <div
        className="fixed inset-0 bg-dark-surface-container-lowest/75"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
          <div className="flex items-center gap-3">
            <FourCircles filled={4} size="sm" theme="light" />
            <h2 className="font-headline text-title-lg uppercase">
              {modalTitleMap[activeModal]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeModal === 'wishlist' && (
          <div className="flex flex-col gap-4">
            {wishedProducts.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-6 text-center">
                No pieces saved yet. Tap the heart icon on any garment to keep it here.
              </p>
            ) : (
              wishedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 pb-4 border-b border-light-outline-variant last:border-0"
                >
                  <div className="w-16 h-20 bg-light-surface-container-low shrink-0 overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-headline text-title-md text-light-on-surface truncate">
                      {item.fullName}
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ${item.price.toFixed(2)} · {item.gsm} GSM
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(item, item.primaryColor, 'L');
                        onClose();
                      }}
                      className="px-3 py-2 bg-light-primary text-light-on-primary font-label text-label-sm uppercase cursor-pointer"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="w-8 h-8 border border-light-outline-variant inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeModal === 'track' && (
          <div className="flex flex-col gap-5">
            <form onSubmit={handleOrderSearch} className="flex gap-2">
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter Order ID (e.g. 7R-1042)"
                aria-label="Order ID"
                className="flex-1 border border-light-outline-variant px-3.5 py-2.5 font-label text-label-md uppercase focus:border-light-primary focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-light-primary text-light-on-primary font-headline text-label-lg uppercase cursor-pointer"
              >
                Lookup
              </button>
            </form>

            {notFoundId && (
              <p className="font-body text-body-md text-light-error">
                No order found with ID #{notFoundId}. Try 7R-1042 or place a checkout order.
              </p>
            )}

            {searchedOrder && (
              <div className="border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PackageCheck className="w-5 h-5" />
                    <span className="font-label text-label-md uppercase">
                      Order #{searchedOrder.orderId}
                    </span>
                  </div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {searchedOrder.createdAt}
                  </span>
                </div>
                <p className="font-headline text-title-md text-light-on-surface">
                  {searchedOrder.status}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {searchedOrder.customerName} · {searchedOrder.address},{' '}
                  {searchedOrder.postalCode}
                </p>
                <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-1.5">
                  {searchedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex justify-between font-body text-body-md"
                    >
                      <span>
                        {item.qty}× {item.name} ({item.size})
                      </span>
                      <span className="font-label tabular-nums">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 border-t border-light-outline-variant font-headline text-title-md">
                    <span>Total ({searchedOrder.paymentMethod})</span>
                    <span className="font-label tabular-nums">
                      ${searchedOrder.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {orders.length > 1 && (
              <div>
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant mb-2">
                  Recent Orders
                </p>
                <div className="flex flex-wrap gap-2">
                  {orders.map((ord) => (
                    <button
                      key={ord.orderId}
                      type="button"
                      onClick={() => {
                        setLookupId(ord.orderId);
                        setSearchedOrder(ord);
                        setNotFoundId('');
                      }}
                      className="px-3 py-1.5 border border-light-outline-variant font-label text-label-sm uppercase hover:border-light-primary cursor-pointer"
                    >
                      #{ord.orderId}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeModal === 'size-guide' && (
          <div className="flex flex-col gap-4">
            <p className="font-body text-body-md text-light-on-surface-variant">
              All 7 RANE tees feature an architectural boxy cut with dropped shoulders.
              Measurements below are garment flat dimensions in inches.
            </p>
            <table className="w-full text-left font-label text-label-md tabular-nums border border-light-outline-variant">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="p-3">SIZE</th>
                  <th className="p-3">CHEST</th>
                  <th className="p-3">LENGTH</th>
                  <th className="p-3">SHOULDER</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE_ROWS.map((row) => (
                  <tr
                    key={row.size}
                    className="border-b border-light-outline-variant last:border-0"
                  >
                    <td className="p-3 font-bold">{row.size}</td>
                    <td className="p-3">{row.chest}</td>
                    <td className="p-3">{row.length}</td>
                    <td className="p-3">{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeModal === 'payment' && (
          <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
            <p className="text-light-on-surface font-headline text-title-md">
              Cash on Delivery &amp; Card Checkout
            </p>
            <p>
              Orders over $150 qualify for complimentary express courier delivery. Both Cash on
              Delivery (COD) and encrypted Card payments are supported at checkout with zero hidden
              surcharges.
            </p>
            <p>
              For COD shipments, our courier verifies recipient name, phone number, and postal code
              prior to dispatch.
            </p>
          </div>
        )}

        {activeModal === 'returns' && (
          <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
            <p>
              Unworn, unwashed garments with original woven hangtags and 4-circle seal intact may
              be returned or exchanged within 14 days of delivery.
            </p>
            <p>
              Size exchanges are dispatched immediately once your return parcel is scanned by our
              courier.
            </p>
          </div>
        )}

        {activeModal === 'faq' && (
          <div className="flex flex-col gap-4 font-body text-body-md">
            <div>
              <p className="font-headline text-title-md text-light-on-surface">
                How heavy is 300–340 GSM cotton?
              </p>
              <p className="text-light-on-surface-variant mt-1">
                Standard tees weigh 150–180 GSM. Our custom-milled 300–340 GSM long-staple cotton
                is nearly double the weight, giving a structured architectural drape without stiffness.
              </p>
            </div>
            <div>
              <p className="font-headline text-title-md text-light-on-surface">
                Will the collar stretch or shrink?
              </p>
              <p className="text-light-on-surface-variant mt-1">
                Every tee is enzyme pre-washed and fitted with a 1-inch high-recovery ribbed collar
                to prevent shrinkage or sagging.
              </p>
            </div>
          </div>
        )}

        {activeModal === 'privacy' && (
          <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
            <p>
              7 RANE collects only the recipient name, phone number, and delivery address needed to
              fulfill your order and provide courier tracking updates. We never sell or broker
              customer information.
            </p>
          </div>
        )}

        {activeModal === 'whatsapp' && (
          <div className="flex flex-col gap-4 font-body text-body-md text-light-on-surface-variant">
            <p>
              Need sizing advice or order assistance? Our atelier team is available daily from
              09:00 to 21:00.
            </p>
            <div className="border border-light-outline-variant bg-light-surface-container-low p-4 font-label text-label-md text-light-on-surface">
              CONCIERGE DESK: +1 (555) 7RANE-3YI · 7raneclothing@gmail.com
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

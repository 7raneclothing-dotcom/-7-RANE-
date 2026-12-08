import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, X } from 'lucide-react';
import type { CartItem, OrderRecord } from '../types';
import { FourCircles } from './FourCircles';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  mode: 'bag' | 'checkout' | 'confirmed';
  items: CartItem[];
  latestOrder: OrderRecord | null;
  onClose: () => void;
  onModeChange: (mode: 'bag' | 'checkout' | 'confirmed') => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onPlaceOrder: (details: {
    paymentMethod: 'COD' | 'Card';
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
  }) => void;
  onTrackOrder: () => void;
}

const FREE_SHIPPING_THRESHOLD = 150;
const STANDARD_SHIPPING = 10;

export function CartDrawer({
  open,
  mode,
  items,
  latestOrder,
  onClose,
  onModeChange,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Card'>('COD');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');

  if (!open) return null;

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const grandTotal = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      return;
    }
    onPlaceOrder({
      paymentMethod,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-dark-surface-container-lowest/70"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-light-surface-container-lowest text-light-on-surface border-l border-light-outline-variant flex flex-col justify-between h-screen">
        {/* Drawer Header */}
        <div className="p-6 border-b border-light-outline-variant flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {mode === 'checkout' && (
              <button
                type="button"
                onClick={() => onModeChange('bag')}
                aria-label="Back to bag"
                className="w-8 h-8 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-headline text-title-lg uppercase">
              {mode === 'bag'
                ? 'Your Bag'
                : mode === 'checkout'
                  ? 'Checkout'
                  : 'Order Confirmed'}
            </h2>
            {mode === 'bag' && (
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ({totalQty})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        {mode === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-light-surface-container-low border-b border-light-outline-variant">
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {remainingForFree === 0
                    ? 'Complimentary express delivery unlocked'
                    : `Add $${remainingForFree.toFixed(2)} more for free delivery`}
                </p>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-12">
                  <FourCircles filled={4} size="md" theme="light" />
                  <p className="font-headline text-title-md uppercase text-light-on-surface">
                    Your bag is empty
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                    Explore Series 01 heavyweight combed cotton tees engineered for everyday permanence.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-6 py-3 bg-light-primary text-light-on-primary font-headline text-label-lg uppercase tracking-widest cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={`${item.productId}-${item.color}-${item.size}`}
                    className="flex gap-4 pb-6 border-b border-light-outline-variant last:border-b-0"
                  >
                    <div className="w-20 h-24 bg-light-surface-container-low shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.img}
                        alt={item.name}
                        fallbackTitle={item.name}
                        fallbackSubtitle={item.size}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-headline text-title-md text-light-on-surface truncate">
                            {item.name}
                          </h3>
                          <span className="font-label text-label-md tabular-nums shrink-0">
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.color} · Size {item.size}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-light-outline-variant">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 font-label text-label-md tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          className="font-label text-label-md underline text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-4 shrink-0">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Subtotal (COD &amp; Card available)
                  </span>
                  <span className="font-label text-title-lg text-light-on-surface tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onModeChange('checkout')}
                  className="w-full bg-light-primary text-light-on-primary py-4 font-headline text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {mode === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-6 flex flex-col gap-5">
              {/* Payment Method */}
              <div>
                <p className="font-label text-label-md uppercase text-light-on-surface-variant mb-2.5">
                  Payment Method
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`py-3 px-3 border font-label text-label-md uppercase transition-colors cursor-pointer ${
                      paymentMethod === 'COD'
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Card')}
                    className={`py-3 px-3 border font-label text-label-md uppercase transition-colors cursor-pointer ${
                      paymentMethod === 'Card'
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    Card Checkout
                  </button>
                </div>
              </div>

              {/* Delivery Form */}
              <div className="flex flex-col gap-4">
                <p className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Recipient &amp; Delivery Details
                </p>
                <div>
                  <label className="block font-label text-label-sm uppercase text-light-on-surface-variant mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Jordan Vance"
                    className="w-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm uppercase text-light-on-surface-variant mb-1">
                    Phone Number (For Courier Verification)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 019-2834"
                    className="w-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm uppercase text-light-on-surface-variant mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="210 Crosby Street, Apt 5A"
                    className="w-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm uppercase text-light-on-surface-variant mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10012"
                    className="w-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2">
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Items ({totalQty})</span>
                  <span className="font-label tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Express Delivery (Free over $150)</span>
                  <span className="font-label tabular-nums">
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-headline text-title-md text-light-on-surface pt-2 border-t border-light-outline-variant">
                  <span>Total ({paymentMethod})</span>
                  <span className="font-label tabular-nums">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-low shrink-0">
              <button
                type="submit"
                className="w-full bg-light-primary text-light-on-primary py-4 font-headline text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                {paymentMethod === 'COD'
                  ? `Confirm COD Order · $${grandTotal.toFixed(2)}`
                  : `Pay with Card · $${grandTotal.toFixed(2)}`}
              </button>
            </div>
          </form>
        )}

        {mode === 'confirmed' && latestOrder && (
          <div className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 text-light-on-surface">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <div>
                  <p className="font-label text-label-md uppercase text-light-on-surface-variant">
                    Order #{latestOrder.orderId}
                  </p>
                  <h3 className="font-headline text-title-lg uppercase">
                    {latestOrder.status}
                  </h3>
                </div>
              </div>

              <div className="border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-2">
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Delivery Details
                </p>
                <p className="font-body text-body-md text-light-on-surface">
                  {latestOrder.customerName} · {latestOrder.phone}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {latestOrder.address}, {latestOrder.postalCode}
                </p>
                <p className="font-label text-label-sm uppercase text-light-on-surface pt-1">
                  Method: {latestOrder.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Card'}
                </p>
              </div>

              <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Items Reserved
                </p>
                {latestOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex items-center justify-between text-body-md"
                  >
                    <span className="text-light-on-surface">
                      {item.qty}× {item.name} ({item.size})
                    </span>
                    <span className="font-label tabular-nums">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-3 border-t border-light-outline-variant font-headline text-title-md">
                  <span>Total</span>
                  <span className="font-label tabular-nums">
                    ${latestOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-6">
              <button
                type="button"
                onClick={onTrackOrder}
                className="w-full bg-light-primary text-light-on-primary py-4 font-headline text-label-lg uppercase tracking-widest cursor-pointer"
              >
                Track Order #{latestOrder.orderId}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full border border-light-primary py-3.5 font-headline text-label-lg uppercase tracking-widest cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

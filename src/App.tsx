import { useEffect, useMemo, useState } from 'react';
import { BestSellersSection } from './components/BestSellersSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LookbookSection } from './components/LookbookSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGridSection } from './components/ProductGridSection';
import { QualityStandardSection } from './components/QualityStandardSection';
import { UtilityModals, type UtilityModalType } from './components/UtilityModals';
import { INITIAL_CART_ITEMS, PRODUCTS, SAMPLE_ORDER } from './data/catalog';
import type {
  CartItem,
  CategoryFilter,
  GarmentSize,
  LookbookPost,
  OrderRecord,
  Product,
} from './types';

const STORAGE_CART = '7rane_cart_v1';
const STORAGE_WISHLIST = '7rane_wishlist_v1';
const STORAGE_ORDERS = '7rane_orders_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? (JSON.parse(saved) as CartItem[]) : INITIAL_CART_ITEMS;
    } catch {
      return INITIAL_CART_ITEMS;
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [SAMPLE_ORDER];
    } catch {
      return [SAMPLE_ORDER];
    }
  });

  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    color?: string;
  } | null>(null);
  const [selectedLook, setSelectedLook] = useState<LookbookPost | null>(null);
  const [utilityModal, setUtilityModal] = useState<UtilityModalType>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const matchingProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.primaryColor.toLowerCase().includes(q) ||
        `${p.gsm} gsm`.includes(q)
    );
  }, [searchQuery]);

  const addItemToCart = (
    product: Product,
    color: string,
    size: GarmentSize,
    goStraightToCheckout = false
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.color === color &&
          item.size === size
      );
      if (existingIdx !== -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.fullName,
          price: product.price,
          color,
          size,
          qty: 1,
          img: product.image,
        },
      ];
    });
    setDrawerMode(goStraightToCheckout ? 'checkout' : 'bag');
    setDrawerOpen(true);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handlePlaceOrder = (details: {
    paymentMethod: 'COD' | 'Card';
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
  }) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shippingFee = subtotal >= 150 ? 0 : 10;
    const orderNumber = `7R-${Math.floor(1100 + Math.random() * 8800)}`;

    const newOrder: OrderRecord = {
      orderId: orderNumber,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'Confirmed — Preparing Shipment',
      paymentMethod: details.paymentMethod,
      customerName: details.customerName,
      phone: details.phone,
      address: details.address,
      postalCode: details.postalCode,
      items: cart,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLatestOrder(newOrder);
    setCart([]);
    setDrawerMode('confirmed');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setActiveFilter}
        onOpenCart={() => {
          setDrawerMode('bag');
          setDrawerOpen(true);
        }}
        onOpenWishlist={() => setUtilityModal('wishlist')}
        onOpenOrderTrack={() => setUtilityModal('track')}
        onOpenPaymentInfo={() => setUtilityModal('payment')}
        onOpenSizeGuide={() => setUtilityModal('size-guide')}
        matchingProducts={matchingProducts}
        onSelectProduct={(product) => setSelectedProduct({ product })}
      />

      <main className="flex-1">
        <HeroSection />

        <ProductGridSection
          products={PRODUCTS}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickAdd={(product, color, size) => addItemToCart(product, color, size, false)}
          onOpenProduct={(product, color) => setSelectedProduct({ product, color })}
        />

        <BestSellersSection
          signatureProduct={PRODUCTS[0]}
          secondaryProduct={PRODUCTS[1]}
          onAddToCart={(product, color, size) => addItemToCart(product, color, size, false)}
          onBuyNow={(product, color, size) => addItemToCart(product, color, size, true)}
          onOpenProduct={(product) => setSelectedProduct({ product })}
        />

        <BrandStorySection />

        <QualityStandardSection />

        <LookbookSection onSelectLook={setSelectedLook} />
      </main>

      <Footer
        onSelectCategory={setActiveFilter}
        onOpenSizeGuide={() => setUtilityModal('size-guide')}
        onOpenOrderTrack={() => setUtilityModal('track')}
        onOpenInfoModal={(topic) => setUtilityModal(topic)}
      />

      <CartDrawer
        open={drawerOpen}
        mode={drawerMode}
        items={cart}
        latestOrder={latestOrder}
        onClose={() => setDrawerOpen(false)}
        onModeChange={setDrawerMode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={() => {
          setDrawerOpen(false);
          setUtilityModal('track');
        }}
      />

      <ProductDetailModal
        key={selectedProduct?.product.id ?? 'closed'}
        product={selectedProduct?.product ?? null}
        initialColor={selectedProduct?.color}
        isWished={
          selectedProduct ? wishlistIds.includes(selectedProduct.product.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(product, color, size) => addItemToCart(product, color, size, false)}
        onBuyNow={(product, color, size) => addItemToCart(product, color, size, true)}
      />

      <UtilityModals
        activeModal={utilityModal}
        selectedLook={selectedLook}
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        orders={orders}
        onClose={() => setUtilityModal(null)}
        onCloseLook={() => setSelectedLook(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(product, color, size) => addItemToCart(product, color, size, false)}
        onOpenProductById={(productId) => {
          const found = PRODUCTS.find((p) => p.id === productId);
          if (found) setSelectedProduct({ product: found });
        }}
      />
    </div>
  );
}

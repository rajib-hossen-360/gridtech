import { useCallback, useEffect, useState } from 'react';
import { BadgeCheck, X } from 'lucide-react';
import { LoginDialog } from '@/components/LoginDialog';
import { MegaMenuDrawer } from '@/components/MegaMenuDrawer';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { AccessoriesPage } from '@/pages/AccessoriesPage';
import { BuybackPage } from '@/pages/BuybackPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { CollectionPage } from '@/pages/CollectionPage';
import { HomePage } from '@/pages/HomePage';
import { AboutPage, BusinessPage, HelpCenterPage } from '@/pages/InfoPages';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { AccessoryItem, CartItem, RouteState } from '@/types/store';

function routeToTitle(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return 'Gridtech — Shop Certified Refurbished Electronics & Tech Up to 70% Off';
    case 'collection':
      return `Refurbished ${route.slug.replace(/-/g, ' ')} | Gridtech`;
    case 'product':
      return `Shop Refurbished ${route.id.replace(/-/g, ' ')} | Gridtech`;
    case 'accessories':
      return 'Complete Your Setup — Accessories | Gridtech';
    case 'cart':
      return 'Your Cart | Gridtech';
    case 'checkout':
      return 'Checkout | Gridtech';
    case 'buyback':
      return 'Sell Your Device | Gridtech BuyBack';
    case 'help':
      return 'Help Center | Gridtech';
    case 'business':
      return 'Gridtech for Business';
    case 'about':
      return 'About Gridtech';
  }
}

export function App() {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [searchQuery, setSearchQuery] = useState('');
  const [regionLabel, setRegionLabel] = useState('EN');
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastAddedItem, setLastAddedItem] = useState<CartItem | undefined>(undefined);
  const [toast, setToast] = useState('');

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? '' : curr));
    }, 3200);
  }, []);

  const navigate = useCallback((nextRoute: RouteState) => {
    setRoute(nextRoute);
    setToast('');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = routeToTitle(route);
  }, [route]);

  const handleAddToCart = useCallback(
    (item: CartItem, redirectToAccessories: boolean) => {
      setCart((curr) => {
        const existing = curr.find((c) => c.skuKey === item.skuKey);
        if (existing) {
          return curr.map((c) =>
            c.skuKey === item.skuKey
              ? { ...c, quantity: c.quantity + item.quantity, protectionAdded: item.protectionAdded || c.protectionAdded }
              : c
          );
        }
        return [...curr, item];
      });
      setLastAddedItem(item);
      if (redirectToAccessories) {
        navigate({ page: 'accessories', lastAddedSkuId: item.skuKey });
      } else {
        showToast(`${item.title} added to cart`);
      }
    },
    [navigate, showToast]
  );

  const handleAddAccessory = useCallback(
    (acc: AccessoryItem) => {
      handleAddToCart(
        {
          skuKey: `acc-${acc.id}`,
          productId: acc.id,
          title: acc.title,
          subtitle: 'Brand New Accessory',
          price: acc.price,
          newPrice: acc.price,
          shape: acc.shape,
          imageUrl: acc.imageUrl,
          colorHex: '#1F2323',
          deliveryEstimate: 'FREE Delivery Dec 8 - 9',
          quantity: 1,
          protectionAdded: false,
          protectionPrice: 0,
          isAccessory: true,
        },
        false
      );
    },
    [handleAddToCart]
  );

  const handleUpdateQty = useCallback((skuKey: string, qty: number) => {
    setCart((curr) =>
      curr.map((item) => (item.skuKey === skuKey ? { ...item, quantity: qty } : item))
    );
  }, []);

  const handleToggleProtection = useCallback((skuKey: string, enabled: boolean) => {
    setCart((curr) =>
      curr.map((item) => (item.skuKey === skuKey ? { ...item, protectionAdded: enabled } : item))
    );
  }, []);

  const handleRemoveItem = useCallback((skuKey: string) => {
    setCart((curr) => curr.filter((item) => item.skuKey !== skuKey));
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isFunnelRoute =
    route.page === 'accessories' || route.page === 'cart' || route.page === 'checkout';

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#1F2323]">
      <a href="#main-content" className="visually-hidden fixed left-3 top-3 z-[60] rounded bg-[#1F2323] px-4 py-2 text-xs font-bold text-white">
        Skip to main content
      </a>

      {/* Global Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-20 z-[60] flex max-w-[calc(100vw-32px)] items-center gap-3 rounded-full bg-[#1F2323] px-5 py-3 text-xs font-semibold text-white shadow-2xl sm:right-6"
        >
          <BadgeCheck size={16} className="shrink-0 text-[#98F6FB]" aria-hidden="true" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast('')}
            aria-label="Dismiss notification"
            className="rounded-full p-0.5 hover:bg-white/10"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {!isFunnelRoute && (
        <SiteHeader
          route={route}
          cartCount={totalCartCount}
          searchQuery={searchQuery}
          regionLabel={regionLabel}
          userEmail={userEmail}
          megaMenuOpen={megaMenuOpen}
          onChangeRegion={(r) => {
            setRegionLabel(r);
            showToast(`Storefront switched to ${r}`);
          }}
          onSearchChange={setSearchQuery}
          onNavigate={navigate}
          onOpenMegaMenu={() => setMegaMenuOpen(true)}
          onOpenLogin={() => setLoginOpen(true)}
        />
      )}

      <main id="main-content" tabIndex={-1} className="outline-none">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'collection' && (
          <CollectionPage
            slug={route.slug}
            searchQuery={route.searchQuery}
            onNavigate={navigate}
          />
        )}
        {route.page === 'product' && (
          <ProductDetailPage
            productId={route.id}
            initialStorage={route.storage}
            initialColor={route.color}
            initialCondition={route.condition}
            initialBattery={route.battery}
            onAddToCart={handleAddToCart}
            onNavigate={navigate}
          />
        )}
        {route.page === 'accessories' && (
          <AccessoriesPage
            cart={cart}
            lastAddedItem={lastAddedItem}
            onAddAccessory={handleAddAccessory}
            onNavigate={navigate}
          />
        )}
        {route.page === 'cart' && (
          <CartPage
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onToggleProtection={handleToggleProtection}
            onRemoveItem={handleRemoveItem}
            onAddAccessory={handleAddAccessory}
            onNavigate={navigate}
          />
        )}
        {route.page === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onClearCart={() => setCart([])}
            onNavigate={navigate}
          />
        )}
        {route.page === 'buyback' && (
          <BuybackPage onNavigate={navigate} onShowToast={showToast} />
        )}
        {route.page === 'help' && (
          <HelpCenterPage onShowToast={showToast} onNavigate={navigate} />
        )}
        {route.page === 'business' && <BusinessPage onShowToast={showToast} />}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
      </main>

      {!isFunnelRoute && <SiteFooter onNavigate={navigate} onShowToast={showToast} />}

      <MegaMenuDrawer
        open={megaMenuOpen}
        onClose={() => setMegaMenuOpen(false)}
        onNavigate={navigate}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <LoginDialog
        open={loginOpen}
        userEmail={userEmail}
        onClose={() => setLoginOpen(false)}
        onSignIn={(email) => {
          setUserEmail(email);
          showToast(`Welcome back, ${email}`);
        }}
        onSignOut={() => {
          setUserEmail(null);
          showToast('Signed out of Gridtech');
        }}
      />
    </div>
  );
}

export default App;

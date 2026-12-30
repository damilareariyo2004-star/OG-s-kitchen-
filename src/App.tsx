import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS } from './data/menuConfig';
import type {
  CartItem,
  MenuItem,
  OrderType,
  ProteinAddon,
  SpicePreference,
} from './types';
import { formatNaira, getGrandTotal } from './utils/receipt';
import { WelcomePreloader } from './components/WelcomePreloader';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpotlightCombo } from './components/SpotlightCombo';
import { HowFreshWorks } from './components/HowFreshWorks';
import { MenuSection } from './components/MenuSection';
import { LoungeSection } from './components/LoungeSection';
import { FooterSignOff } from './components/FooterSignOff';
import { DishCustomizerModal } from './components/DishCustomizerModal';
import { ReceiptCartDrawer } from './components/ReceiptCartDrawer';
import { EditorialEase } from './components/BrandPrimitives';

const WELCOME_STORAGE_KEY = 'ogs_kitchen_welcome_seen_v1';
const CART_STORAGE_KEY = 'ogs_kitchen_cart_v2';

function buildCartKey(
  menuItemId: string,
  addons: ProteinAddon[],
  spicePreference: SpicePreference,
  note: string,
  isPreBundledCombo?: boolean
): string {
  const addonKey = addons
    .map((a) => a.id)
    .sort()
    .join(',');
  return `${menuItemId}|${addonKey}|${spicePreference}|${note.trim().toLowerCase()}|${isPreBundledCombo ? 'combo' : 'std'}`;
}

export function App() {
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(WELCOME_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore invalid persisted state
    }
    return [];
  });

  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage quota fallback ignored
    }
  }, [cart]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const handleWelcomeComplete = useCallback(() => {
    try {
      sessionStorage.setItem(WELCOME_STORAGE_KEY, '1');
    } catch {
      // Ignore storage error
    }
    setShowWelcome(false);
  }, []);

  const handleReplayWelcome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    try {
      sessionStorage.removeItem(WELCOME_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setShowWelcome(true);
  }, []);

  const addItemToCart = useCallback(
    (payload: {
      menuItem: MenuItem;
      quantity: number;
      addons: ProteinAddon[];
      spicePreference: SpicePreference;
      note: string;
      isPreBundledCombo?: boolean;
    }) => {
      const cartKey = buildCartKey(
        payload.menuItem.id,
        payload.addons,
        payload.spicePreference,
        payload.note,
        payload.isPreBundledCombo
      );

      setCart((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey
              ? { ...i, quantity: i.quantity + payload.quantity }
              : i
          );
        }
        return [
          ...prev,
          {
            cartKey,
            menuItem: payload.menuItem,
            quantity: payload.quantity,
            addons: payload.addons,
            spicePreference: payload.spicePreference,
            note: payload.note,
            isPreBundledCombo: payload.isPreBundledCombo,
          },
        ];
      });

      setBagPulseKey((k) => k + 1);
    },
    []
  );

  const handleAddFeaturedCombo = useCallback(
    (mode: OrderType) => {
      const combo = MENU_ITEMS.find((i) => i.isFeaturedCombo);
      if (!combo) return;
      setOrderType(mode);
      addItemToCart({
        menuItem: combo,
        quantity: 1,
        addons: [],
        spicePreference: 'Classic',
        note: '',
        isPreBundledCombo: true,
      });
      showToast(
        mode === 'delivery'
          ? 'Added Fufu & Egusi Combo — ₦1,000 (w/ Pack)'
          : 'Added Fufu & Egusi Combo — ₦800 (Dine-In)'
      );
    },
    [addItemToCart, showToast]
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      addItemToCart({
        menuItem: item,
        quantity: 1,
        addons: [],
        spicePreference: 'Classic',
        note: '',
        isPreBundledCombo: Boolean(item.isFeaturedCombo),
      });
      showToast(`Added ${item.name}`);
    },
    [addItemToCart, showToast]
  );

  const handleUpdateSimpleQty = useCallback(
    (menuItemId: string, delta: number) => {
      setCart((prev) => {
        const matchingIdx = [...prev]
          .reverse()
          .findIndex((i) => i.menuItem.id === menuItemId);
        if (matchingIdx === -1) return prev;
        const actualIdx = prev.length - 1 - matchingIdx;
        const target = prev[actualIdx];
        const nextQty = target.quantity + delta;
        if (nextQty <= 0) {
          return prev.filter((_, idx) => idx !== actualIdx);
        }
        return prev.map((i, idx) =>
          idx === actualIdx ? { ...i, quantity: nextQty } : i
        );
      });
      if (delta > 0) setBagPulseKey((k) => k + 1);
    },
    []
  );

  const handleUpdateQty = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => getGrandTotal(cart, orderType),
    [cart, orderType]
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F4] text-[#141110]">
        {/* Theatrical Animated Welcome Screen */}
        <WelcomePreloader
          visible={showWelcome}
          onComplete={handleWelcomeComplete}
        />

        {/* Sticky Editorial Header */}
        <Header
          cartCount={cartCount}
          cartTotal={cartTotal}
          bagPulseKey={bagPulseKey}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          <HeroSection
            ready={!showWelcome}
            onScrollToMenu={() => scrollTo('menu')}
            onScrollToCombo={() => scrollTo('combo')}
          />

          <SpotlightCombo onAddCombo={handleAddFeaturedCombo} />

          <HowFreshWorks />

          <MenuSection
            cart={cart}
            onQuickAdd={handleQuickAdd}
            onUpdateSimpleQty={handleUpdateSimpleQty}
            onSelectDish={(dish) => setSelectedDish(dish)}
          />

          <LoungeSection />
        </main>

        <FooterSignOff onReplayWelcome={handleReplayWelcome} />

        {/* Dish Customizer Modal / Mobile Bottom Sheet */}
        <DishCustomizerModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onConfirm={(payload) => {
            addItemToCart({
              ...payload,
              isPreBundledCombo: Boolean(payload.menuItem.isFeaturedCombo),
            });
            showToast(`Added ${payload.menuItem.name} to receipt`);
          }}
        />

        {/* Slide-Over Thermal Order Receipt Cart Drawer */}
        <ReceiptCartDrawer
          open={cartOpen}
          items={cart}
          orderType={orderType}
          onChangeOrderType={setOrderType}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onClose={() => setCartOpen(false)}
        />

        {/* Refined Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              key="og-toast"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.28, ease: EditorialEase }}
              className={`fixed left-1/2 z-40 -translate-x-1/2 border border-[#2C2623] bg-[#141110] px-4 py-2.5 text-[#FAF8F4] ${
                cartCount > 0 ? 'bottom-20 md:bottom-7' : 'bottom-7'
              }`}
              role="status"
              aria-live="polite"
            >
              <span className="font-mono-tabular whitespace-nowrap text-[11px] uppercase tracking-[0.08em]">
                <span className="mr-2 inline-block h-[6px] w-[6px] rounded-full bg-[#257942]" />
                {toastMessage}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Sticky Bottom Cart Bar (< md) */}
        <AnimatePresence>
          {cartCount > 0 && !cartOpen && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: EditorialEase }}
              className="fixed inset-x-0 bottom-0 z-30 border-t border-[#2C2623] bg-[#141110] text-[#FAF8F4] md:hidden"
              style={{
                paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
              }}
            >
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="flex w-full cursor-pointer items-center justify-between px-5 pt-3 text-left"
              >
                <span className="font-mono-tabular text-[12px] tracking-[0.04em]">
                  <span className="text-[#B8AEA5]">
                    [{cartCount} {cartCount === 1 ? 'Item' : 'Items'}]
                  </span>
                  <span className="mx-2 text-[#C81010]">·</span>
                  <span className="font-semibold text-[#FAF8F4]">
                    {formatNaira(cartTotal)}
                  </span>
                </span>
                <span className="font-mono-tabular text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#F4B400]">
                  View Receipt ↗
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;

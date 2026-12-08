import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Download, QrCode, WifiOff, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BottomNav} from './components/BottomNav';
import {CartCheckoutView} from './components/CartCheckoutView';
import {CategoryRow} from './components/CategoryRow';
import {FlyingPizzaLayer} from './components/FlyingPizzaLayer';
import {HeroCarousel} from './components/HeroCarousel';
import {MenuCatalogView} from './components/MenuCatalogView';
import {PWAInstallModal} from './components/PWAInstallModal';
import {ProductBottomSheet} from './components/ProductBottomSheet';
import {PromosView} from './components/PromosView';
import {QRCodeModal} from './components/QRCodeModal';
import {SplashScreen} from './components/SplashScreen';
import {TopBar, type AppTab} from './components/TopBar';
import {BUSINESS_INFO, HERO_SLIDES, PRODUCTS} from './data/products.js';
import {useOnlineStatus, usePWAInstall} from './hooks/usePWAInstall';
import type {
  CartItem,
  CustomerInfo,
  FlyingPizzaState,
  HeroSlide,
  PizzaSize,
  Product,
} from './types';
import {getLimaScheduleStatus} from './utils/limaTime';
import {
  playAddToCartSound,
  playSoftTapSound,
  registerFirstGestureAudioUnlock,
} from './utils/pizzaAudio';

const CART_STORAGE_KEY = 'pizza_nostra_cart_v1';
const CUSTOMER_STORAGE_KEY = 'pizza_nostra_customer_v1';
const THEME_STORAGE_KEY = 'pizza_nostra_theme_v1';

const DEFAULT_CUSTOMER: CustomerInfo = {
  name: '',
  phone: '',
  address: '',
  reference: '',
  district: BUSINESS_INFO.districts[0],
  mapsLink: '',
  paymentMethod: 'Yape',
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>('inicio');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [customer, setCustomer] = useState<CustomerInfo>(() => {
    try {
      const saved = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      return saved ? {...DEFAULT_CUSTOMER, ...JSON.parse(saved)} : DEFAULT_CUSTOMER;
    } catch {
      return DEFAULT_CUSTOMER;
    }
  });

  const [sheetState, setSheetState] = useState<{
    product: Product | null;
    preferredSize?: PizzaSize;
  }>({product: null});

  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [dismissedInstallCard, setDismissedInstallCard] = useState(false);
  const [flyingPizzas, setFlyingPizzas] = useState<FlyingPizzaState[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const [schedule, setSchedule] = useState(() => getLimaScheduleStatus());

  const mobileCartRef = useRef<HTMLButtonElement | null>(null);
  const desktopCartRef = useRef<HTMLButtonElement | null>(null);

  const {isInstallable, isInstalled, isIOS, isInAppBrowser, install} =
    usePWAInstall();
  const isOnline = useOnlineStatus();

  // Slower cinematic splash timer (5.2s) + always-on audio unlock
  useEffect(() => {
    const cleanupAudio = registerFirstGestureAudioUnlock();
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 5200);
    return () => {
      cleanupAudio();
      window.clearTimeout(timer);
    };
  }, []);

  // Refresh Lima time every 30s
  useEffect(() => {
    const interval = window.setInterval(() => {
      setSchedule(getLimaScheduleStatus());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  // Persist cart & customer info
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage errors
    }
  }, [customer]);

  const allProducts = PRODUCTS as Product[];
  const promosList = useMemo(
    () => allProducts.filter((p) => p.category === 'promos'),
    [allProducts],
  );
  const combosList = useMemo(
    () => allProducts.filter((p) => p.category === 'combos'),
    [allProducts],
  );
  const pizzasList = useMemo(
    () => allProducts.filter((p) => p.category === 'pizzas'),
    [allProducts],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const triggerFlyAnimation = (image: string, sourceEl: HTMLElement) => {
    const srcRect = sourceEl.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 768;
    const targetEl = isDesktop ? desktopCartRef.current : mobileCartRef.current;
    const targetRect = targetEl?.getBoundingClientRect();

    const endX = targetRect
      ? targetRect.left + targetRect.width / 2
      : window.innerWidth - 48;
    const endY = targetRect
      ? targetRect.top + targetRect.height / 2
      : window.innerHeight - 32;

    const flyId = Date.now() + Math.random();
    setFlyingPizzas((prev) => [
      ...prev,
      {
        id: flyId,
        image,
        startX: srcRect.left + srcRect.width / 2,
        startY: srcRect.top + srcRect.height / 2,
        endX,
        endY,
      },
    ]);

    window.setTimeout(() => {
      setFlyingPizzas((prev) => prev.filter((item) => item.id !== flyId));
      setCartBumpKey((k) => k + 1);
    }, 520);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2400);
  };

  const addItemToCart = (payload: {
    product: Product;
    size?: PizzaSize;
    quantity: number;
    note: string;
    selectedFlavors?: string[];
    sourceEl: HTMLElement;
  }) => {
    const {product, size, quantity, note, selectedFlavors, sourceEl} = payload;
    const unitPrice =
      product.fixedPrice !== undefined
        ? product.fixedPrice
        : size === 'mediana'
          ? product.priceMediana ?? 0
          : product.priceFamiliar ?? 0;

    const cleanNote = note.trim();
    const flavorsKey = selectedFlavors ? selectedFlavors.join('|') : '';
    const cartId = `${product.id}__${size ?? 'fixed'}__${flavorsKey}__${cleanNote}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartId === cartId);
      if (existing) {
        return prev.map((i) =>
          i.cartId === cartId ? {...i, quantity: i.quantity + quantity} : i,
        );
      }
      return [
        ...prev,
        {
          cartId,
          productId: product.id,
          name: product.name,
          image: product.image,
          category: product.category,
          size,
          unitPrice,
          quantity,
          note: cleanNote || undefined,
          selectedFlavors,
        },
      ];
    });

    triggerFlyAnimation(product.image, sourceEl);
    playAddToCartSound();
    setSheetState({product: null});
    showToast(`Agregado: ${product.name}`);
  };

  const handleQuickAdd = (
    product: Product,
    size: PizzaSize | undefined,
    sourceEl: HTMLElement,
  ) => {
    addItemToCart({
      product,
      size,
      quantity: 1,
      note: '',
      sourceEl,
    });
  };

  const handleSlideAction = (slide: HeroSlide) => {
    if (slide.productId) {
      const found = allProducts.find((p) => p.id === slide.productId);
      if (found) {
        setSheetState({product: found, preferredSize: 'familiar'});
        return;
      }
    }
    if (slide.targetTab) {
      setActiveTab(slide.targetTab);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleTabChange = (tab: AppTab) => {
    void playSoftTapSound();
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenProduct = (product: Product, preferredSize?: PizzaSize) => {
    if (product.isPromoShowcase) {
      handleTabChange('promos');
      return;
    }
    setSheetState({product, preferredSize});
  };

  const showInstallBanner = !isInstalled && !dismissedInstallCard;

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#FAF5EB] pb-24 text-stone-900 transition-colors dark:bg-[#14110F] dark:text-[#F5ECD9] md:pb-12">
      <SplashScreen
        visible={showSplash}
        onSkip={() => {
          setShowSplash(false);
        }}
      />

      <TopBar
        activeTab={activeTab}
        onSelectTab={handleTabChange}
        cartCount={cartCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        showInstallAction={!isInstalled}
        onOpenInstall={() => setShowInstallModal(true)}
        desktopCartRef={desktopCartRef}
      />

      {!isOnline && (
        <div className="border-b border-amber-500/30 bg-amber-500/15 px-4 py-2 text-center text-xs font-semibold text-amber-800 dark:text-amber-200">
          <span className="inline-flex items-center gap-1.5">
            <WifiOff className="h-3.5 w-3.5" />
            Sin conexión · Viendo carta guardada offline
          </span>
        </div>
      )}

      <main>
        <AnimatePresence mode="wait">
          {activeTab === 'inicio' && (
            <motion.div
              key="tab-inicio"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2}}
            >
              <HeroCarousel
                slides={HERO_SLIDES as HeroSlide[]}
                schedule={schedule}
                onSlideAction={handleSlideAction}
              />

              {/* Inline Install Banner for QR visitors */}
              {showInstallBanner && (
                <div className="mx-auto mt-4 max-w-7xl px-4 sm:mt-5 sm:px-6">
                  <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#1F4D2B]/25 bg-[#1F4D2B]/10 p-3 dark:border-[#F5ECD9]/15 dark:bg-[#1E1916] sm:p-3.5">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <img
                        src="/pwa-192x192.png"
                        alt="App Pizza Nostra"
                        className="h-10 w-10 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-bold text-stone-900 dark:text-[#F5ECD9] sm:text-sm">
                          Instala Pizza Nostra en tu celular
                        </p>
                        <p className="truncate text-[11px] text-stone-600 dark:text-[#F5ECD9]/65 sm:text-xs">
                          {isIOS
                            ? 'En iPhone: Compartir → Agregar a inicio'
                            : isInAppBrowser
                              ? 'Abre en Chrome o Safari para instalar'
                              : 'Ten la carta en tu pantalla de inicio'}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={async () => {
                          if (isInstallable && !isIOS) {
                            await install();
                          } else {
                            setShowInstallModal(true);
                          }
                        }}
                        className="flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#1F4D2B] px-3 py-2 text-xs font-bold text-[#F5ECD9] transition hover:bg-[#276136] active:scale-95"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Instalar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDismissedInstallCard(true)}
                        aria-label="Ocultar aviso de instalación"
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-500 hover:bg-black/5 dark:text-[#F5ECD9]/55 dark:hover:bg-white/10"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Netflix-style Horizontal Category Rows */}
              <div className="mt-1 space-y-1 sm:mt-2 sm:space-y-2">
                <CategoryRow
                  title="Promos"
                  subtitle="Arma tu 4x4 o aprovecha la Promo Miércoles 50% OFF"
                  products={promosList}
                  onSeeAll={() => handleTabChange('promos')}
                  onOpenSheet={handleOpenProduct}
                  onQuickAdd={handleQuickAdd}
                />

                <CategoryRow
                  title="Combos con Pepsi"
                  subtitle="Pizza familiar recién horneada + Pepsi de 750 ml"
                  products={combosList}
                  onSeeAll={() => handleTabChange('promos')}
                  onOpenSheet={handleOpenProduct}
                  onQuickAdd={handleQuickAdd}
                />

                <CategoryRow
                  title="Familiares"
                  subtitle="35 cm aprox. · Ideal para compartir (Miércoles 2da al 50%)"
                  products={pizzasList}
                  preferredSize="familiar"
                  onSeeAll={() => handleTabChange('menu')}
                  onOpenSheet={handleOpenProduct}
                  onQuickAdd={handleQuickAdd}
                />

                <CategoryRow
                  title="Medianas"
                  subtitle="25 cm aprox. · Mismos ingredientes artesanales"
                  products={pizzasList}
                  preferredSize="mediana"
                  onSeeAll={() => handleTabChange('menu')}
                  onOpenSheet={handleOpenProduct}
                  onQuickAdd={handleQuickAdd}
                />
              </div>

              {/* Brand Story Footer */}
              <footer className="mx-auto mt-8 max-w-7xl border-t border-stone-200 px-4 py-8 text-center dark:border-[#F5ECD9]/10 sm:px-6">
                <p className="font-display text-lg font-bold text-[#8B1E1E] dark:text-[#F27A1A]">
                  “Hechas con pasión, para momentos inolvidables”
                </p>
                <p className="mt-1.5 text-xs text-stone-500 dark:text-[#F5ECD9]/65">
                  PIZZA NOSTRA – Sabores de Italia · Huancayo, Perú · Horario:{' '}
                  {BUSINESS_INFO.hoursLabel} · Solo pedidos por WhatsApp{' '}
                  {BUSINESS_INFO.displayPhone}
                </p>
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowQRModal(true)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 active:scale-95 dark:border-[#F5ECD9]/15 dark:bg-[#1E1916] dark:text-[#F5ECD9] dark:hover:bg-[#2A221E]"
                  >
                    <QrCode className="h-4 w-4 text-[#F27A1A]" />
                    <span>Ver QR del catálogo para imprimir</span>
                  </button>
                </div>
              </footer>
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="tab-menu"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2}}
            >
              <MenuCatalogView
                products={allProducts.filter((p) => !p.isPromoShowcase)}
                onOpenSheet={handleOpenProduct}
                onQuickAdd={handleQuickAdd}
              />
            </motion.div>
          )}

          {activeTab === 'promos' && (
            <motion.div
              key="tab-promos"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2}}
            >
              <PromosView
                promosAndCombos={[
                  ...promosList.filter((p) => !p.isPromoShowcase),
                  ...combosList,
                ]}
                schedule={schedule}
                onOpenSheet={handleOpenProduct}
                onQuickAdd={handleQuickAdd}
                onGoToMenu={() => handleTabChange('menu')}
              />
            </motion.div>
          )}

          {activeTab === 'canasta' && (
            <motion.div
              key="tab-canasta"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2}}
            >
              <CartCheckoutView
                items={cart}
                customer={customer}
                schedule={schedule}
                onUpdateQty={(cartId, delta) => {
                  setCart((prev) =>
                    prev
                      .map((item) =>
                        item.cartId === cartId
                          ? {...item, quantity: item.quantity + delta}
                          : item,
                      )
                      .filter((item) => item.quantity > 0),
                  );
                }}
                onRemoveItem={(cartId) =>
                  setCart((prev) => prev.filter((i) => i.cartId !== cartId))
                }
                onUpdateCustomer={(patch) =>
                  setCustomer((prev) => ({...prev, ...patch}))
                }
                onExploreMenu={() => handleTabChange('menu')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleTabChange}
        cartCount={cartCount}
        mobileCartRef={mobileCartRef}
        cartBumpKey={cartBumpKey}
      />

      <ProductBottomSheet
        product={sheetState.product}
        initialSize={sheetState.preferredSize}
        onClose={() => setSheetState({product: null})}
        onAddToCart={addItemToCart}
      />

      <PWAInstallModal
        open={showInstallModal}
        onClose={() => setShowInstallModal(false)}
        isIOS={isIOS}
        isInAppBrowser={isInAppBrowser}
        isInstallable={isInstallable}
        onInstallAndroid={install}
      />

      <QRCodeModal open={showQRModal} onClose={() => setShowQRModal(false)} />

      <FlyingPizzaLayer flyingPizzas={flyingPizzas} toastMessage={toastMessage} />
    </div>
  );
}

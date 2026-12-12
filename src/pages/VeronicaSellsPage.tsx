import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lock,
  Menu,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { PageRoute } from '../data/portfolio';
import {
  VERONICA_HERO_IMAGE,
  VERONICA_PRODUCTS,
  VeronicaCategory,
  VeronicaProduct,
} from '../data/veronicaData';

interface CartItem {
  id: string;
  finish: string;
  qty: number;
}

interface VeronicaSellsPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onToast: (message: string) => void;
  onOverlayChange: (open: boolean) => void;
}

const CART_STORAGE_KEY = 'veronica_sells_cart_v2';
const FREE_SHIPPING_THRESHOLD = 50;
const CATEGORIES: VeronicaCategory[] = ['All', 'Kitchen', 'Workspace', 'Home', 'Carry'];
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type DetailTab = 'description' | 'specs' | 'shipping';

const DEFAULT_CART: CartItem[] = [
  { id: 'pour-over', finish: 'Matte Slate', qty: 1 },
  { id: 'desk-lamp', finish: 'Anodized Slate', qty: 1 },
];

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return DEFAULT_CART;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return DEFAULT_CART;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.qty === 'number' &&
          item.qty > 0 &&
          VERONICA_PRODUCTS.some((p) => p.id === item.id)
      );
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_CART;
}

export function VeronicaSellsPage({
  route,
  onNavigate,
  onToast,
  onOverlayChange,
}: VeronicaSellsPageProps) {
  const activeView: 'storefront' | 'product' | 'checkout' =
    route === '/veronica-sells/product'
      ? 'product'
      : route === '/veronica-sells/checkout'
        ? 'checkout'
        : 'storefront';

  const [category, setCategory] = useState<VeronicaCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<VeronicaProduct | null>(null);

  // Dedicated Product Detail state
  const [detailProductId, setDetailProductId] = useState<string>('pour-over');
  const [detailImageIdx, setDetailImageIdx] = useState(0);
  const [detailFinish, setDetailFinish] = useState('Matte Slate');
  const [detailQty, setDetailQty] = useState(1);
  const [detailTab, setDetailTab] = useState<DetailTab>('description');

  // Dedicated Checkout state
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [orderConfirmedCode, setOrderConfirmedCode] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);

  const detailProduct =
    VERONICA_PRODUCTS.find((p) => p.id === detailProductId) ?? VERONICA_PRODUCTS[0];

  useEffect(() => {
    setDetailImageIdx(0);
    setDetailFinish(detailProduct.finishes[0]);
    setDetailQty(1);
    setDetailTab('description');
  }, [detailProduct.id, detailProduct.finishes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    };
  }, []);

  const hasOverlay = bagOpen || mobileMenuOpen || quickViewProduct !== null;
  useEffect(() => {
    onOverlayChange(hasOverlay);
    return () => onOverlayChange(false);
  }, [hasOverlay, onOverlayChange]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (quickViewProduct) {
        event.stopPropagation();
        setQuickViewProduct(null);
      } else if (bagOpen) {
        event.stopPropagation();
        setBagOpen(false);
      } else if (mobileMenuOpen) {
        event.stopPropagation();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [quickViewProduct, bagOpen, mobileMenuOpen]);

  const enrichedCart = useMemo(() => {
    return cart
      .map((entry) => {
        const product = VERONICA_PRODUCTS.find((p) => p.id === entry.id);
        return product ? { ...entry, product } : null;
      })
      .filter((x): x is { id: string; finish: string; qty: number; product: VeronicaProduct } =>
        Boolean(x)
      );
  }, [cart]);

  const totalItems = enrichedCart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = enrichedCart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const discountAmount = promoApplied ? subtotal * 0.1 : 0;
  const standardFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 8;
  const shippingCost = shippingMethod === 'express' ? 18 : standardFee;
  const orderTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = VERONICA_PRODUCTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, searchQuery, sortBy]);

  const addToBag = (product: VeronicaProduct, qty = 1, finish?: string) => {
    const chosenFinish = finish || product.finishes[0];
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.finish === chosenFinish);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.finish === chosenFinish ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { id: product.id, finish: chosenFinish, qty }];
    });
    setOrderConfirmedCode(null);
    onToast(`Added ${qty > 1 ? `${qty} × ` : ''}${product.title} to your bag.`);
  };

  const addStarterBundle = () => {
    const pourOver = VERONICA_PRODUCTS.find((p) => p.id === 'pour-over');
    const lamp = VERONICA_PRODUCTS.find((p) => p.id === 'desk-lamp');
    if (pourOver) addToBag(pourOver, 1, pourOver.finishes[0]);
    if (lamp) addToBag(lamp, 1, lamp.finishes[0]);
    setBagOpen(true);
    onToast('Morning & Evening Starter Bundle added to your bag.');
  };

  const updateQty = (id: string, finish: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.finish === finish ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id: string, finish: string, title: string) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.finish === finish)));
    onToast(`Removed ${title} from your bag.`);
  };

  const openProductDetail = (product: VeronicaProduct) => {
    setDetailProductId(product.id);
    setQuickViewProduct(null);
    setBagOpen(false);
    setMobileMenuOpen(false);
    if (route !== '/veronica-sells/product') {
      onNavigate('/veronica-sells/product');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHeaderSearch = () => {
    setMobileMenuOpen(false);
    if (activeView !== 'storefront') {
      onNavigate('/veronica-sells');
    }
    if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    focusTimerRef.current = window.setTimeout(() => {
      const el = document.getElementById('catalog');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      searchInputRef.current?.focus();
    }, 360);
  };

  const handleApplyPromo = (event: FormEvent) => {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'EVERYDAY10') {
      setPromoApplied(true);
      setPromoError('');
      onToast('Promo code EVERYDAY10 applied — 10% off your order.');
    } else {
      setPromoError('Try code EVERYDAY10 for 10% off.');
    }
  };

  const handleCompleteCheckout = (event: FormEvent) => {
    event.preventDefault();
    if (enrichedCart.length === 0) {
      onToast('Your bag is empty — add an item before checking out.');
      return;
    }
    const orderNum = `VS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmedCode(orderNum);
    setCart([]);
    setPromoApplied(false);
    setPromoInput('');
    onToast(`Order #${orderNum} confirmed for dispatch.`);
  };

  return (
    <div data-theme="veronica" className="min-h-screen w-full bg-[#110F2F] text-[#E3DFFF] pb-28">
      {/* Announcement bar */}
      <div className="bg-[#0C092A] border-b border-[#474554]/50 text-center py-2 px-4 text-xs text-[#C8C4D6]">
        Free standard shipping over <span className="t-mono text-[#34D399]">$50.00</span> · Use
        code <span className="t-mono text-[#FFB4A2]">EVERYDAY10</span> at checkout for 10% off
      </div>

      {/* Sticky Nocturnal Glass Header */}
      <header className="sticky top-0 z-40 bg-[#1A1837]/85 backdrop-blur-md border-b border-[#474554]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/veronica-sells')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7063EC] to-[#F69076] flex items-center justify-center text-[#110F2F] font-bold text-sm">
              V
            </span>
            <span className="t-headline text-xl sm:text-2xl font-bold tracking-tight text-[#E3DFFF]">
              Veronica Sells
            </span>
          </button>

          <nav aria-label="Veronica Sells pages" className="hidden md:flex items-center gap-1.5">
            {[
              { label: 'Shop', route: '/veronica-sells' as PageRoute, id: 'storefront' },
              { label: 'Featured Item', route: '/veronica-sells/product' as PageRoute, id: 'product' },
              { label: 'Checkout', route: '/veronica-sells/checkout' as PageRoute, id: 'checkout' },
            ].map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-4 py-2 min-h-[40px] rounded-full text-sm transition-colors ${
                    active
                      ? 'bg-[#C6C0FF] text-[#18008F] font-semibold shadow-sm'
                      : 'text-[#EAE7FF] font-medium hover:text-white hover:bg-white/12'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleHeaderSearch}
              aria-label="Search catalog"
              className="w-10 h-10 rounded-full bg-[#282647] hover:bg-[#36345C] border border-[#6C698A] flex items-center justify-center text-white transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Open shopping bag, ${totalItems} items`}
              className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-full bg-[#C6C0FF] text-[#18008F] text-sm font-semibold hover:opacity-92 transition-opacity shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="t-mono text-xs px-1.5 py-0.5 rounded-full bg-[#18008F] text-white">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-full bg-[#282647] border border-[#6C698A] flex items-center justify-center text-white"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#474554]/60 bg-[#1A1837] px-4 py-3 flex flex-col gap-1.5 panel-fade-up">
            {[
              { label: 'Shop', route: '/veronica-sells' as PageRoute, id: 'storefront' },
              { label: 'Featured Item', route: '/veronica-sells/product' as PageRoute, id: 'product' },
              { label: 'Checkout', route: '/veronica-sells/checkout' as PageRoute, id: 'checkout' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route);
                }}
                className={`w-full text-left px-4 py-2.5 min-h-[42px] rounded-xl text-sm ${
                  activeView === item.id
                    ? 'bg-[#C6C0FF] text-[#18008F] font-semibold'
                    : 'text-[#E3DFFF] hover:bg-[#282647]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ===================================================================
          SUBPAGE 1 — STOREFRONT & CATALOG
         =================================================================== */}
      {activeView === 'storefront' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 flex flex-col gap-14">
          {/* Hero banner */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl bg-[#1A1837] border border-[#474554]/60 p-6 sm:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-25 blur-3xl bg-[#7063EC]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-1/3 w-72 h-72 rounded-full opacity-20 blur-3xl bg-[#F69076]"
            />

            <div className="lg:col-span-6 relative z-10 flex flex-col gap-5">
              <span className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#FFB4A2]/15 border border-[#FFB4A2]/35 text-[#FFB4A2] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>New autumn home objects</span>
              </span>
              <h1 className="t-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.02em] text-[#E3DFFF]">
                Everyday objects, thoughtfully made.
              </h1>
              <p className="text-base text-[#C8C4D6] leading-relaxed max-w-[46ch]">
                Durable kiln-fired ceramics, cordless warm lighting, and waxed canvas carry built
                for daily use — without the markup.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold hover:opacity-92 transition-opacity"
                >
                  <span>Shop bestsellers</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openProductDetail(VERONICA_PRODUCTS[0])}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#282647] hover:bg-[#333152] border border-[#474554]/70 text-sm font-semibold text-[#E3DFFF] transition-colors"
                >
                  <span>Inspect Pour-Over Set</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative z-10">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#474554]/60 bg-[#0C092A]">
                <MediaImage
                  src={VERONICA_HERO_IMAGE}
                  alt="Cozy modern living space with warm portable lamp, ceramic mug, and textured linen throw"
                  fallbackTone="veronica"
                  fallbackLabel="Veronica Sells — Everyday Home Collection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Trust bar */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Truck, title: 'Ships free over $50', desc: 'Carbon-neutral parcel dispatch in 24 hours.' },
              { icon: RotateCcw, title: '30-day easy returns', desc: 'Prepaid return label tucked inside every box.' },
              { icon: ShieldCheck, title: '2-year warranty', desc: 'Covers lamps, speakers, and brass hardware.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-2xl bg-[#1E1C3C] border border-[#474554]/60 p-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C6C0FF]/14 text-[#C6C0FF] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#E3DFFF]">{title}</h2>
                  <p className="text-xs text-[#C8C4D6] mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </section>

          {/* Interactive Catalog */}
          <section id="catalog" aria-labelledby="vs-catalog-heading" className="scroll-mt-24 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 id="vs-catalog-heading" className="t-headline text-3xl sm:text-4xl font-semibold text-[#E3DFFF]">
                  Shop everyday essentials
                </h2>
                <p className="text-sm text-[#C8C4D6] mt-1">
                  Showing <span className="t-mono text-[#E3DFFF]">{filteredProducts.length}</span> of{' '}
                  <span className="t-mono text-[#E3DFFF]">{VERONICA_PRODUCTS.length}</span> objects
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:flex-initial">
                  <Search
                    className="w-4 h-4 text-[#928FA0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="catalog-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ceramics, lamps..."
                    className="w-full sm:w-60 pl-10 pr-4 py-2 rounded-full bg-[#1E1C3C] border border-[#474554]/80 text-sm text-[#E3DFFF] placeholder:text-[#928FA0] focus:border-[#C6C0FF] focus:outline-none"
                  />
                </div>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 rounded-full bg-[#1E1C3C] border border-[#474554]/80 text-sm text-[#E3DFFF] focus:border-[#C6C0FF] focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </div>
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#C6C0FF] text-[#2600A1]'
                        : 'bg-[#1E1C3C] text-[#C8C4D6] border border-[#474554]/60 hover:text-[#E3DFFF] hover:border-[#C6C0FF]/50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl bg-[#1E1C3C] border border-[#474554]/60 p-12 text-center flex flex-col items-center gap-3">
                <Package className="w-8 h-8 text-[#928FA0]" aria-hidden="true" />
                <p className="text-base font-semibold text-[#E3DFFF]">No objects match that filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setSearchQuery('');
                    setSortBy('featured');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group rounded-[20px] bg-[#1E1C3C] border border-[#474554]/60 hover:border-[#C6C0FF]/60 p-4 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => openProductDetail(product)}
                      className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0C092A] text-left"
                    >
                      <MediaImage
                        src={product.image}
                        alt={product.title}
                        fallbackTone="veronica"
                        fallbackLabel={product.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#110F2F]/85 backdrop-blur-md border border-[#FFB4A2]/45 text-[#FFB4A2] text-[11px] font-semibold">
                          {product.badge}
                        </span>
                      )}
                    </button>

                    <div className="flex-1 flex flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openProductDetail(product)}
                          className="text-left text-base font-semibold text-[#E3DFFF] hover:text-[#C6C0FF] transition-colors"
                        >
                          {product.title}
                        </button>
                        <span className="t-mono text-sm font-semibold text-[#C6C0FF] shrink-0">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-[#C8C4D6]">{product.subtitle}</p>
                      <div className="flex items-center gap-1 text-xs text-[#C8C4D6] pt-1">
                        <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" aria-hidden="true" />
                        <span className="t-mono text-[#E3DFFF]">{product.rating.toFixed(1)}</span>
                        <span className="t-mono text-[#928FA0]">({product.reviews})</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => addToBag(product)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#C6C0FF] text-[#2600A1] text-xs sm:text-sm font-semibold hover:opacity-92 transition-opacity"
                      >
                        Add to bag
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        aria-label={`Quick view ${product.title}`}
                        className="w-10 h-10 rounded-full bg-[#282647] hover:bg-[#333152] border border-[#474554]/70 flex items-center justify-center text-[#E3DFFF] shrink-0"
                      >
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Bundle promo banner */}
          <section className="rounded-3xl bg-gradient-to-r from-[#282647] via-[#342B6E] to-[#4E3EC8]/70 border border-[#C6C0FF]/35 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="t-mono text-xs uppercase tracking-[0.14em] text-[#FFB4A2]">
                Paired ritual · Ships free
              </span>
              <h2 className="t-headline text-2xl sm:text-3xl font-semibold text-[#E3DFFF]">
                The Morning &amp; Evening Starter Set
              </h2>
              <p className="text-sm text-[#E3DFFF]/82">
                Pair the Stoneware Pour-Over Set ($48) with the Halo Cordless Desk Lamp ($68) and
                apply <span className="t-mono text-[#FFB4A2]">EVERYDAY10</span> at checkout to save
                $11.60.
              </p>
            </div>
            <button
              type="button"
              onClick={addStarterBundle}
              className="self-start md:self-center shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFB4A2] text-[#5C1908] text-sm font-semibold hover:opacity-92 transition-opacity"
            >
              <span>Add both to bag · $116.00</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </section>
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 2 — DEDICATED PRODUCT DETAIL
         =================================================================== */}
      {activeView === 'product' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 flex flex-col gap-12">
          <button
            type="button"
            onClick={() => onNavigate('/veronica-sells')}
            className="self-start inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-[#1E1C3C] border border-[#625F7D] hover:border-[#C6C0FF] text-sm font-medium text-[#F0EEFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to shop</span>
          </button>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Gallery column */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden bg-[#0C092A] border border-[#474554]/60">
                <MediaImage
                  src={detailProduct.gallery[detailImageIdx]?.src ?? detailProduct.image}
                  alt={detailProduct.gallery[detailImageIdx]?.alt ?? detailProduct.title}
                  fallbackTone="veronica"
                  fallbackLabel={detailProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {detailProduct.gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {detailProduct.gallery.map((g, idx) => (
                    <button
                      key={g.src}
                      type="button"
                      onClick={() => setDetailImageIdx(idx)}
                      className={`aspect-[4/3] rounded-xl overflow-hidden border transition-all bg-[#0C092A] ${
                        detailImageIdx === idx
                          ? 'border-2 border-[#C6C0FF]'
                          : 'border-[#474554]/60 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <MediaImage
                        src={g.src}
                        alt={g.alt}
                        fallbackTone="veronica"
                        fallbackLabel={g.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Purchase panel */}
            <div className="lg:col-span-5 rounded-3xl bg-[#1A1837] border border-[#474554]/60 p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="t-mono text-xs uppercase tracking-[0.12em] text-[#FFB4A2]">
                    {detailProduct.category}
                  </span>
                  {detailProduct.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C6C0FF]/16 text-[#C6C0FF] text-[11px] font-semibold">
                      {detailProduct.badge}
                    </span>
                  )}
                </div>
                <h1 className="t-headline text-3xl sm:text-4xl font-bold text-[#E3DFFF]">
                  {detailProduct.title}
                </h1>
                <p className="text-sm text-[#C8C4D6]">{detailProduct.subtitle}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="t-mono text-2xl font-semibold text-[#C6C0FF]">
                    ${detailProduct.price.toFixed(2)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#C8C4D6]">
                    <Star className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" aria-hidden="true" />
                    <span className="t-mono text-[#E3DFFF] font-semibold">
                      {detailProduct.rating.toFixed(1)}
                    </span>
                    <span className="t-mono">({detailProduct.reviews} reviews)</span>
                  </span>
                </div>
              </div>

              <div className="border-t border-[#474554]/50 pt-4 flex flex-col gap-2.5">
                <span className="text-xs text-[#C8C4D6]">
                  Finish: <strong className="text-[#E3DFFF]">{detailFinish}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {detailProduct.finishes.map((fin) => (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => setDetailFinish(fin)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                        detailFinish === fin
                          ? 'bg-[#C6C0FF] text-[#2600A1]'
                          : 'bg-[#282647] text-[#E3DFFF] border border-[#474554]/70 hover:border-[#C6C0FF]/50'
                      }`}
                    >
                      {fin}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="inline-flex items-center rounded-full bg-[#282647] border border-[#474554]/70 p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="t-mono w-9 text-center text-sm font-semibold">{detailQty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setDetailQty((q) => q + 1)}
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToBag(detailProduct, detailQty, detailFinish);
                    setBagOpen(true);
                  }}
                  className="flex-1 py-3 px-5 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold hover:opacity-92 transition-opacity"
                >
                  Add to bag · ${(detailProduct.price * detailQty).toFixed(2)}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToBag(detailProduct, detailQty, detailFinish);
                  onNavigate('/veronica-sells/checkout');
                }}
                className="w-full py-3 px-5 rounded-full bg-[#282647] hover:bg-[#333152] border border-[#C6C0FF]/45 text-sm font-semibold text-[#C6C0FF] transition-colors"
              >
                Buy now · Continue to checkout
              </button>

              {/* Spec tabs */}
              <div className="border-t border-[#474554]/50 pt-4 flex flex-col gap-3">
                <div className="flex items-center gap-1 bg-[#110F2F] rounded-full p-1">
                  {(
                    [
                      { id: 'description', label: 'Overview' },
                      { id: 'specs', label: 'Specifications' },
                      { id: 'shipping', label: 'Shipping & care' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setDetailTab(tab.id)}
                      className={`flex-1 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        detailTab === tab.id
                          ? 'bg-[#282647] text-[#E3DFFF]'
                          : 'text-[#928FA0] hover:text-[#E3DFFF]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                {detailTab === 'description' && (
                  <p className="text-sm text-[#C8C4D6] leading-relaxed panel-fade-up">
                    {detailProduct.description}
                  </p>
                )}
                {detailTab === 'specs' && (
                  <dl className="text-xs flex flex-col gap-2 panel-fade-up">
                    <div className="flex justify-between gap-4 py-1.5 border-b border-[#474554]/40">
                      <dt className="text-[#928FA0]">Dimensions</dt>
                      <dd className="t-mono text-[#E3DFFF]">{detailProduct.dimensions}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1.5 border-b border-[#474554]/40">
                      <dt className="text-[#928FA0]">Materials</dt>
                      <dd className="text-[#E3DFFF] text-right">{detailProduct.material}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1.5">
                      <dt className="text-[#928FA0]">SKU</dt>
                      <dd className="t-mono text-[#C6C0FF]">VS-{detailProduct.id.toUpperCase()}</dd>
                    </div>
                  </dl>
                )}
                {detailTab === 'shipping' && (
                  <p className="text-xs text-[#C8C4D6] leading-relaxed panel-fade-up">
                    Dispatches within 24 business hours. Free standard shipping on orders over
                    $50.00, backed by a 30-day return window and 2-year replacement warranty.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Related items */}
          <section className="flex flex-col gap-4">
            <h2 className="t-headline text-2xl font-semibold text-[#E3DFFF]">Complete the setup</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {VERONICA_PRODUCTS.filter((p) => p.id !== detailProduct.id)
                .slice(0, 4)
                .map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openProductDetail(item)}
                    className="text-left rounded-2xl bg-[#1E1C3C] border border-[#474554]/60 hover:border-[#C6C0FF]/60 p-3 flex flex-col gap-2.5 transition-colors"
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#0C092A]">
                      <MediaImage
                        src={item.image}
                        alt={item.title}
                        fallbackTone="veronica"
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-sm font-semibold text-[#E3DFFF] truncate">{item.title}</div>
                    <div className="t-mono text-xs text-[#C6C0FF]">${item.price.toFixed(2)}</div>
                  </button>
                ))}
            </div>
          </section>
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 3 — DEDICATED CHECKOUT
         =================================================================== */}
      {activeView === 'checkout' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/veronica-sells')}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-[#1E1C3C] border border-[#625F7D] hover:border-[#C6C0FF] text-sm font-medium text-[#F0EEFF] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Continue shopping</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#34D399]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Encrypted secure checkout</span>
            </span>
          </div>

          {orderConfirmedCode ? (
            <section className="rounded-3xl bg-[#1A1837] border border-[#34D399]/50 p-10 text-center flex flex-col items-center gap-4 panel-fade-up">
              <div className="w-14 h-14 rounded-full bg-[#34D399]/18 text-[#34D399] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <span className="t-mono text-xs uppercase tracking-[0.16em] text-[#34D399]">
                Order #{orderConfirmedCode}
              </span>
              <h1 className="t-headline text-3xl sm:text-4xl font-bold text-[#E3DFFF]">
                Thank you{customerName ? `, ${customerName}` : ''} — your order is packed next.
              </h1>
              <p className="text-sm text-[#C8C4D6] max-w-md">
                A confirmation receipt for your order has been sent
                {customerEmail ? ` to ${customerEmail}` : ''}. Tracking updates arrive within 24
                hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmedCode(null);
                  onNavigate('/veronica-sells');
                }}
                className="mt-2 px-6 py-3 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold"
              >
                Browse bestsellers
              </button>
            </section>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form
                onSubmit={handleCompleteCheckout}
                className="lg:col-span-7 flex flex-col gap-6 rounded-3xl bg-[#1A1837] border border-[#474554]/60 p-6 sm:p-8"
              >
                <h1 className="t-headline text-3xl font-bold text-[#E3DFFF]">Checkout</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-xs text-[#C8C4D6]">
                    Full name
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="px-4 py-2.5 rounded-xl bg-[#110F2F] border border-[#474554] text-sm text-[#E3DFFF] focus:border-[#C6C0FF] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs text-[#C8C4D6]">
                    Email address
                    <input
                      required
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="px-4 py-2.5 rounded-xl bg-[#110F2F] border border-[#474554] text-sm text-[#E3DFFF] focus:border-[#C6C0FF] focus:outline-none"
                    />
                  </label>
                  <label className="sm:col-span-2 flex flex-col gap-1.5 text-xs text-[#C8C4D6]">
                    Street address
                    <input
                      required
                      type="text"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="418 NW Alder Street, Apt 4B"
                      className="px-4 py-2.5 rounded-xl bg-[#110F2F] border border-[#474554] text-sm text-[#E3DFFF] focus:border-[#C6C0FF] focus:outline-none"
                    />
                  </label>
                  <label className="sm:col-span-2 flex flex-col gap-1.5 text-xs text-[#C8C4D6]">
                    City, state &amp; postal code
                    <input
                      required
                      type="text"
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      placeholder="Portland, OR 97209"
                      className="px-4 py-2.5 rounded-xl bg-[#110F2F] border border-[#474554] text-sm text-[#E3DFFF] focus:border-[#C6C0FF] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className="text-sm font-semibold text-[#E3DFFF]">Shipping method</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setShippingMethod('standard')}
                      className={`text-left p-4 rounded-2xl border transition-colors ${
                        shippingMethod === 'standard'
                          ? 'bg-[#282647] border-[#C6C0FF]'
                          : 'bg-[#110F2F] border-[#474554]/70'
                      }`}
                    >
                      <div className="flex justify-between text-sm font-semibold">
                        <span>Standard (3–5 days)</span>
                        <span className="t-mono text-[#34D399]">
                          {standardFee === 0 ? 'Free' : `$${standardFee.toFixed(2)}`}
                        </span>
                      </div>
                      <p className="text-xs text-[#C8C4D6] mt-1">Free on orders over $50.00</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingMethod('express')}
                      className={`text-left p-4 rounded-2xl border transition-colors ${
                        shippingMethod === 'express'
                          ? 'bg-[#282647] border-[#C6C0FF]'
                          : 'bg-[#110F2F] border-[#474554]/70'
                      }`}
                    >
                      <div className="flex justify-between text-sm font-semibold">
                        <span>Express (2-day air)</span>
                        <span className="t-mono text-[#E3DFFF]">$18.00</span>
                      </div>
                      <p className="text-xs text-[#C8C4D6] mt-1">Priority dispatch &amp; SMS alerts</p>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={enrichedCart.length === 0}
                  className="w-full py-3.5 px-6 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold hover:opacity-92 disabled:opacity-40 transition-opacity"
                >
                  Place order · ${orderTotal.toFixed(2)}
                </button>
              </form>

              <aside className="lg:col-span-5 rounded-3xl bg-[#1E1C3C] border border-[#474554]/60 p-6 flex flex-col gap-5">
                <h2 className="text-lg font-semibold text-[#E3DFFF]">
                  Order summary ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </h2>

                {enrichedCart.length === 0 ? (
                  <p className="text-sm text-[#C8C4D6]">
                    Your bag is empty — head back to the storefront to add items.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-1">
                    {enrichedCart.map(({ id, finish, qty, product }) => (
                      <li
                        key={`${id}-${finish}`}
                        className="flex items-center gap-3 pb-3 border-b border-[#474554]/40 last:border-b-0"
                      >
                        <div className="w-16 aspect-[4/3] rounded-lg overflow-hidden bg-[#0C092A] shrink-0">
                          <MediaImage
                            src={product.image}
                            alt={product.title}
                            fallbackTone="veronica"
                            fallbackLabel={product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold truncate">{product.title}</div>
                          <div className="text-xs text-[#928FA0]">
                            {finish} · Qty {qty}
                          </div>
                        </div>
                        <span className="t-mono text-sm text-[#E3DFFF]">
                          ${(product.price * qty).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#928FA0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (EVERYDAY10)"
                      className="w-full pl-9 pr-3 py-2 rounded-full bg-[#110F2F] border border-[#474554] text-xs text-[#E3DFFF] placeholder:text-[#928FA0] focus:border-[#C6C0FF] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#282647] hover:bg-[#333152] border border-[#474554] text-xs font-semibold text-[#E3DFFF]"
                  >
                    Apply
                  </button>
                </form>
                {promoError && <p className="text-xs text-[#FFB4AB] -mt-3">{promoError}</p>}
                {promoApplied && (
                  <div className="flex items-center justify-between text-xs text-[#34D399] bg-[#34D399]/10 border border-[#34D399]/30 rounded-full px-3.5 py-1.5 -mt-2">
                    <span>EVERYDAY10 (10% off) applied</span>
                    <button
                      type="button"
                      onClick={() => setPromoApplied(false)}
                      className="underline hover:opacity-80"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <dl className="flex flex-col gap-2 text-sm border-t border-[#474554]/50 pt-4">
                  <div className="flex justify-between text-[#C8C4D6]">
                    <dt>Subtotal</dt>
                    <dd className="t-mono text-[#E3DFFF]">${subtotal.toFixed(2)}</dd>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#34D399]">
                      <dt>Discount (10%)</dt>
                      <dd className="t-mono">−${discountAmount.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#C8C4D6]">
                    <dt>Shipping</dt>
                    <dd className="t-mono text-[#E3DFFF]">
                      {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                    </dd>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#E3DFFF] border-t border-[#474554]/50 pt-3 mt-1">
                    <dt>Total</dt>
                    <dd className="t-mono text-[#C6C0FF]">${orderTotal.toFixed(2)}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          )}
        </main>
      )}

      {/* Quick-View Modal */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.title}`}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-[75] bg-[#0C092A]/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#1A1837] border border-[#C6C0FF]/35 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 panel-fade-up relative"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#282647] flex items-center justify-center text-[#E3DFFF]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#0C092A]">
              <MediaImage
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
                fallbackTone="veronica"
                fallbackLabel={quickViewProduct.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="t-mono text-[11px] uppercase text-[#FFB4A2]">
                  {quickViewProduct.category}
                </span>
                <h3 className="t-headline text-2xl font-bold text-[#E3DFFF]">
                  {quickViewProduct.title}
                </h3>
                <span className="t-mono text-lg text-[#C6C0FF]">
                  ${quickViewProduct.price.toFixed(2)}
                </span>
                <p className="text-xs text-[#C8C4D6] leading-relaxed pt-1">
                  {quickViewProduct.description}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToBag(quickViewProduct);
                    setQuickViewProduct(null);
                    setBagOpen(true);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold"
                >
                  Add to bag
                </button>
                <button
                  type="button"
                  onClick={() => openProductDetail(quickViewProduct)}
                  className="w-full py-2.5 rounded-full bg-[#282647] border border-[#474554] text-xs font-semibold text-[#E3DFFF]"
                >
                  View full product page →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Shopping Bag Drawer */}
      {bagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          onClick={() => setBagOpen(false)}
          className="fixed inset-0 z-[76] bg-[#0C092A]/75 backdrop-blur-sm flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#1A1837] border-l border-[#474554]/70 p-6 flex flex-col gap-5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="t-headline text-2xl font-bold">Your bag ({totalItems})</h2>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close shopping bag"
                className="w-9 h-9 rounded-full bg-[#282647] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#110F2F] border border-[#474554]/60 p-3.5 flex flex-col gap-2">
              <p className="text-xs text-[#C8C4D6]">
                {freeShippingRemaining === 0 && subtotal > 0 ? (
                  <span className="text-[#34D399] font-semibold">
                    You unlocked free standard shipping!
                  </span>
                ) : (
                  <>
                    Add <span className="t-mono text-[#E3DFFF]">${freeShippingRemaining.toFixed(2)}</span>{' '}
                    more for free standard shipping.
                  </>
                )}
              </p>
              <div className="h-1.5 rounded-full bg-[#282647] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C6C0FF] to-[#34D399] transition-all duration-300"
                  style={{ width: `${shippingProgressPct}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-3">
              {enrichedCart.length === 0 ? (
                <div className="my-auto text-center flex flex-col items-center gap-3">
                  <ShoppingBag className="w-8 h-8 text-[#928FA0]" />
                  <p className="text-sm text-[#C8C4D6]">Your bag is empty — browse bestsellers.</p>
                </div>
              ) : (
                enrichedCart.map(({ id, finish, qty, product }) => (
                  <div
                    key={`${id}-${finish}`}
                    className="flex gap-3 p-3 rounded-2xl bg-[#1E1C3C] border border-[#474554]/50"
                  >
                    <div className="w-20 aspect-[4/3] rounded-xl overflow-hidden bg-[#0C092A] shrink-0">
                      <MediaImage
                        src={product.image}
                        alt={product.title}
                        fallbackTone="veronica"
                        fallbackLabel={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">{product.title}</div>
                          <div className="text-[11px] text-[#928FA0]">{finish}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(id, finish, product.title)}
                          aria-label={`Remove ${product.title}`}
                          className="text-[#928FA0] hover:text-[#FFB4AB]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full bg-[#110F2F] border border-[#474554]/60">
                          <button
                            type="button"
                            onClick={() => updateQty(id, finish, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="t-mono text-xs w-6 text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(id, finish, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="t-mono text-sm font-semibold text-[#C6C0FF]">
                          ${(product.price * qty).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#474554]/60 pt-4 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#C8C4D6]">Subtotal</span>
                <span className="t-mono text-lg font-semibold text-[#E3DFFF]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={enrichedCart.length === 0}
                onClick={() => {
                  setBagOpen(false);
                  onNavigate('/veronica-sells/checkout');
                }}
                className="w-full py-3 rounded-full bg-[#C6C0FF] text-[#2600A1] text-sm font-semibold hover:opacity-92 disabled:opacity-40 transition-opacity"
              >
                Continue to checkout →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

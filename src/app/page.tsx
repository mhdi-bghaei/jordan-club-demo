"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Flame, SearchX } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import QuickViewModal from "@/components/QuickViewModal";
import CartDrawer from "@/components/CartDrawer";
import TrustAndFooter from "@/components/TrustAndFooter";
import {
  CATEGORY_META,
  CartItem,
  HERO_SLIDES,
  HeroColorVariant,
  Product,
  ProductCategory,
  PRODUCTS,
} from "@/data/products";
import { toFaDigits } from "@/lib/utils";

const STORAGE_KEY = "jordan_club_cart_v1";
const ORDERED_CATEGORIES: ProductCategory[] = ["men", "women", "kids"];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const hydratedRef = useRef(false);
  const catalogRef = useRef<HTMLDivElement>(null);

  // خواندن سبد خرید از localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // نادیده گرفتن خطا در حالت‌های محدود مرورگر
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  // ذخیره تغییرات سبد
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // نادیده گرفتن خطا
    }
  }, [cart]);

  const addToCart = (incoming: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === incoming.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === incoming.cartKey
            ? { ...i, quantity: i.quantity + incoming.quantity }
            : i
        );
      }
      return [...prev, incoming];
    });
    setCartOpen(true);
  };

  const handleAddHeroToCart = (variant: HeroColorVariant) => {
    const heroSlide = HERO_SLIDES[0];
    addToCart({
      cartKey: `${heroSlide.id}-${variant.label}-42`,
      productId: heroSlide.id,
      name: "جردن جامپ‌من ۲۰۲۱ PF",
      englishName: heroSlide.modelName,
      image: variant.image,
      price: variant.price,
      color: variant.label,
      size: 42,
      quantity: 1,
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (cartKey: string) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const saleProducts = useMemo(() => PRODUCTS.filter((p) => p.isOnSale), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.englishName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.usage.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const isSearching = searchQuery.trim().length > 0;

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToCatalog}
      />

      <HeroSection onAddHeroToCart={handleAddHeroToCart} />

      <div ref={catalogRef} className="max-w-7xl mx-auto px-5 sm:px-8 space-y-24 py-20">
        {isSearching ? (
          <section className="scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10 border-b border-white/10 pb-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  نتایج جستجو برای «{searchQuery}»
                </h2>
                <p className="mt-1 text-sm text-neutral-400">
                  {toFaDigits(searchResults.length)} مدل پیدا شد
                </p>
              </div>
              <button
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-lg border border-white/20 text-xs font-bold hover:bg-white/10 transition cursor-pointer"
              >
                پاک کردن جستجو
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center flex flex-col items-center gap-3 text-neutral-400">
                <SearchX className="w-12 h-12 text-neutral-600" />
                <p className="text-sm font-medium">مدلی با این عبارت پیدا نشد.</p>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* بخش فروش ویژه */}
            <section id="sale" className="scroll-mt-24">
              <div className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-l from-red-950/35 via-[#111111] to-[#0b0b0b] p-6 sm:p-10">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 mb-2">
                      <Flame className="w-4 h-4" />
                      پیشنهادهای لحظه‌ای
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">
                      فروش ویژه جردن کلاب
                    </h2>
                  </div>
                  <span
                    dir="ltr"
                    className="font-display text-xs tracking-[0.25em] text-red-400/70 font-bold"
                  >
                    LIMITED SALE
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {saleProducts.slice(0, 3).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={setSelectedProduct}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* سه دسته‌بندی اصلی: مردانه، زنانه، بچگانه */}
            {ORDERED_CATEGORIES.map((category) => {
              const meta = CATEGORY_META[category];
              const list = PRODUCTS.filter((p) => p.category === category);

              return (
                <section key={category} id={category} className="scroll-mt-24">
                  <div className="flex flex-wrap items-end justify-between gap-4 mb-10 border-b border-white/10 pb-5">
                    <div>
                      <span
                        dir="ltr"
                        className="block text-right font-display text-[11px] font-bold tracking-[0.25em] text-red-500 mb-1"
                      >
                        {meta.englishTitle}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-white">
                        {meta.title}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-400">
                        {meta.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-neutral-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                      {toFaDigits(list.length)} مدل موجود
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {list.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={setSelectedProduct}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        )}
      </div>

      <TrustAndFooter />

      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={() => setCart([])}
      />
    </main>
  );
}
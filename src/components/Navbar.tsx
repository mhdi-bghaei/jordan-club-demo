"use client";

import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
}

const NAV_LINKS = [
  { label: "خانه", href: "#hero" },
  { label: "فروش ویژه", href: "#sale" },
  { label: "مردانه", href: "#men" },
  { label: "زنانه", href: "#women" },
  { label: "بچگانه", href: "#kids" },
];

export default function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#090909]/85 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* برند جردن کلاب */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="منو"
            className="md:hidden w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-200 transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center bg-white/5 group-hover:border-white/50 transition">
              <span className="font-display font-black text-sm tracking-tighter text-white">
                JC
              </span>
            </div>
            <div className="leading-none">
              <span className="block font-display text-sm font-black tracking-[0.2em] text-white">
                JORDAN
              </span>
              <span className="block text-[11px] font-medium text-neutral-400 mt-0.5">
                جردن کلاب
              </span>
            </div>
          </a>
        </div>

        {/* منوی دسکتاپ */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 transition ${
                idx === 0
                  ? "text-white after:absolute after:bottom-0 after:right-0 after:w-full after:h-[2px] after:bg-white"
                  : item.href === "#sale"
                  ? "text-red-400 hover:text-red-300"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* جستجو و سبد خرید */}
        <div className="flex items-center gap-2 sm:gap-3">
          {searchOpen ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearchSubmit();
              }}
              className="flex items-center bg-white/10 border border-white/15 rounded-full px-3 py-1.5 transition-all"
            >
              <Search className="w-4 h-4 text-neutral-400 ml-2 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی مدل کتونی..."
                className="bg-transparent text-xs text-white placeholder-neutral-400 focus:outline-none w-28 sm:w-44"
              />
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  setSearchOpen(false);
                }}
                aria-label="بستن جستجو"
                className="text-neutral-400 hover:text-white mr-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="جستجو"
              className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-200 transition cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-200 transition cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -left-0.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-[11px] font-bold flex items-center justify-center text-white">
                {new Intl.NumberFormat("fa-IR").format(cartCount)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* منوی کشویی موبایل */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-white/10 bg-[#0d0d0d]/95 backdrop-blur-lg px-5 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-lg text-sm font-medium transition ${
                item.href === "#sale"
                  ? "text-red-400 hover:bg-red-500/10"
                  : "text-neutral-200 hover:bg-white/10"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
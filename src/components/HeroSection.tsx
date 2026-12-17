"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { HERO_SLIDES, HeroColorVariant } from "@/data/products";
import { assetPath, formatToman } from "@/lib/utils";

interface HeroSectionProps {
  onAddHeroToCart?: (variant: HeroColorVariant) => void;
}

export default function HeroSection({ onAddHeroToCart }: HeroSectionProps) {
  const slide = HERO_SLIDES[0];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = slide.variants[activeIndex];

  useEffect(() => {
    slide.variants.forEach((variant) => {
      const img = new window.Image();
      img.src = assetPath(variant.image);
    });
  }, [slide.variants]);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full pt-20 overflow-hidden bg-[#090909] flex flex-col justify-between"
    >
      {/* خطوط منحنی محو پس‌زمینه و هاله رنگی پویا */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${active.accentHex}26 0%, transparent 52%)`,
        }}
      />
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-50 180 C 320 60, 480 420, 760 280 C 1020 150, 1180 460, 1500 220"
          stroke={active.accentHex}
          strokeWidth="1.2"
          className="transition-colors duration-700"
        />
        <path
          d="M-80 680 C 300 480, 620 820, 980 560 C 1180 420, 1320 740, 1520 600"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* نشانگر عمودی رنگ/اسلاید سمت راست (مشابه طرح) */}
      <div className="hidden lg:flex flex-col gap-3.5 items-center fixed right-7 top-1/2 -translate-y-1/2 z-30">
        {slide.variants.map((variant, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={variant.id}
              onClick={() => setActiveIndex(idx)}
              aria-label={`انتخاب رنگ ${variant.label}`}
              className="group p-1"
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: isActive ? "10px" : "7px",
                  height: isActive ? "28px" : "7px",
                  backgroundColor: isActive ? variant.accentHex : "#525252",
                }}
              />
            </button>
          );
        })}
      </div>

      {/* بخش اصلی: تایپوگرافی انگلیسی + کفش شناور مورب */}
      <div className="relative flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 flex flex-col justify-center items-center py-6 lg:py-0">
        {/* لایه واترمارک بسیار بزرگ پشت صحنه */}
        <div
          dir="ltr"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center overflow-hidden opacity-[0.04]"
        >
          <span className="font-display font-black uppercase text-[22vw] tracking-tighter leading-none text-white whitespace-nowrap">
            {slide.titleLeft}
            {slide.titleRight}
          </span>
        </div>

        {/* تایپوگرافی دوتیکه Jump / man در کنار کفش (LTR برای حفظ زیبایی طرح) */}
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[540px]">
          <div
            dir="ltr"
            className="pointer-events-none select-none w-full grid grid-cols-2 items-center gap-4 lg:gap-24 z-10 px-2"
          >
            <div className="text-left">
              <span
                className="block font-display font-black text-[15vw] sm:text-[11vw] lg:text-[9.5rem] leading-none tracking-tight transition-colors duration-700"
                style={{ color: active.accentHex }}
              >
                {slide.titleLeft}
              </span>
              <span className="hidden sm:block mt-3 text-xs sm:text-sm tracking-[0.55em] uppercase text-neutral-300 font-medium pl-2">
                {slide.subtitle}
              </span>
            </div>

            <div className="text-right pr-2">
              <span
                className="block font-display text-xs sm:text-lg font-extrabold tracking-[0.28em] uppercase mb-1 transition-colors duration-700"
                style={{ color: active.accentHex }}
              >
                2021 {active.tag}
              </span>
              <span className="block font-display font-black text-[15vw] sm:text-[11vw] lg:text-[9.5rem] leading-none tracking-tight text-neutral-400/90">
                {slide.titleRight}
              </span>
            </div>
          </div>

          {/* تصویر کفش شناور روی تایپوگرافی */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.img
                fetchPriority="high"
                decoding="async"
                key={active.id}
                src={assetPath(active.image)}
                alt={`${slide.modelName} - ${active.label}`}
                initial={{ opacity: 0, scale: 0.9, rotate: -6, y: 18 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, rotate: 5, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-[300px] sm:w-[400px] lg:w-[500px] xl:w-[540px] h-auto object-contain drop-shadow-[0_32px_45px_rgba(0,0,0,0.85)]"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* بلوک قیمت، نشان اختصاصی و نام مدل زیر کفش */}
        <div className="relative z-30 mt-2 lg:-mt-8 flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span
              className="px-2.5 py-0.5 rounded text-[11px] font-bold text-white transition-colors duration-700"
              style={{ backgroundColor: active.accentHex }}
            >
              {slide.editionLabel}
            </span>
            <h1 className="font-display font-black text-base sm:text-xl tracking-wider text-white">
              {slide.modelName}
            </h1>
          </div>
          <p
            className="mt-2 font-black text-2xl sm:text-3xl tracking-tight transition-colors duration-700"
            style={{ color: active.accentHex }}
          >
            {formatToman(active.price)}
          </p>
        </div>
      </div>

      {/* نوار پایین هیرو: انتخاب رنگ + دکمه‌های خرید + الهام طراحی */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-5 sm:px-8 pb-10 pt-4 grid grid-cols-1 lg:grid-cols-3 items-end gap-8 border-t border-white/5">
        {/* الهام طراحی */}
        <div className="order-3 lg:order-1 text-right">
          <h2 className="text-xs font-bold tracking-wider text-white mb-2">
            {slide.inspirationTitle}
          </h2>
          <p className="text-xs leading-6 text-neutral-400 max-w-xs">
            {slide.inspirationText}
          </p>
        </div>

        {/* دکمه‌های اقدام */}
        <div className="order-1 lg:order-2 flex items-center justify-center gap-3">
          <button
            onClick={() => onAddHeroToCart?.(active)}
            className="px-7 py-3.5 bg-white text-black text-xs sm:text-sm font-bold rounded-sm hover:bg-neutral-200 transition flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            افزودن به سبد خرید
          </button>
          <a
            href="#men"
            className="px-7 py-3.5 border border-white/40 text-white text-xs sm:text-sm font-bold rounded-sm hover:border-white hover:bg-white/10 transition flex items-center gap-2"
          >
            مشاهده کلکسیون
            <ArrowLeft className="w-4 h-4" />
          </a>
        </div>

        {/* انتخابگر رنگ کفش */}
        <div className="order-2 lg:order-3 flex flex-col items-start lg:items-end">
          <span className="text-xs font-bold text-neutral-300 mb-3">
            انتخاب رنگ ({active.label}):
          </span>
          <div className="flex items-center gap-3">
            {slide.variants.map((variant, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={variant.id}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={variant.label}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 p-1.5 rounded-lg bg-white/[0.04] border transition-all cursor-pointer ${
                    isSelected
                      ? "scale-105 bg-white/[0.09]"
                      : "border-white/10 hover:border-white/30 opacity-75 hover:opacity-100"
                  }`}
                  style={
                    isSelected ? { borderColor: variant.accentHex } : undefined
                  }
                >
                  <img
                    src={assetPath(variant.image)}
                    alt={variant.label}
                    className="w-full h-full object-contain"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
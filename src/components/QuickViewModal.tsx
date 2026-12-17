"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ShoppingBag,
  ShieldCheck,
  RotateCcw,
  Footprints,
} from "lucide-react";
import { CartItem, Product } from "@/data/products";
import { assetPath, discountPercent, formatToman, toFaDigits } from "@/lib/utils";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<number>(42);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[Math.floor(product.sizes.length / 2)]);
    setSelectedColor(product.colors[0].name);
    setImgError(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [product, onClose]);

  const handleAdd = () => {
    if (!product) return;
    onAddToCart({
      cartKey: `${product.id}-${selectedColor}-${selectedSize}`,
      productId: product.id,
      name: product.name,
      englishName: product.englishName,
      image: product.image,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111111] border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="بستن"
              className="absolute top-4 left-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* تصویر */}
            <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0c0c0c] p-8 flex items-center justify-center min-h-[280px]">
              {!imgError ? (
                <img
                  src={assetPath(product.image)}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  className="w-full max-w-[340px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-neutral-500">
                  <Footprints className="w-16 h-16" />
                  <span
                    dir="ltr"
                    className="font-display text-xs tracking-widest uppercase text-center"
                  >
                    {product.englishName}
                  </span>
                </div>
              )}

              {discountPercent(product.price, product.originalPrice) > 0 && (
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded bg-red-600 text-white text-xs font-bold">
                  {toFaDigits(discountPercent(product.price, product.originalPrice))}٪ تخفیف ویژه
                </span>
              )}
            </div>

            {/* جزئیات و انتخاب سایز */}
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <span
                  dir="ltr"
                  className="block text-right font-display text-xs tracking-[0.2em] text-neutral-400"
                >
                  {product.englishName}
                </span>
                <h2 className="mt-1.5 text-2xl font-black text-white">
                  {product.name}
                </h2>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-black text-red-500">
                    {formatToman(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-neutral-500 line-through">
                      {formatToman(product.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-7 text-neutral-300">
                  {product.description}
                </p>

                {/* مشخصات */}
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                    <span className="block text-neutral-500 mb-1">جنس رویه</span>
                    <span className="font-medium text-neutral-200">{product.material}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                    <span className="block text-neutral-500 mb-1">کاربرد اصلی</span>
                    <span className="font-medium text-neutral-200">{product.usage}</span>
                  </div>
                </div>

                {/* انتخاب رنگ */}
                <div className="mt-5">
                  <span className="block text-xs font-bold text-neutral-300 mb-2">
                    رنگ‌بندی: {selectedColor}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => {
                      const active = selectedColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                            active
                              ? "border-white bg-white/15 text-white"
                              : "border-white/10 text-neutral-400 hover:border-white/30"
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-white/30"
                            style={{ backgroundColor: c.hex }}
                          />
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* انتخاب سایز */}
                <div className="mt-5">
                  <span className="block text-xs font-bold text-neutral-300 mb-2">
                    انتخاب سایز (ایرانی / EU):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`w-12 h-10 rounded-lg border text-sm font-bold transition cursor-pointer ${
                            active
                              ? "bg-white text-black border-white"
                              : "bg-white/[0.03] text-neutral-300 border-white/10 hover:border-white/40"
                          }`}
                        >
                          {toFaDigits(size)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-neutral-200 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  افزودن به سبد خرید
                </button>
                <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    ضمانت اصالت دمو
                  </span>
                  <span className="flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
                    ۷ روز تعویض سایز
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
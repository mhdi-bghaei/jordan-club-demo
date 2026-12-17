"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Footprints } from "lucide-react";
import { Product } from "@/data/products";
import { assetPath, discountPercent, formatToman, toFaDigits } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const off = discountPercent(product.price, product.originalPrice);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
      onClick={() => onSelect(product)}
      className="group relative flex flex-col rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/25 overflow-hidden transition-colors cursor-pointer"
    >
      {/* بخش تصویر */}
      <div className="relative aspect-[4/3] w-full bg-gradient-to-b from-[#161616] to-[#0e0e0e] flex items-center justify-center p-5 overflow-hidden">
        {/* برچسب‌ها */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {off > 0 && (
            <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[11px] font-bold">
              {toFaDigits(off)}٪ تخفیف
            </span>
          )}
          {product.isExclusive && (
            <span className="px-2 py-0.5 rounded bg-white text-black text-[11px] font-bold">
              نسخه محدود
            </span>
          )}
        </div>

        {/* هاله رنگی ملایم هنگام هاور */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 60%, ${product.colors[0].hex}28 0%, transparent 65%)`,
          }}
        />

        {!imgError ? (
          <img
            src={assetPath(product.image)}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
          />
        ) : (
          <div className="relative z-10 flex flex-col items-center justify-center text-center gap-2 opacity-60 group-hover:opacity-90 transition">
            <Footprints className="w-12 h-12 text-neutral-500" />
            <span
              dir="ltr"
              className="font-display text-[11px] font-extrabold tracking-widest text-neutral-400 max-w-[180px]"
            >
              {product.englishName}
            </span>
            <span className="text-[10px] text-neutral-500">
              در انتظار افزودن تصویر WebP
            </span>
          </div>
        )}

        {/* دکمه نمایش سریع هنگام هاور */}
        <div className="absolute bottom-3 left-3 z-20 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-medium">
            <Eye className="w-3.5 h-3.5" />
            مشاهده سریع
          </span>
        </div>
      </div>

      {/* اطلاعات محصول */}
      <div className="flex-1 flex flex-col justify-between p-5">
        <div>
          <span
            dir="ltr"
            className="block text-right font-display text-[10px] tracking-[0.18em] text-neutral-500 uppercase truncate"
          >
            {product.englishName}
          </span>
          <h3 className="mt-1 text-base font-bold text-white group-hover:text-red-400 transition-colors">
            {product.name}
          </h3>

          {/* دایره‌های رنگ */}
          <div className="mt-3 flex items-center gap-2">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-white/30"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[11px] text-neutral-500 mr-1">
              سایز {toFaDigits(product.sizes[0])} تا{" "}
              {toFaDigits(product.sizes[product.sizes.length - 1])}
            </span>
          </div>
        </div>

        {/* قیمت */}
        <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-end justify-between gap-2">
          <div>
            {product.originalPrice && (
              <span className="block text-xs text-neutral-500 line-through">
                {formatToman(product.originalPrice)}
              </span>
            )}
            <span className="block text-base sm:text-lg font-black text-white">
              {formatToman(product.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="px-3.5 py-2 rounded-lg bg-white text-black text-xs font-bold hover:bg-neutral-200 transition cursor-pointer shrink-0"
          >
            انتخاب سایز
          </button>
        </div>
      </div>
    </motion.article>
  );
}
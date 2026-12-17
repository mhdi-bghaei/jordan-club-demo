"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Footprints,
} from "lucide-react";
import { CartItem } from "@/data/products";
import { assetPath, formatToman, normalizeDigits, toFaDigits } from "@/lib/utils";

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemove: (cartKey: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 10000000;
const SHIPPING_COST = 120000;

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [orderCode, setOrderCode] = useState("");

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      if (step === "success") setStep("cart");
      setError("");
    }, 250);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = normalizeDigits(phone);

    if (fullName.trim().length < 3 || city.trim().length < 2) {
      setError("لطفاً نام کامل و شهر محل تحویل را وارد کنید.");
      return;
    }
    if (!/^09\d{9}$/.test(cleanPhone)) {
      setError("شماره موبایل را با فرمت صحیح (مثلاً 09123456789) وارد کنید.");
      return;
    }
    if (address.trim().length < 8) {
      setError("لطفاً نشانی دقیق‌تری برای ثبت سفارش آزمایشی وارد کنید.");
      return;
    }

    setError("");
    const code = `JC-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCode(code);
    onClearCart();
    setStep("success");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end" dir="ltr">
          {/* پس‌زمینه */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* پنل سبد از سمت چپ (هماهنگ با محل آیکون سبد در هدر RTL) */}
          <motion.aside
            dir="rtl"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 bottom-0 z-10 w-full max-w-md bg-[#0f0f0f] border-r border-white/10 shadow-2xl flex flex-col"
          >
            {/* هدر */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {step === "checkout" && (
                  <button
                    onClick={() => {
                      setStep("cart");
                      setError("");
                    }}
                    aria-label="بازگشت"
                    className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-300 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                <ShoppingBag className="w-5 h-5 text-red-500" />
                <h2 className="text-base font-bold text-white">
                  {step === "cart" && "سبد خرید شما"}
                  {step === "checkout" && "ثبت سفارش آزمایشی"}
                  {step === "success" && "تایید سفارش"}
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="بستن سبد خرید"
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* محتوا */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === "cart" && items.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-14 h-14 text-neutral-600 mb-4" />
                  <p className="text-base font-bold text-neutral-200">
                    سبد خریدت فعلاً خالیه
                  </p>
                  <p className="mt-2 text-xs text-neutral-500 max-w-[230px]">
                    مدل دلخواهت رو از بین ۱۸ کتونی مردانه، زنانه و بچگانه انتخاب کن.
                  </p>
                </div>
              )}

              {step === "cart" && items.length > 0 && (
                <div className="flex flex-col gap-4">
                  {items.map((item) => (
                    <CartRow
                      key={item.cartKey}
                      item={item}
                      onUpdateQty={onUpdateQty}
                      onRemove={onRemove}
                    />
                  ))}
                </div>
              )}

              {step === "checkout" && (
                <form id="demo-checkout-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-6">
                    این نسخه دمو و نمونه‌کار است؛ هیچ درگاه بانکی فعال نیست و اطلاعات شما
                    صرفاً برای نمایش فرآیند خرید بررسی می‌شود.
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-300 mb-1.5">
                      نام و نام خانوادگی
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثلاً علی رضایی"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-neutral-300 mb-1.5">
                        شهر
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="تهران، شیراز، مشهد..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-neutral-300 mb-1.5">
                        شماره موبایل
                      </label>
                      <input
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09123456789"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-neutral-500 text-right focus:outline-none focus:border-white/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-300 mb-1.5">
                      آدرس تحویل
                    </label>
                    <textarea
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="خیابان، کوچه، پلاک، واحد..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/50 resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}
                </form>
              )}

              {step === "success" && (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-black text-white">
                    سفارش آزمایشی ثبت شد
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-neutral-400 max-w-xs">
                    {fullName} عزیز، فرآیند خرید با موفقیت شبیه‌سازی شد. کد پیگیری نمادین
                    شما:
                  </p>
                  <span
                    dir="ltr"
                    className="mt-4 px-4 py-2 rounded-lg bg-white/10 border border-white/20 font-display text-sm font-bold tracking-widest text-white"
                  >
                    {orderCode}
                  </span>
                  <button
                    onClick={handleClose}
                    className="mt-8 px-6 py-3 rounded-xl bg-white text-black text-sm font-bold hover:bg-neutral-200 transition cursor-pointer"
                  >
                    بازگشت به فروشگاه
                  </button>
                </div>
              )}
            </div>

            {/* فوتر محاسبات */}
            {step !== "success" && items.length > 0 && (
              <div className="px-6 py-5 border-t border-white/10 bg-[#141414] space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-neutral-400">
                    <span>جمع کالاها</span>
                    <span>{formatToman(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>هزینه ارسال</span>
                    <span>{shipping === 0 ? "رایگان" : formatToman(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                    <span>مبلغ قابل پرداخت</span>
                    <span>{formatToman(total)}</span>
                  </div>
                </div>

                {step === "cart" ? (
                  <button
                    onClick={() => setStep("checkout")}
                    className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition cursor-pointer"
                  >
                    تکمیل سفارش (نسخه دمو)
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="demo-checkout-form"
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition cursor-pointer"
                  >
                    ثبت نهایی سفارش دمو
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function CartRow({
  item,
  onUpdateQty,
  onRemove,
}: {
  item: CartItem;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemove: (cartKey: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
      <div className="w-20 h-20 rounded-lg bg-[#171717] p-1.5 flex items-center justify-center shrink-0">
        {!imgError ? (
          <img
            src={assetPath(item.image)}
            alt={item.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <Footprints className="w-7 h-7 text-neutral-500" />
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-white truncate">
              {item.name}
            </h4>
            <p className="text-[11px] text-neutral-400 mt-0.5">
              رنگ: {item.color} · سایز: {toFaDigits(item.size)}
            </p>
          </div>
          <button
            onClick={() => onRemove(item.cartKey)}
            aria-label="حذف"
            className="text-neutral-500 hover:text-red-400 transition cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-black/40 rounded-lg border border-white/10 p-1">
            <button
              onClick={() => onUpdateQty(item.cartKey, 1)}
              aria-label="افزایش تعداد"
              className="w-6 h-6 rounded hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold w-5 text-center">
              {toFaDigits(item.quantity)}
            </span>
            <button
              onClick={() => onUpdateQty(item.cartKey, -1)}
              aria-label="کاهش تعداد"
              className="w-6 h-6 rounded hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="text-xs font-black text-white">
            {formatToman(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
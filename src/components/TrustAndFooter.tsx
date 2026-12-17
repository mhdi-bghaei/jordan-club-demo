import { ShieldCheck, RotateCcw, Truck, Headphones } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "ضمانت اصالت و کیفیت",
    desc: "کنترل دوخت، متریال و بسته‌بندی پیش از ارسال برای تمام مدل‌ها",
  },
  {
    icon: RotateCcw,
    title: "۷ روز تعویض سایز",
    desc: "امکان تعویض سایز بدون دردسر در صورت عدم استفاده بیرونی",
  },
  {
    icon: Truck,
    title: "ارسال سریع سراسری",
    desc: "تحویل اکسپرس در تهران و ارسال ایمن پستی به تمام شهرهای ایران",
  },
  {
    icon: Headphones,
    title: "مشاوره انتخاب سایز",
    desc: "پشتیبانی آنلاین برای انتخاب دقیق سایز بر اساس طول پا (سانتی‌متر)",
  },
];

export default function TrustAndFooter() {
  return (
    <>
      {/* نوار اعتماد */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 border-t border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-400">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">{title}</h3>
              <p className="text-xs leading-6 text-neutral-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* فوتر */}
      <footer className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center bg-white/5">
                <span className="font-display font-black text-sm text-white">JC</span>
              </div>
              <div>
                <span className="block font-display text-sm font-black tracking-[0.2em] text-white">
                  JORDAN CLUB
                </span>
                <span className="block text-[11px] text-neutral-400">
                  فروشگاه تخصصی کتونی
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 text-neutral-400 max-w-xs">
              این وب‌سایت یک دمو طراحی‌شده با Next.js، Tailwind CSS و Framer Motion
              جهت نمایش در رزومه و نمونه‌کار است.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <a href="#hero" className="hover:text-white transition">
                  صفحه اصلی
                </a>
              </li>
              <li>
                <a href="#sale" className="hover:text-white transition">
                  فروش ویژه
                </a>
              </li>
              <li>
                <a href="#men" className="hover:text-white transition">
                  کتونی مردانه
                </a>
              </li>
              <li>
                <a href="#women" className="hover:text-white transition">
                  کتونی زنانه
                </a>
              </li>
              <li>
                <a href="#kids" className="hover:text-white transition">
                  کتونی بچگانه
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white mb-4">ارتباط با جردن کلاب</h4>
            <div className="space-y-2 text-xs text-neutral-400">
              <p>اینستاگرام: jordanclub.demo@</p>
              <p>تلگرام: jordanclub_demo@</p>
              <p>ساعات پاسخگویی: شنبه تا پنج‌شنبه، ۱۰ الی ۲۱</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 py-5 px-5 text-center text-[11px] text-neutral-500">
          © ۱۴۰۵ جردن کلاب — نسخه نمایشی (Portfolio Demo)
        </div>
      </footer>
    </>
  );
}
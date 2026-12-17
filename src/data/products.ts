export type ProductCategory = "men" | "women" | "kids";

export interface HeroColorVariant {
  id: string;
  label: string;
  accentHex: string;
  image: string;
  price: number;
  tag: string;
}

export interface HeroSlide {
  id: string;
  titleLeft: string;
  titleRight: string;
  subtitle: string;
  modelName: string;
  editionLabel: string;
  inspirationTitle: string;
  inspirationText: string;
  variants: HeroColorVariant[];
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  isExclusive?: boolean;
  isOnSale?: boolean;
  image: string;
  sizes: number[];
  colors: ProductColor[];
  material: string;
  usage: string;
  description: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  englishName: string;
  image: string;
  price: number;
  color: string;
  size: number;
  quantity: number;
}

export const CATEGORY_META: Record<
  ProductCategory,
  { title: string; englishTitle: string; subtitle: string }
> = {
  men: {
    title: "کلکسیون مردانه",
    englishTitle: "MEN'S LINEUP",
    subtitle: "۶ مدل منتخب بسکتبالی و استریت‌ور با سایزبندی ۴۰ تا ۴۵",
  },
  women: {
    title: "کلکسیون زنانه",
    englishTitle: "WOMEN'S LINEUP",
    subtitle: "۶ مدل سبک و مدرن برای استایل روزمره و اسپرت (سایز ۳۶ تا ۴۱)",
  },
  kids: {
    title: "کلکسیون بچگانه",
    englishTitle: "KIDS & JUNIOR",
    subtitle: "۶ مدل بادوام و راحت با پشتیبانی استاندارد از پا (سایز ۲۶ تا ۳۵)",
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "jumpman-2021-pf",
    titleLeft: "Jump",
    titleRight: "man",
    subtitle: "Basketball Shoes",
    modelName: "JORDAN JUMPMAN 2021 PF",
    editionLabel: "نسخه محدود",
    inspirationTitle: "الهام طراحی",
    inspirationText:
      "با الهام از نسل جدید کفش‌های مسابقه‌ای جردن، مدل Jumpman 2021 PF با پشتیبانی جانبی تقویت‌شده و بالشتک نرم، کنترل و شتاب را در هر پرش و تغییر مسیر افزایش می‌دهد.",
    variants: [
      {
        id: "crimson",
        label: "قرمز کریمسون",
        accentHex: "#E52421",
        image: "/jordan-club-demo/images/hero/jumpman-red.webp",
        price: 12800000,
        tag: "PF",
      },
      {
        id: "purple",
        label: "بنفش رویال",
        accentHex: "#8B3DFF",
        image: "/jordan-club-demo/images/hero/jumpman-purple.webp",
        price: 13200000,
        tag: "LIMITED",
      },
      {
        id: "emerald",
        label: "سبز زمردی",
        accentHex: "#10B981",
        image: "/jordan-club-demo/images/hero/jumpman-green.webp",
        price: 13500000,
        tag: "EDITION",
      },
      {
        id: "burgundy",
        label: "زرشکی تیره",
        accentHex: "#9F1239",
        image: "/jordan-club-demo/images/hero/jumpman-burgundy.webp",
        price: 13900000,
        tag: "EXCLUSIVE",
      },
    ],
  },
];

export const PRODUCTS: Product[] = [
  // ===== مردانه (۶ مدل) =====
  {
    id: "men-1",
    name: "ایر جردن ۱ های شیکاگو",
    englishName: "AIR JORDAN 1 RETRO HIGH OG",
    category: "men",
    price: 14900000,
    isExclusive: true,
    image: "/jordan-club-demo/images/men/men-1.webp",
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: "قرمز / سفید", hex: "#E11D48" },
      { name: "مشکی", hex: "#171717" },
    ],
    material: "چرم طبیعی فول‌گرین و لایه تنفسی",
    usage: "استریت‌ور و کلکسیون",
    description:
      "طراحی نمادین دهه ۸۰ میلادی با ترکیب رنگ ماندگار قرمز و سفید، یقه بلند محافظ مچ پا و زیره لاستیکی مقاوم در برابر سایش.",
  },
  {
    id: "men-2",
    name: "ایر جردن ۴ بِرِد",
    englishName: "AIR JORDAN 4 RETRO BRED",
    category: "men",
    price: 13400000,
    originalPrice: 15800000,
    isOnSale: true,
    image: "/jordan-club-demo/images/men/men-2.webp",
    sizes: [40, 41, 42, 43, 44],
    colors: [
      { name: "مشکی / قرمز", hex: "#DC2626" },
      { name: "ذغالی", hex: "#404040" },
    ],
    material: "چرم نوبوک مات و شبکه TPU",
    usage: "استایل روزمره و بسکتبال",
    description:
      "یکی از محبوب‌ترین سیلوئت‌های تاریخ جردن با پنل‌های مشبک تنفسی و سیستم ضربه‌گیر قابل مشاهده در پاشنه.",
  },
  {
    id: "men-3",
    name: "ایر جردن ۱۱ کانکورد",
    englishName: "AIR JORDAN 11 RETRO CONCORD",
    category: "men",
    price: 16200000,
    isExclusive: true,
    image: "/jordan-club-demo/images/men/men-3.webp",
    sizes: [41, 42, 43, 44, 45],
    colors: [
      { name: "مشکی ورنی / سفید", hex: "#18181B" },
      { name: "یخی", hex: "#93C5FD" },
    ],
    material: "چرم ورنی براق و رویه مش مقاوم",
    usage: "رسمی-اسپرت و کلکسیون",
    description:
      "درخشش چرم ورنی مشکی در کنار زیره شفاف یخی، این مدل را به گزینه‌ای شاخص برای استایل‌های دارک و مونوکروم تبدیل کرده است.",
  },
  {
    id: "men-4",
    name: "ایر جردن ۳ وایت سمنت",
    englishName: "AIR JORDAN 3 WHITE CEMENT",
    category: "men",
    price: 12900000,
    image: "/jordan-club-demo/images/men/men-4.webp",
    sizes: [40, 41, 42, 43, 44],
    colors: [
      { name: "سفید / طوسی", hex: "#E5E5E5" },
      { name: "قرمز تاکیدی", hex: "#EF4444" },
    ],
    material: "چرم طبیعی طرح‌دار و پنل فیل‌پرینت",
    usage: "روزمره و شهری",
    description:
      "اولین مدل مجهز به پنل خاکستری کلاسیک که تعادل بی‌نقصی میان راحتی روزانه و هویت اصیل بسکتبالی ایجاد می‌کند.",
  },
  {
    id: "men-5",
    name: "ایر جردن ۶ اینفرارد",
    englishName: "AIR JORDAN 6 INFRARED",
    category: "men",
    price: 11800000,
    originalPrice: 14200000,
    isOnSale: true,
    image: "/jordan-club-demo/images/men/men-5.webp",
    sizes: [40, 42, 43, 44, 45],
    colors: [
      { name: "مشکی / نئون قرمز", hex: "#F43F5E" },
      { name: "خاکستری دودی", hex: "#52525B" },
    ],
    material: "جیر مصنوعی درجه‌یک و زبانک لاستیکی",
    usage: "اسپرت و استریت‌ور",
    description:
      "خطوط زاویه‌دار و تیز بدنه در کنار قفل بند اختصاصی، ظاهری جسورانه و مسابقه‌ای برای استایل‌های شبانه می‌سازد.",
  },
  {
    id: "men-6",
    name: "جردن لوکا ۳ میدنایت",
    englishName: "JORDAN LUKA 3 MIDNIGHT",
    category: "men",
    price: 10900000,
    image: "/jordan-club-demo/images/men/men-6.webp",
    sizes: [40, 41, 42, 43, 44],
    colors: [
      { name: "سرمه‌ای شب", hex: "#3B82F6" },
      { name: "مشکی مات", hex: "#171717" },
    ],
    material: "مش مهندسی‌شده فوق سبک و فوم Cushlon",
    usage: "بسکتبال حرفه‌ای و سالن",
    description:
      "طراحی‌شده برای استپ‌بک‌های سریع و کنترل جانبی مطمئن با وزن کم و برگشت انرژی سریع در هر گام.",
  },

  // ===== زنانه (۶ مدل) =====
  {
    id: "women-1",
    name: "ایر جردن ۱ لو پاندا",
    englishName: "AIR JORDAN 1 LOW PANDA",
    category: "women",
    price: 8900000,
    originalPrice: 10500000,
    isOnSale: true,
    image: "/jordan-club-demo/images/women/women-1.webp",
    sizes: [36, 37, 38, 39, 40, 41],
    colors: [
      { name: "سفید / مشکی", hex: "#FFFFFF" },
      { name: "مشکی", hex: "#171717" },
    ],
    material: "چرم صاف و آستر نرم داخلی",
    usage: "روزمره و ست با هر استایلی",
    description:
      "پرطرفدارترین ساق‌کوتاه جردن با تضاد کلاسیک سیاه و سفید که با شلوار واید، بگ یا دامن به‌راحتی هماهنگ می‌شود.",
  },
  {
    id: "women-2",
    name: "ایر جردن ۱ الویت آبی",
    englishName: "AIR JORDAN 1 ELEVATE HIGH",
    category: "women",
    price: 12400000,
    isExclusive: true,
    image: "/jordan-club-demo/images/women/women-2.webp",
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: "آبی کاربنی / سفید", hex: "#38BDF8" },
      { name: "کرم", hex: "#F5F5F4" },
    ],
    material: "چرم نرم و لژ پلتفرم سبک",
    usage: "استریت‌ور مدرن و روزمره",
    description:
      "نسخه پلتفرم ساق‌بلند با زیره ضخیم ولی سبک، که هم قد را متناسب‌تر نشان می‌دهد و هم راحتی طولانی‌مدت فراهم می‌کند.",
  },
  {
    id: "women-3",
    name: "ایر جردن ۴ سی‌فوم",
    englishName: "AIR JORDAN 4 RETRO SEAFOAM",
    category: "women",
    price: 13200000,
    image: "/jordan-club-demo/images/women/women-3.webp",
    sizes: [37, 38, 39, 40, 41],
    colors: [
      { name: "سبز پاستلی / سفید", hex: "#6EE7B7" },
      { name: "مشکی", hex: "#262626" },
    ],
    material: "چرم طبیعی سفید و جزییات سبز مریم‌گلی",
    usage: "استایل کژوال و خاص",
    description:
      "ترکیب لطیف سفید صدفی با سبز پاستلی، جلوه‌ای تمیز و متفاوت به استایل‌های روزانه و اسپرت می‌بخشد.",
  },
  {
    id: "women-4",
    name: "ایر جردن ۱ مید رز",
    englishName: "AIR JORDAN 1 MID BARELY ROSE",
    category: "women",
    price: 9600000,
    originalPrice: 11200000,
    isOnSale: true,
    image: "/jordan-club-demo/images/women/women-4.webp",
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: "صورتی دودی", hex: "#F472B6" },
      { name: "مشکی", hex: "#171717" },
    ],
    material: "چرم ترکیبی مقاوم و پنل تنفسی پنجه",
    usage: "روزمره و پیاده‌روی شهری",
    description:
      "ساق متوسط برای محافظت مناسب از مچ در رنگ‌بندی ظریف و مدرن، مناسب برای استفاده روزانه در تمام فصول.",
  },
  {
    id: "women-5",
    name: "ایر جردن ۱۱ لو وایولت",
    englishName: "AIR JORDAN 11 LOW PURE VIOLET",
    category: "women",
    price: 12100000,
    image: "/jordan-club-demo/images/women/women-5.webp",
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: "یاسی ورنی / سفید", hex: "#C084FC" },
      { name: "سفید یخی", hex: "#F8FAFC" },
    ],
    material: "ورنی شفاف یاسی و مش بافت‌دار",
    usage: "اسپرت-لوکس و مجالس دوستانه",
    description:
      "بازآفرینی ظریف جردن ۱۱ در قالب ساق‌کوتاه با درخشش رنگ یاسی ملایم روی زیره شفاف.",
  },
  {
    id: "women-6",
    name: "جردن استادیوم ۹۰",
    englishName: "JORDAN STADIUM 90 SAIL",
    category: "women",
    price: 9200000,
    image: "/jordan-club-demo/images/women/women-6.webp",
    sizes: [36, 37, 38, 39, 40, 41],
    colors: [
      { name: "کرم / مشکی", hex: "#E7E5E4" },
      { name: "قرمز خفیف", hex: "#DC2626" },
    ],
    material: "رویه ریپ‌استاپ و فناوری فوم Formula 23",
    usage: "راحتی تمام‌روز و سفر",
    description:
      "ترکیبی از ظاهر کلاسیک مدل‌های قدیمی با نرم‌ترین فوم راحتی جردن؛ ایده‌آل برای ساعات طولانی بیرون از منزل.",
  },

  // ===== بچگانه (۶ مدل) =====
  {
    id: "kids-1",
    name: "ایر جردن ۱ مید جونیور",
    englishName: "AIR JORDAN 1 MID LITTLE BRED",
    category: "kids",
    price: 5400000,
    originalPrice: 6400000,
    isOnSale: true,
    image: "/jordan-club-demo/images/kids/kids-1.webp",
    sizes: [28, 30, 31, 32, 33, 34, 35],
    colors: [
      { name: "قرمز / مشکی", hex: "#EF4444" },
      { name: "سفید", hex: "#F5F5F5" },
    ],
    material: "چرم انعطاف‌پذیر و زیره ضدلغزش",
    usage: "روزمره و بازی",
    description:
      "همان استایل نمادین بزرگسالان با انعطاف بیشتر در پنجه و بندهای کشی کمکی برای پوشیدن سریع و آسان.",
  },
  {
    id: "kids-2",
    name: "ایر جردن ۴ تاندر GS",
    englishName: "AIR JORDAN 4 RETRO THUNDER GS",
    category: "kids",
    price: 7200000,
    isExclusive: true,
    image: "/jordan-club-demo/images/kids/kids-2.webp",
    sizes: [30, 31, 32, 33, 34, 35],
    colors: [
      { name: "مشکی / زرد تیره", hex: "#FACC15" },
      { name: "مشکی", hex: "#171717" },
    ],
    material: "نوبوک مقاوم در برابر سایش و کفی نرم",
    usage: "استریت‌ور و مدرسه",
    description:
      "ترکیب رنگ پرانرژی زرد و مشکی روی بدنه مقاوم جردن ۴، مناسب کودکانی که به استایل متفاوت علاقه دارند.",
  },
  {
    id: "kids-3",
    name: "ایر جردن ۱ لو آبی چسبی",
    englishName: "AIR JORDAN 1 LOW ALT SKY BLUE",
    category: "kids",
    price: 4900000,
    image: "/jordan-club-demo/images/kids/kids-3.webp",
    sizes: [26, 27, 28, 29, 30, 31],
    colors: [
      { name: "آبی آسمانی / سفید", hex: "#60A5FA" },
      { name: "سرمه‌ای", hex: "#1E3A8A" },
    ],
    material: "چرم نرم با بند چسبی تقویت‌شده",
    usage: "استفاده روزانه کودک",
    description:
      "طراحی‌شده برای استقلال بیشتر بچه‌ها؛ بسته شدن سریع با چسب پهن و دیواره داخلی نرم بدون ایجاد فشار.",
  },
  {
    id: "kids-4",
    name: "جردن مکس آئورا ۵",
    englishName: "JORDAN MAX AURA 5 JUNIOR",
    category: "kids",
    price: 5800000,
    originalPrice: 6900000,
    isOnSale: true,
    image: "/jordan-club-demo/images/kids/kids-4.webp",
    sizes: [31, 32, 33, 34, 35],
    colors: [
      { name: "مشکی / نقره‌ای", hex: "#A3A3A3" },
      { name: "قرمز", hex: "#DC2626" },
    ],
    material: "چرم مصنوعی بادوام و بالشتک هوا",
    usage: "ورزش، زنگ تفریح و باشگاه",
    description:
      "پشتیبانی عالی از قوس و پاشنه پا هنگام دویدن و پریدن، به همراه چسبندگی بالا روی زمین آسفالت و سالن.",
  },
  {
    id: "kids-5",
    name: "ایر جردن ۱۱ کامفورت",
    englishName: "AIR JORDAN 11 CMFT LOW JR",
    category: "kids",
    price: 6200000,
    image: "/jordan-club-demo/images/kids/kids-5.webp",
    sizes: [29, 30, 31, 32, 33, 34],
    colors: [
      { name: "سفید / مشکی", hex: "#FFFFFF" },
      { name: "قرمز", hex: "#E11D48" },
    ],
    material: "رویه تنفسی سبک و زیره فوم نرم",
    usage: "روزمره و مهمانی",
    description:
      "وزن فوق‌العاده کم با کفی ضربه‌گیر مناسب برای تحرک زیاد در طول روز و حفظ ظاهر لوکس جردن ۱۱.",
  },
  {
    id: "kids-6",
    name: "جردن استی لویال ۳ مینی",
    englishName: "JORDAN STAY LOYAL 3 MINI",
    category: "kids",
    price: 4800000,
    image: "/jordan-club-demo/images/kids/kids-6.webp",
    sizes: [26, 27, 28, 29, 30, 31, 32],
    colors: [
      { name: "مشکی / طوسی", hex: "#71717A" },
      { name: "سفید", hex: "#E5E5E5" },
    ],
    material: "رویه مستحکم ضدآب خفیف و بند کشی",
    usage: "بازی در فضای باز",
    description:
      "تمیزکاری آسان، حلقه پشتی برای پوشیدن راحت و ساختار مقاوم در برابر فعالیت‌های پرتحرک روزانه.",
  },
];

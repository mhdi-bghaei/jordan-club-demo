import type { Metadata } from "next";
import { Vazirmatn, Montserrat } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-vazirmatn",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "جردن کلاب | فروشگاه تخصصی کتونی و بسکتبال",
  description:
    "کلکسیون منتخب کتونی‌های مردانه، زنانه و بچگانه با تم دارک استریت‌ور و ضمانت اصالت در جردن کلاب.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${montserrat.variable}`}
    >
      <body className="font-sans antialiased bg-[#090909] text-neutral-100">
        {children}
      </body>
    </html>
  );
}
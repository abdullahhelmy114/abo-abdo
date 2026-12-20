import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { KitchenProvider } from "@/context/KitchenContext";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "مطبخ أبو عبدو | أكلات مصرية بالطعم الأصيل - سكاريا",
  description:
    "أكل بيتي مصري طازج في سكاريا (تركيا) — مكرونة بشاميل بالفراخ، محشي ملفوف وورق عنب وباذنجان وفلفل رومي، بسبوسة بيتي، وحجز العزومات والولائم. Sakarya Ev Yapımı Otantik Mısır Yemekleri.",
  keywords: [
    "مطبخ أبو عبدو",
    "أكل بيتي مصري سكاريا",
    "أكلات مصرية تركيا",
    "محشي مصري سكاريا",
    "مكرونة بشاميل سكاريا",
    "بسبوسة مصرية سكاريا",
    "Ebu Abdo Mutfağı",
    "Sakarya Mısır yemekleri",
    "Serdivan ev yemekleri",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream text-ink selection:bg-gold/30 selection:text-olive-deep">
        <KitchenProvider>{children}</KitchenProvider>
      </body>
    </html>
  );
}

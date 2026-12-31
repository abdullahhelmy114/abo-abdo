import type { Metadata } from "next";
import { KitchenProvider } from "@/context/KitchenContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "مطبخ أبو عبدو | أكلات مصرية بالطعم الأصيل - سكاريا",
  description:
    "أكل بيتي مصري طازج في سكاريا (تركيا) — ساندويتشات وفطار مصري، بشاميل وحواوشي، محشي ملفوف وورق عنب وفلفل رومي، كشري مصري، بسبوسة ومعمول تمر وفايش صعيدي، وحجز العزومات. Sakarya Ev Yapımı Otantik Mısır Yemekleri.",
  keywords: [
    "مطبخ أبو عبدو",
    "أكل بيتي مصري سكاريا",
    "أكلات مصرية تركيا",
    "محشي مصري سكاريا",
    "كشري مصري سكاريا",
    "مكرونة بشاميل سكاريا",
    "بسبوسة ومعمول سكاريا",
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
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream text-ink selection:bg-gold/30 selection:text-olive-deep">
        <KitchenProvider>{children}</KitchenProvider>
      </body>
    </html>
  );
}

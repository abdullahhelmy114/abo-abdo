"use client";

import React from "react";
import Image from "next/image";
import {
  CalendarClock,
  ChefHat,
  MapPin,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { EMBEDDED_IMAGES } from "@/data/embeddedImages";
import { KITCHEN_WHATSAPP_GROUP_LINK } from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";

export function HeroSection() {
  const { t } = useKitchen();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-border-warm"
    >
      {/* Subtle warm radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 w-96 h-96 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-0 w-80 h-80 rounded-full bg-olive/8 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-terracotta tracking-wide">
              <MapPin className="w-4 h-4 text-terracotta shrink-0" />
              <span>{t.hero.locationTag}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-olive leading-[1.2] tracking-tight">
              <span className="block">{t.hero.titleMain}</span>
              <span className="block text-terracotta mt-1.5">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#menu"
                  id="hero-order-menu-btn"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-olive hover:bg-olive-deep text-cream font-extrabold text-base shadow-md hover:shadow-lg transition-all"
                >
                  <UtensilsCrossed className="w-5 h-5 text-gold" />
                  <span>{t.hero.ctaMenu}</span>
                </a>

                <a
                  href="#catering"
                  id="hero-catering-btn"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-surface hover:bg-parchment text-olive border-2 border-gold/60 font-extrabold text-base shadow-xs transition-all"
                >
                  <ChefHat className="w-5 h-5 text-terracotta" />
                  <span>{t.hero.ctaCatering}</span>
                </a>
              </div>

              <div>
                <a
                  href={KITCHEN_WHATSAPP_GROUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-group-btn"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E8E45]/10 hover:bg-[#1E8E45] text-[#177337] hover:text-white border border-[#1E8E45]/30 font-extrabold text-xs sm:text-sm transition-all"
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{t.hero.ctaWhatsappGroup}</span>
                </a>
              </div>
            </div>

            {/* Trust & Rule Highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-parchment/80 border border-border-warm">
                <CalendarClock className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-ink leading-snug">
                  {t.hero.rule24Badge}
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-parchment/80 border border-border-warm">
                <MapPin className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-ink leading-snug">
                  {t.hero.deliveryBadge}
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-parchment/80 border border-border-warm">
                <ChefHat className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-ink leading-snug">
                  {t.hero.cateringBadge}
                </span>
              </div>
            </div>
          </div>

          {/* Feast Photo + Circular Seal Stamp */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-16/10 sm:aspect-16/11 rounded-3xl overflow-hidden shadow-xl border-4 border-surface ring-1 ring-border-warm">
                <Image
                  src={EMBEDDED_IMAGES.egyptian_catering_feast}
                  alt={t.brandName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3">
                  <div className="bg-surface/95 backdrop-blur-xs px-4 py-2.5 rounded-2xl border border-border-warm shadow-md">
                    <p className="text-xs font-extrabold text-olive">
                      {t.brandName}
                    </p>
                    <p className="text-[11px] font-semibold text-terracotta">
                      Orman Park • Serdivan Kampüs • Çarşı
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Circular Seal Stamp */}
              <div className="hidden sm:block absolute -top-6 -end-4 w-28 h-28 rounded-full overflow-hidden shadow-xl ring-4 ring-cream bg-cream">
                <Image
                  src={EMBEDDED_IMAGES.logo}
                  alt={t.brandName}
                  fill
                  sizes="112px"
                  unoptimized
                  className="object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

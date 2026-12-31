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
      className="relative overflow-hidden pt-5 pb-10 sm:pt-12 sm:pb-20 border-b border-border-warm"
    >
      {/* Subtle warm radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gold/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-0 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-olive/8 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-terracotta-soft/80 border border-terracotta/20 text-[11px] sm:text-xs font-extrabold text-terracotta">
              <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
              <span>{t.hero.locationTag}</span>
            </div>

            <h1 className="text-[1.8rem] sm:text-5xl lg:text-[3.25rem] font-extrabold text-olive leading-[1.24] tracking-tight">
              <span className="block">{t.hero.titleMain}</span>
              <span className="block text-terracotta mt-1">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary Mobile-First CTAs */}
            <div className="space-y-2.5 pt-1">
              <div className="grid grid-cols-1 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                <a
                  href="#menu"
                  id="hero-order-menu-btn"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl bg-olive hover:bg-olive-deep text-cream font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg active:scale-[0.99] transition-all"
                >
                  <UtensilsCrossed className="w-5 h-5 text-gold shrink-0" />
                  <span>{t.hero.ctaMenu}</span>
                </a>

                <a
                  href="#catering"
                  id="hero-catering-btn"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-2xl bg-surface hover:bg-parchment text-olive border-2 border-gold/65 font-extrabold text-sm sm:text-base shadow-xs active:scale-[0.99] transition-all"
                >
                  <ChefHat className="w-5 h-5 text-terracotta shrink-0" />
                  <span>{t.hero.ctaCatering}</span>
                </a>
              </div>

              <div>
                <a
                  href={KITCHEN_WHATSAPP_GROUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-group-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E8E45]/10 hover:bg-[#1E8E45] text-[#177337] hover:text-white border border-[#1E8E45]/30 font-extrabold text-xs sm:text-sm transition-all"
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{t.hero.ctaWhatsappGroup}</span>
                </a>
              </div>
            </div>

            {/* Trust & Rule Highlights */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              <div className="flex items-center sm:items-start gap-2.5 p-3 sm:p-3.5 rounded-xl bg-parchment/85 border border-border-warm">
                <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5 text-terracotta shrink-0 sm:mt-0.5" />
                <span className="text-xs font-bold text-ink leading-snug">
                  {t.hero.rule24Badge}
                </span>
              </div>
              <div className="flex items-center sm:items-start gap-2.5 p-3 sm:p-3.5 rounded-xl bg-parchment/85 border border-border-warm">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-olive shrink-0 sm:mt-0.5" />
                <span className="text-xs font-bold text-ink leading-snug">
                  {t.hero.deliveryBadge}
                </span>
              </div>
              <div className="flex items-center sm:items-start gap-2.5 p-3 sm:p-3.5 rounded-xl bg-parchment/85 border border-border-warm">
                <ChefHat className="w-4 h-4 sm:w-5 sm:h-5 text-gold-deep shrink-0 sm:mt-0.5" />
                <span className="text-xs font-bold text-ink leading-snug">
                  {t.hero.cateringBadge}
                </span>
              </div>
            </div>
          </div>

          {/* Feast Photo + Circular Seal Stamp (visible on both Mobile & Desktop) */}
          <div className="lg:col-span-6 pt-2 sm:pt-0">
            <div className="relative">
              <div className="relative aspect-16/10 sm:aspect-16/11 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-3 sm:border-4 border-surface ring-1 ring-border-warm">
                <Image
                  src={EMBEDDED_IMAGES.egyptian_catering_feast}
                  alt={t.brandName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 flex items-end justify-between gap-3">
                  <div className="bg-surface/95 backdrop-blur-xs px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl border border-border-warm shadow-md">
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
              <div className="absolute -top-4 end-2.5 sm:-top-6 sm:-end-4 w-16 h-16 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-xl ring-3 sm:ring-4 ring-cream bg-cream">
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

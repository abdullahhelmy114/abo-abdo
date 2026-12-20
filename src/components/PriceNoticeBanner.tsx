"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useKitchen } from "@/context/KitchenContext";

export function PriceNoticeBanner() {
  const { t } = useKitchen();

  return (
    <div
      id="price-validity-banner"
      className="bg-olive-deep text-cream border-b border-gold/30 px-4 py-2.5 text-center text-xs sm:text-sm font-medium"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
        <p className="leading-snug">{t.priceValidityNotice}</p>
        <Sparkles className="w-4 h-4 text-gold shrink-0 hidden sm:inline" aria-hidden="true" />
      </div>
    </div>
  );
}

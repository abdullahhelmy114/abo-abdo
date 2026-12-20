"use client";

import React from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { KITCHEN_WHATSAPP_LINK } from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";

export function FloatingActions() {
  const { t, totalItemsCount, cartSubtotal, openCart } = useKitchen();

  return (
    <>
      {/* Floating Quick WhatsApp Button */}
      <a
        href={KITCHEN_WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        title={t.floating.whatsappTooltip}
        aria-label={t.floating.whatsappTooltip}
        className={`fixed end-4 sm:end-6 z-30 inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-[#1E8E45] hover:bg-[#177337] text-white font-extrabold text-xs sm:text-sm shadow-xl hover:scale-105 transition-all ${
          totalItemsCount > 0 ? "bottom-22 sm:bottom-6" : "bottom-5 sm:bottom-6"
        }`}
      >
        <MessageCircle className="w-5 h-5 fill-white/15" />
        <span className="hidden sm:inline">{t.floating.whatsappTooltip}</span>
      </a>

      {/* Mobile-First Sticky Bottom Cart Bar */}
      {totalItemsCount > 0 && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-cream/95 backdrop-blur-md border-t border-border-warm shadow-[0_-4px_20px_rgba(34,30,25,0.08)]">
          <button
            type="button"
            id="mobile-sticky-cart-btn"
            onClick={openCart}
            className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-olive text-cream font-extrabold text-sm shadow-md cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-terracotta text-cream text-xs font-extrabold">
                {totalItemsCount}
              </span>
              <span>{t.floating.viewCartBar}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gold">
              <ShoppingBag className="w-4 h-4" />
              <span>
                {cartSubtotal} {t.menu.currency}
              </span>
            </div>
          </button>
        </div>
      )}
    </>
  );
}

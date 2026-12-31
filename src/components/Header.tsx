"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Globe,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";
import { EMBEDDED_IMAGES } from "@/data/embeddedImages";
import {
  KITCHEN_TEL_LINK,
  KITCHEN_WHATSAPP_GROUP_LINK,
  KITCHEN_WHATSAPP_LINK,
} from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";

export function Header() {
  const { lang, t, toggleLanguage, totalItemsCount, cartSubtotal, openCart } =
    useKitchen();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navItems = [
    { href: "#menu", label: t.nav.menu },
    { href: "#schedule", label: t.nav.schedule },
    { href: "#catering", label: t.nav.catering },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-border-warm shadow-[0_2px_16px_rgba(34,30,25,0.05)]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3">
          {/* Brand Seal Logo + Name */}
          <a
            href="#top"
            id="header-brand-link"
            className="flex items-center gap-2 sm:gap-3 group min-w-0"
          >
            <div className="relative w-11 h-11 sm:w-15 sm:h-15 rounded-full overflow-hidden shrink-0 shadow-md ring-2 ring-gold/50 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={EMBEDDED_IMAGES.logo}
                alt={t.brandName}
                fill
                sizes="60px"
                unoptimized
                className="object-cover rounded-full"
              />
            </div>
            <div className="min-w-0">
              <span className="block text-[13px] sm:text-xl font-extrabold text-olive tracking-tight leading-tight truncate">
                {t.brandName}
              </span>
              <span className="hidden sm:block text-xs font-medium text-terracotta truncate">
                {t.brandTagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-ink/85 hover:text-olive transition-colors py-1 relative after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-terracotta after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Language Switcher + Cart + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Prominent Bilingual Switcher (AR <-> TR) */}
            <button
              type="button"
              id="lang-toggle-btn"
              onClick={toggleLanguage}
              title={t.nav.switchLangHint}
              aria-label={t.nav.switchLangHint}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full border border-olive/25 bg-parchment hover:bg-olive hover:text-cream text-olive font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta group-hover:text-cream shrink-0" />
              <span>{t.nav.switchLangLabel}</span>
              <span className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded-full bg-olive/10 text-current font-extrabold uppercase">
                {lang === "ar" ? "TR" : "AR"}
              </span>
            </button>

            {/* Cart Trigger Button */}
            <button
              type="button"
              id="header-cart-btn"
              onClick={openCart}
              aria-label={t.nav.cart}
              className="relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-olive hover:bg-olive-deep text-cream font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 text-gold shrink-0" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              {cartSubtotal > 0 && (
                <span className="hidden md:inline text-gold font-extrabold">
                  • {cartSubtotal} {t.menu.currency}
                </span>
              )}
              <span
                id="header-cart-badge"
                className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-terracotta text-cream text-[11px] font-extrabold"
              >
                {totalItemsCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileNavOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border-warm bg-surface text-olive hover:bg-parchment transition-colors cursor-pointer"
            >
              {mobileNavOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Navigation + Quick Contact Actions */}
      {mobileNavOpen && (
        <div className="lg:hidden border-t border-border-warm bg-surface px-4 pt-3 pb-5 shadow-xl space-y-3">
          <nav className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="px-3.5 py-3 rounded-xl bg-parchment/60 border border-border-warm text-sm font-extrabold text-olive hover:bg-parchment text-center transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-border-warm/70">
            <a
              href={KITCHEN_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileNavOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#1E8E45] text-white text-xs font-extrabold"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{t.contact.whatsappBtn}</span>
            </a>
            <a
              href={KITCHEN_TEL_LINK}
              onClick={() => setMobileNavOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-olive text-cream text-xs font-extrabold"
            >
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>{t.contact.callBtn}</span>
            </a>
          </div>

          <a
            href={KITCHEN_WHATSAPP_GROUP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileNavOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gold-soft border border-gold/50 text-olive-deep text-xs font-extrabold"
          >
            <Users className="w-4 h-4 text-terracotta shrink-0" />
            <span>{t.contact.whatsappGroupBtn}</span>
          </a>
        </div>
      )}
    </header>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import { MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { EMBEDDED_IMAGES } from "@/data/embeddedImages";
import {
  KITCHEN_TEL_LINK,
  KITCHEN_WHATSAPP_DISPLAY,
  KITCHEN_WHATSAPP_GROUP_LINK,
  KITCHEN_WHATSAPP_LINK,
} from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";

export function Footer() {
  const { t, totalItemsCount } = useKitchen();

  return (
    <footer
      className={`bg-olive-deep text-cream border-t-4 border-gold ${
        totalItemsCount > 0 ? "pb-24 sm:pb-10" : "pb-10"
      } pt-12`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-cream/15">
          {/* Brand Column with Circular Seal Logo */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 shadow-lg ring-2 ring-gold/50">
                <Image
                  src={EMBEDDED_IMAGES.logo}
                  alt={t.brandName}
                  fill
                  sizes="64px"
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-cream">
                  {t.brandName}
                </h3>
                <p className="text-xs font-bold text-gold">{t.brandTagline}</p>
              </div>
            </div>
            <p className="text-sm text-cream/80 leading-relaxed max-w-md">
              {t.footer.about}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-gold">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-cream/85">
              <li>
                <a href="#menu" className="hover:text-gold transition-colors">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a
                  href="#catering"
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.catering}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-gold">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-cream/90">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>{t.footer.sakaryaLocation}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={KITCHEN_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-whatsapp-link"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1E8E45] hover:bg-[#177337] text-white text-xs font-extrabold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span dir="ltr">{KITCHEN_WHATSAPP_DISPLAY}</span>
                </a>
                <a
                  href={KITCHEN_TEL_LINK}
                  id="footer-phone-link"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cream/10 hover:bg-cream/20 text-cream text-xs font-extrabold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  <span dir="ltr">{KITCHEN_WHATSAPP_DISPLAY}</span>
                </a>
                <a
                  href={KITCHEN_WHATSAPP_GROUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-whatsapp-group-link"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gold/20 hover:bg-gold/30 border border-gold/40 text-gold text-xs font-extrabold transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span>{t.footer.whatsappGroupBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/70">
          <p>{t.footer.rights}</p>
          <p>{t.priceValidityNotice}</p>
        </div>
      </div>
    </footer>
  );
}

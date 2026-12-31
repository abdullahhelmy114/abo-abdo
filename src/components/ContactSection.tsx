"use client";

import React from "react";
import { Clock, MapPin, MessageCircle, PhoneCall, Users } from "lucide-react";
import {
  DELIVERY_ZONES,
  KITCHEN_TEL_LINK,
  KITCHEN_WHATSAPP_DISPLAY,
  KITCHEN_WHATSAPP_GROUP_LINK,
  KITCHEN_WHATSAPP_LINK,
} from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";

export function ContactSection() {
  const { lang, t } = useKitchen();

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-parchment/50 border-t border-border-warm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-terracotta">
            {t.contact.sectionLabel}
          </span>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-olive">
            {t.contact.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-ink-muted">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Direct WhatsApp, Group & Phone Card */}
          <div className="p-6 rounded-3xl bg-surface border border-border-warm shadow-xs flex flex-col justify-between space-y-5">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-olive-soft text-olive flex items-center justify-center mb-4">
                <PhoneCall className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-olive">
                {t.contact.phoneCardTitle}
              </h3>
              <p
                dir="ltr"
                className="mt-2 text-2xl font-extrabold text-terracotta tracking-wide text-start"
              >
                {KITCHEN_WHATSAPP_DISPLAY}
              </p>
              <p className="mt-2.5 text-xs text-ink-muted leading-relaxed">
                {t.contact.whatsappGroupDesc}
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={KITCHEN_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#1E8E45] hover:bg-[#177337] text-white font-extrabold text-sm transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
              <a
                href={KITCHEN_WHATSAPP_GROUP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-group-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-olive hover:bg-olive-deep text-cream font-extrabold text-sm transition-colors shadow-xs"
              >
                <Users className="w-4 h-4 text-gold" />
                <span>{t.contact.whatsappGroupBtn}</span>
              </a>
              <a
                href={KITCHEN_TEL_LINK}
                id="contact-call-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-parchment hover:bg-border-warm text-olive font-extrabold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-terracotta" />
                <span>{t.contact.callBtn}</span>
              </a>
            </div>
          </div>

          {/* Sakarya Delivery Zones Card */}
          <div className="p-6 rounded-3xl bg-surface border border-border-warm shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-terracotta-soft text-terracotta flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-olive">
              {t.contact.zonesCardTitle}
            </h3>
            <ul className="space-y-3">
              {DELIVERY_ZONES.map((z) => (
                <li
                  key={z.id}
                  className="p-3 rounded-2xl bg-cream border border-border-warm flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-ink">
                      {z.name[lang]}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {z.subtitle[lang]}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full bg-olive-soft text-olive">
                    {z.fee === 0
                      ? t.cart.freeLabel
                      : `${z.fee} ${t.menu.currency}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking Rules Card */}
          <div className="p-6 rounded-3xl bg-surface border border-border-warm shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gold-soft text-gold-deep flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-olive">
              {t.contact.rulesCardTitle}
            </h3>
            <ul className="space-y-3">
              {t.contact.rulesList.map((rule, idx) => (
                <li
                  key={idx}
                  className="text-xs sm:text-sm text-ink-muted leading-relaxed flex items-start gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

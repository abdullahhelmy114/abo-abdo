"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  MessageCircle,
  PartyPopper,
  Users,
} from "lucide-react";
import { EMBEDDED_IMAGES } from "@/data/embeddedImages";
import { CATERING_DISH_SUGGESTIONS, DELIVERY_ZONES } from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";
import {
  buildCateringWhatsAppMessage,
  formatShortChipDate,
  getMinCateringDate,
  getUpcomingDates,
  isDateOnOrAfter,
  isTimePreferenceValid,
} from "@/lib/booking";
import { useIsClient } from "@/lib/useIsClient";
import { DeliveryZoneId, PickupTimePreference } from "@/types/kitchen";
import { TimePreferenceSelector } from "./TimePreferenceSelector";
import { WhatsAppConfirmModal } from "./WhatsAppConfirmModal";

const GUEST_PRESETS = [6, 10, 15, 20, 30, 50];

export function CateringSection() {
  const { lang, t } = useKitchen();

  const isClient = useIsClient();
  // Mandatory 48-hour rule: earliest date is today + 2 days
  const minCateringDate = useMemo(
    () => (isClient ? getMinCateringDate() : ""),
    [isClient]
  );
  const quickCateringDates = useMemo(
    () => (isClient ? getUpcomingDates(2, 6) : []),
    [isClient]
  );

  const [guestsCount, setGuestsCount] = useState<number>(10);
  const [proposedBudget, setProposedBudget] = useState<string>("");
  const [selectedDishes, setSelectedDishes] = useState<string[]>([
    "catering-bechamel",
    "catering-cabbage",
  ]);
  const [customDishes, setCustomDishes] = useState<string>("");
  const [selectedEventDate, setSelectedEventDate] = useState<string>("");
  const eventDate =
    selectedEventDate &&
    (!minCateringDate || isDateOnOrAfter(selectedEventDate, minCateringDate))
      ? selectedEventDate
      : minCateringDate;
  const [timePreference, setTimePreference] = useState<PickupTimePreference>({
    mode: "exact",
    exactTime: "15:00",
    fromTime: "14:00",
    toTime: "16:00",
  });
  const [deliveryZoneId, setDeliveryZoneId] =
    useState<DeliveryZoneId>("orman_park");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerWhatsapp, setCustomerWhatsapp] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [sentPayload, setSentPayload] = useState<{
    message: string;
    url: string;
  } | null>(null);

  const toggleDishSelection = (dishId: string) => {
    setSelectedDishes((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!guestsCount || guestsCount < 2) {
      setErrorMsg(t.catering.validation.guestsRequired);
      return;
    }
    if (!proposedBudget.trim()) {
      setErrorMsg(t.catering.validation.budgetRequired);
      return;
    }
    if (selectedDishes.length === 0 && !customDishes.trim()) {
      setErrorMsg(t.catering.validation.dishesRequired);
      return;
    }
    if (!eventDate || !isDateOnOrAfter(eventDate, minCateringDate)) {
      setErrorMsg(t.catering.validation.dateMin48h);
      return;
    }
    if (!isTimePreferenceValid(timePreference)) {
      setErrorMsg(t.catering.validation.timeRangeInvalid);
      return;
    }
    if (!customerName.trim()) {
      setErrorMsg(t.catering.validation.nameRequired);
      return;
    }
    const digitsOnly = customerWhatsapp.replace(/\D/g, "");
    if (digitsOnly.length < 8) {
      setErrorMsg(t.catering.validation.whatsappRequired);
      return;
    }

    const payload = buildCateringWhatsAppMessage(
      {
        customerName,
        customerWhatsapp,
        guestsCount,
        proposedBudget,
        selectedDishes,
        customDishes,
        eventDate,
        timePreference,
        deliveryZoneId,
        notes,
      },
      lang
    );

    setSentPayload(payload);
    window.open(payload.url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="catering"
      className="py-16 sm:py-22 bg-olive-deep text-cream relative overflow-hidden"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-1/4 w-96 h-96 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-extrabold">
              <PartyPopper className="w-4 h-4" />
              <span>{t.catering.sectionLabel}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-cream leading-tight">
              {t.catering.title}
            </h2>

            <p className="text-sm sm:text-base text-cream/85 leading-relaxed">
              {t.catering.subtitle}
            </p>

            {/* 48-Hour Rule Callout */}
            <div className="p-4 rounded-2xl bg-terracotta text-cream border border-cream/15 flex items-start gap-3 shadow-md">
              <CalendarClock className="w-6 h-6 text-gold shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-extrabold leading-relaxed">
                {t.catering.rule48Badge}
              </p>
            </div>

            {/* Feature Checklist */}
            <ul className="space-y-3 pt-1">
              {t.catering.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-cream/90">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Feast Image Card */}
            <div className="relative aspect-16/10 rounded-3xl overflow-hidden border-2 border-gold/35 shadow-xl">
              <Image
                src={EMBEDDED_IMAGES.egyptian_catering_feast}
                alt={t.catering.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                unoptimized
                className="object-cover"
              />
            </div>
          </div>

          {/* Dedicated Catering Booking Form */}
          <div className="lg:col-span-7">
            <form
              id="catering-booking-form"
              onSubmit={handleSubmit}
              className="bg-surface text-ink rounded-3xl p-6 sm:p-8 shadow-2xl border border-border-warm space-y-5"
            >
              <div className="pb-3 border-b border-border-warm">
                <h3 className="text-xl sm:text-2xl font-extrabold text-olive">
                  {t.catering.formTitle}
                </h3>
              </div>

              {/* Guests Count + Proposed Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="catering-guests-input"
                    className="block text-xs sm:text-sm font-extrabold text-ink mb-1.5"
                  >
                    {t.catering.guestsLabel}
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-olive absolute top-3.5 start-3.5 pointer-events-none" />
                    <input
                      id="catering-guests-input"
                      type="number"
                      min={2}
                      max={500}
                      required
                      value={guestsCount}
                      onChange={(e) =>
                        setGuestsCount(Math.max(1, Number(e.target.value) || 0))
                      }
                      className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-cream border border-border-warm text-sm font-extrabold text-ink focus:outline-none focus:border-olive"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {GUEST_PRESETS.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuestsCount(num)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer border ${
                          guestsCount === num
                            ? "bg-olive text-cream border-olive"
                            : "bg-parchment text-ink border-border-warm hover:bg-gold-soft"
                        }`}
                      >
                        {num} {t.catering.guestsUnit}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="catering-budget-input"
                    className="block text-xs sm:text-sm font-extrabold text-ink mb-1.5"
                  >
                    {t.catering.budgetLabel}
                  </label>
                  <div className="relative">
                    <input
                      id="catering-budget-input"
                      type="number"
                      min={100}
                      step={50}
                      required
                      value={proposedBudget}
                      onChange={(e) => setProposedBudget(e.target.value)}
                      placeholder={t.catering.budgetPlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-cream border border-border-warm text-sm font-extrabold text-ink focus:outline-none focus:border-olive"
                    />
                    <span className="absolute top-2.5 end-3.5 text-xs font-extrabold text-olive bg-parchment px-2 py-1 rounded-md">
                      TL
                    </span>
                  </div>
                </div>
              </div>

              {/* Selectable Dish Suggestions + Free-Text Custom Dishes */}
              <div className="space-y-3">
                <span className="block text-xs sm:text-sm font-extrabold text-ink">
                  {t.catering.dishesPickLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CATERING_DISH_SUGGESTIONS.map((dish) => {
                    const active = selectedDishes.includes(dish.id);
                    return (
                      <button
                        key={dish.id}
                        type="button"
                        id={`catering-chip-${dish.id}`}
                        onClick={() => toggleDishSelection(dish.id)}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-start text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-olive text-cream border-olive shadow-2xs"
                            : "bg-cream text-ink border-border-warm hover:bg-parchment"
                        }`}
                      >
                        <span>{dish.label[lang]}</span>
                        {active && (
                          <Check className="w-4 h-4 text-gold shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label
                    htmlFor="catering-custom-dishes"
                    className="block text-xs font-bold text-ink mb-1"
                  >
                    {t.catering.customDishesLabel}
                  </label>
                  <textarea
                    id="catering-custom-dishes"
                    rows={2}
                    value={customDishes}
                    onChange={(e) => setCustomDishes(e.target.value)}
                    placeholder={t.catering.customDishesPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-border-warm text-sm text-ink focus:outline-none focus:border-olive resize-none"
                  />
                </div>
              </div>

              {/* Mandatory 48-Hour Calendar + Time Preference */}
              <div className="p-4 rounded-2xl bg-parchment/70 border border-border-warm space-y-3">
                <label
                  htmlFor="catering-event-date"
                  className="block text-xs sm:text-sm font-extrabold text-olive"
                >
                  {t.catering.eventDateLabel}
                </label>
                <input
                  id="catering-event-date"
                  type="date"
                  min={minCateringDate}
                  required
                  value={eventDate}
                  onChange={(e) => setSelectedEventDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-border-warm text-base sm:text-sm font-bold text-ink focus:outline-none focus:border-olive"
                />
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 pt-1">
                  {quickCateringDates.map((dtStr) => {
                    const chip = formatShortChipDate(dtStr, lang);
                    const active = eventDate === dtStr;
                    return (
                      <button
                        key={dtStr}
                        type="button"
                        onClick={() => setSelectedEventDate(dtStr)}
                        className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                          active
                            ? "bg-olive text-cream border-olive"
                            : "bg-surface text-ink border-border-warm hover:bg-gold-soft"
                        }`}
                      >
                        <span className="block text-[10px] font-extrabold truncate">
                          {chip.weekday}
                        </span>
                        <span dir="ltr" className="block text-[11px] font-bold">
                          {chip.dayMonth}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] font-semibold text-terracotta">
                  {t.catering.rule48Helper}
                </p>

                <TimePreferenceSelector
                  value={timePreference}
                  onChange={setTimePreference}
                  idPrefix="catering-time"
                />
              </div>

              {/* Delivery Zone */}
              <div>
                <label
                  htmlFor="catering-delivery-zone"
                  className="block text-xs sm:text-sm font-extrabold text-ink mb-1.5"
                >
                  {t.catering.deliveryZoneLabel}
                </label>
                <select
                  id="catering-delivery-zone"
                  value={deliveryZoneId}
                  onChange={(e) =>
                    setDeliveryZoneId(e.target.value as DeliveryZoneId)
                  }
                  className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm font-bold text-ink focus:outline-none focus:border-olive"
                >
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name[lang]} —{" "}
                      {z.fee === 0
                        ? t.cart.freeLabel
                        : `+${z.fee} ${t.menu.currency}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name & Mandatory WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="catering-customer-name"
                    className="block text-xs font-bold text-ink mb-1"
                  >
                    {t.catering.nameLabel}
                  </label>
                  <input
                    id="catering-customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.catering.namePlaceholder}
                    className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm text-ink focus:outline-none focus:border-olive"
                  />
                </div>

                <div>
                  <label
                    htmlFor="catering-customer-whatsapp"
                    className="block text-xs font-bold text-ink mb-1"
                  >
                    {t.catering.whatsappLabel}
                  </label>
                  <input
                    id="catering-customer-whatsapp"
                    type="tel"
                    dir="ltr"
                    required
                    value={customerWhatsapp}
                    onChange={(e) => setCustomerWhatsapp(e.target.value)}
                    placeholder={t.catering.whatsappPlaceholder}
                    className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm text-ink text-start focus:outline-none focus:border-olive"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="catering-notes"
                  className="block text-xs font-bold text-ink mb-1"
                >
                  {t.catering.notesLabel}
                </label>
                <textarea
                  id="catering-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.catering.notesPlaceholder}
                  className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm text-ink focus:outline-none focus:border-olive resize-none"
                />
              </div>

              {errorMsg && (
                <div
                  id="catering-form-error"
                  role="alert"
                  className="p-3.5 rounded-2xl bg-terracotta-soft border border-terracotta text-terracotta-deep text-xs font-extrabold flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                id="submit-catering-btn"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-terracotta hover:bg-terracotta-deep text-cream font-extrabold text-base shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.catering.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <WhatsAppConfirmModal
        isOpen={Boolean(sentPayload)}
        message={sentPayload?.message ?? ""}
        whatsappUrl={sentPayload?.url ?? ""}
        onClose={() => setSentPayload(null)}
      />
    </section>
  );
}

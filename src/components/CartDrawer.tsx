"use client";

import React, { useMemo, useState } from "react";
import { DishImage } from "@/components/DishImage";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { DELIVERY_ZONES, MENU_ITEMS } from "@/data/menu";
import { WEEKDAY_NAMES } from "@/data/translations";
import { useKitchen } from "@/context/KitchenContext";
import {
  buildRegularOrderWhatsAppMessage,
  calculateCartItemLineTotal,
  doesDateMatchEntireCart,
  formatReadableDate,
  formatShortChipDate,
  getMismatchedCartItems,
  getMinRegularOrderDate,
  getUpcomingDates,
  getWeekdayIndex,
  hasConflictingScheduleGroups,
  isDateOnOrAfter,
  isTimePreferenceValid,
} from "@/lib/booking";
import { useIsClient } from "@/lib/useIsClient";
import { DeliveryZoneId, PickupTimePreference } from "@/types/kitchen";
import { TimePreferenceSelector } from "./TimePreferenceSelector";
import { WhatsAppConfirmModal } from "./WhatsAppConfirmModal";

export function CartDrawer() {
  const {
    lang,
    t,
    cart,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    updateCartExtraPieces,
    removeFromCart,
    clearCart,
  } = useKitchen();

  const isClient = useIsClient();
  const minDate = useMemo(
    () => (isClient ? getMinRegularOrderDate() : ""),
    [isClient]
  );
  const upcomingQuickDates = useMemo(
    () => (isClient ? getUpcomingDates(1, 7) : []),
    [isClient]
  );

  const [selectedPickupDate, setSelectedPickupDate] = useState<string>("");
  const pickupDate =
    selectedPickupDate && (!minDate || isDateOnOrAfter(selectedPickupDate, minDate))
      ? selectedPickupDate
      : minDate;

  const [timePreference, setTimePreference] = useState<PickupTimePreference>({
    mode: "exact",
    exactTime: "15:00",
    fromTime: "14:00",
    toTime: "16:00",
  });

  const [deliveryZoneId, setDeliveryZoneId] =
    useState<DeliveryZoneId>("orman_park");
  const [customerName, setCustomerName] = useState("");
  const [customerWhatsapp, setCustomerWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [ackedSignature, setAckedSignature] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);

  const [sentPayload, setSentPayload] = useState<{
    message: string;
    url: string;
  } | null>(null);

  const currentSignature = `${pickupDate}::${cart.map((c) => c.cartKey).join(",")}`;
  const ackMismatch = ackedSignature === currentSignature;

  const handlePickupDateChange = (nextDate: string) => {
    setSelectedPickupDate(nextDate);
    setFormError(null);
  };

  const mismatchedEntries = useMemo(
    () =>
      pickupDate && minDate
        ? getMismatchedCartItems(cart, pickupDate, minDate)
        : [],
    [cart, pickupDate, minDate]
  );

  const hasConflictGroups = useMemo(
    () => hasConflictingScheduleGroups(cart),
    [cart]
  );

  // Unique suggested dates across mismatched items
  const uniqueSuggestedDates = useMemo(() => {
    const set = new Set<string>();
    for (const entry of mismatchedEntries) {
      for (const dt of entry.suggestedDates) {
        set.add(dt);
      }
    }
    return Array.from(set).sort();
  }, [mismatchedEntries]);

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === deliveryZoneId) ?? DELIVERY_ZONES[0];
  const deliveryFee = selectedZone.fee;
  const grandTotal = cartSubtotal + deliveryFee;

  const selectedWeekdayIndex = getWeekdayIndex(pickupDate);
  const selectedWeekdayName =
    selectedWeekdayIndex !== null
      ? WEEKDAY_NAMES[lang][selectedWeekdayIndex]
      : "";

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!pickupDate) {
      setFormError(t.cart.validation.dateRequired);
      return;
    }
    if (!isDateOnOrAfter(pickupDate, minDate)) {
      setFormError(t.cart.validation.dateMin24h);
      return;
    }
    if (!isTimePreferenceValid(timePreference)) {
      setFormError(t.cart.validation.timeRangeInvalid);
      return;
    }
    if (mismatchedEntries.length > 0 && !ackMismatch) {
      setFormError(t.cart.validation.mismatchAckRequired);
      return;
    }
    if (!customerName.trim()) {
      setFormError(t.cart.validation.nameRequired);
      return;
    }
    const digitsOnly = customerWhatsapp.replace(/\D/g, "");
    if (digitsOnly.length < 8) {
      setFormError(t.cart.validation.whatsappRequired);
      return;
    }

    const payload = buildRegularOrderWhatsAppMessage(
      cart,
      {
        customerName,
        customerWhatsapp,
        pickupDate,
        timePreference,
        deliveryZoneId,
        notes,
      },
      lang,
      mismatchedEntries.length > 0
    );

    setSentPayload(payload);
    window.open(payload.url, "_blank", "noopener,noreferrer");
  };

  if (!isCartOpen) {
    return (
      <WhatsAppConfirmModal
        isOpen={Boolean(sentPayload)}
        message={sentPayload?.message ?? ""}
        whatsappUrl={sentPayload?.url ?? ""}
        onClose={() => setSentPayload(null)}
      />
    );
  }

  return (
    <>
      <div
        id="cart-drawer-backdrop"
        className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-xs flex justify-end"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeCart();
        }}
      >
        <aside
          id="cart-drawer-panel"
          role="dialog"
          aria-modal="true"
          aria-label={t.cart.title}
          className="w-full max-w-xl bg-cream h-full flex flex-col shadow-2xl border-s border-border-warm overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="px-5 py-4 bg-olive text-cream flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-cream/15 text-gold flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-extrabold truncate">
                  {t.cart.title}
                </h2>
                <p className="text-[11px] sm:text-xs text-cream/80 truncate">
                  {t.cart.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              id="close-cart-btn"
              onClick={closeCart}
              aria-label="Close Cart"
              className="w-9 h-9 rounded-full bg-cream/15 hover:bg-cream/25 text-cream flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Empty State */}
          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 rounded-full bg-parchment border border-border-warm text-olive flex items-center justify-center mb-4">
                <ShoppingBag className="w-9 h-9 text-terracotta" />
              </div>
              <h3 className="text-xl font-extrabold text-olive">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-ink-muted max-w-xs">
                {t.cart.emptyDesc}
              </p>
              <a
                href="#menu"
                onClick={closeCart}
                className="mt-6 inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-olive hover:bg-olive-deep text-cream font-extrabold text-sm transition-colors"
              >
                {t.cart.browseMenuBtn}
              </a>
            </div>
          ) : (
            <form
              id="regular-order-form"
              onSubmit={handleConfirmOrder}
              className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6"
            >
              {/* Cart Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                    {t.whatsappMsg.itemsList} ({cart.length})
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1 text-xs font-bold text-terracotta hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.cart.clearCart}</span>
                  </button>
                </div>

                {cart.map((ci) => {
                  const mi = MENU_ITEMS.find((m) => m.id === ci.menuItemId);
                  if (!mi) return null;
                  const variantObj = mi.variants?.find(
                    (v) => v.id === ci.variantId
                  );
                  const lineTotal = calculateCartItemLineTotal(ci);

                  return (
                    <div
                      key={ci.cartKey}
                      className="p-3.5 rounded-2xl bg-surface border border-border-warm shadow-2xs space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-parchment border border-border-warm">
                          <DishImage
                            src={mi.image}
                            alt={mi.name[lang]}
                            sizes="64px"
                            className="object-cover"
                            eager
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-extrabold text-olive leading-snug">
                              {mi.name[lang]}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(ci.cartKey)}
                              aria-label={t.cart.remove}
                              className="text-ink-muted hover:text-terracotta transition-colors cursor-pointer p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-parchment text-olive font-bold">
                              {mi.availabilityBadge[lang]}
                            </span>
                            {variantObj && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-gold-soft text-ink font-bold">
                                {variantObj.label[lang]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quantity + Optional Extra Pieces + Line Price */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-warm/60">
                        <div className="flex flex-wrap items-center gap-3">
                          {/* Quantity Stepper */}
                          <div className="inline-flex items-center gap-2 bg-parchment rounded-xl p-1 border border-border-warm">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateCartQuantity(ci.cartKey, ci.quantity - 1)
                              }
                              className="w-7 h-7 rounded-lg bg-surface text-olive flex items-center justify-center hover:bg-olive hover:text-cream transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-extrabold text-ink">
                              {ci.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateCartQuantity(ci.cartKey, ci.quantity + 1)
                              }
                              className="w-7 h-7 rounded-lg bg-surface text-olive flex items-center justify-center hover:bg-olive hover:text-cream transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Extra Pieces Stepper inside Cart */}
                          {mi.extraPiecePrice && (
                            <div className="inline-flex items-center gap-1.5 bg-gold-soft/70 rounded-xl px-2 py-1 border border-gold/40">
                              <span className="text-[11px] font-bold text-ink">
                                {t.cart.extraPieces} (+{mi.extraPiecePrice}{" "}
                                {t.menu.currency}):
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartExtraPieces(
                                    ci.cartKey,
                                    ci.extraPieces - 1
                                  )
                                }
                                disabled={ci.extraPieces === 0}
                                className="w-5 h-5 rounded-md bg-surface text-olive flex items-center justify-center text-xs font-bold disabled:opacity-40 cursor-pointer"
                              >
                                -
                              </button>
                              <span className="min-w-4 text-center text-xs font-extrabold text-olive">
                                {ci.extraPieces}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartExtraPieces(
                                    ci.cartKey,
                                    ci.extraPieces + 1
                                  )
                                }
                                className="w-5 h-5 rounded-md bg-surface text-olive flex items-center justify-center text-xs font-bold cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="text-base font-extrabold text-olive">
                          {lineTotal} {t.menu.currency}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 24-Hour Date Selection + Day Availability Matcher */}
              <div className="p-4 rounded-2xl bg-surface border border-border-warm space-y-3.5">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-olive-soft/70 border border-olive/20">
                  <CalendarCheck className="w-4 h-4 text-olive shrink-0 mt-0.5" />
                  <p className="text-xs font-bold text-olive leading-relaxed">
                    {t.cart.rule24Notice}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="cart-pickup-date"
                    className="block text-xs sm:text-sm font-extrabold text-ink mb-2"
                  >
                    {t.cart.pickupDateLabel}
                  </label>
                  <input
                    id="cart-pickup-date"
                    type="date"
                    min={minDate}
                    value={pickupDate}
                    onChange={(e) => handlePickupDateChange(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm font-bold text-ink focus:outline-none focus:border-olive"
                  />
                </div>

                {/* Quick Upcoming 7 Days Chips (starting from Tomorrow) */}
                <div>
                  <span className="block text-[11px] font-bold text-ink-muted mb-2">
                    {t.cart.quickDatesLabel}
                  </span>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                    {upcomingQuickDates.map((dtStr, idx) => {
                      const chip = formatShortChipDate(dtStr, lang);
                      const isSelected = pickupDate === dtStr;
                      const matchesAll = doesDateMatchEntireCart(cart, dtStr);
                      return (
                        <button
                          key={dtStr}
                          type="button"
                          id={`quick-date-chip-${idx}`}
                          onClick={() => handlePickupDateChange(dtStr)}
                          title={
                            matchesAll ? t.cart.matchingDayHint : undefined
                          }
                          className={`relative p-2 rounded-xl border text-center transition-all cursor-pointer ${
                            isSelected
                              ? "bg-olive text-cream border-olive shadow-xs"
                              : matchesAll
                                ? "bg-olive-soft/60 text-olive border-olive/35 hover:bg-olive-soft"
                                : "bg-cream text-ink-muted border-border-warm hover:bg-parchment"
                          }`}
                        >
                          {matchesAll && !isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute top-1.5 end-1.5 w-1.5 h-1.5 rounded-full bg-olive"
                            />
                          )}
                          <span className="block text-[10px] font-extrabold truncate">
                            {idx === 0 ? t.cart.tomorrowTag : chip.weekday}
                          </span>
                          <span
                            dir="ltr"
                            className="block text-[11px] font-bold mt-0.5"
                          >
                            {chip.dayMonth}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Smart Day-of-Week Availability Alert */}
                {mismatchedEntries.length > 0 && (
                  <div
                    id="cart-day-mismatch-alert"
                    role="alert"
                    className="p-3.5 rounded-2xl bg-terracotta-soft border border-terracotta/40 space-y-2.5"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                      <div className="text-xs text-ink space-y-1">
                        <p className="font-extrabold text-terracotta">
                          {t.cart.mismatchTitle}
                        </p>
                        <p className="leading-relaxed">
                          {t.cart.mismatchIntro}{" "}
                          <strong className="text-terracotta">
                            ({selectedWeekdayName})
                          </strong>{" "}
                          — {t.cart.mismatchBody}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-1 text-xs ps-6 list-disc text-ink font-semibold">
                      {mismatchedEntries.map(({ cartItem, menuItem }) => (
                        <li key={cartItem.cartKey}>
                          {menuItem.name[lang]} —{" "}
                          <span className="text-olive font-extrabold">
                            {t.cart.availableOn}{" "}
                            {menuItem.availabilityBadge[lang]}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {hasConflictGroups && (
                      <p className="text-[11px] font-bold text-terracotta-deep bg-surface/80 p-2.5 rounded-xl border border-terracotta/20">
                        {t.cart.mixedDaysNote}
                      </p>
                    )}

                    {/* 1-Tap Quick Fix Buttons to Switch to Valid Dates */}
                    {uniqueSuggestedDates.length > 0 && !hasConflictGroups && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {uniqueSuggestedDates.map((sugDate) => (
                          <button
                            key={sugDate}
                            type="button"
                            onClick={() => handlePickupDateChange(sugDate)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-olive hover:bg-olive-deep text-cream text-xs font-extrabold transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                            <span>
                              {t.cart.switchDateTo}{" "}
                              {formatReadableDate(sugDate, lang)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Explicit Special Coordination Checkbox */}
                    <label className="flex items-start gap-2 pt-1.5 cursor-pointer select-none">
                      <input
                        id="cart-mismatch-ack-checkbox"
                        type="checkbox"
                        checked={ackMismatch}
                        onChange={(e) =>
                          setAckedSignature(
                            e.target.checked ? currentSignature : ""
                          )
                        }
                        className="mt-0.5 rounded border-terracotta text-olive focus:ring-olive"
                      />
                      <span className="text-[11px] font-bold text-ink leading-snug">
                        {t.cart.acknowledgeMismatch}
                      </span>
                    </label>
                  </div>
                )}

                {/* Exact Hour or From-To Time Range Selector */}
                <TimePreferenceSelector
                  value={timePreference}
                  onChange={setTimePreference}
                  idPrefix="cart-time"
                />
              </div>

              {/* Delivery Zone Selection */}
              <div className="p-4 rounded-2xl bg-surface border border-border-warm space-y-3">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-olive" />
                  <span className="text-xs sm:text-sm font-extrabold text-ink">
                    {t.cart.deliveryLabel}
                  </span>
                </div>

                <div className="space-y-2">
                  {DELIVERY_ZONES.map((zone) => {
                    const active = deliveryZoneId === zone.id;
                    return (
                      <label
                        key={zone.id}
                        htmlFor={`cart-zone-${zone.id}`}
                        className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? "bg-olive-soft/70 border-olive shadow-2xs"
                            : "bg-cream border-border-warm hover:bg-parchment/60"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            id={`cart-zone-${zone.id}`}
                            type="radio"
                            name="deliveryZone"
                            value={zone.id}
                            checked={active}
                            onChange={() => setDeliveryZoneId(zone.id)}
                            className="mt-1 text-olive focus:ring-olive"
                          />
                          <div>
                            <span className="block text-xs sm:text-sm font-extrabold text-ink">
                              {zone.name[lang]}
                            </span>
                            <span className="block text-[11px] text-ink-muted mt-0.5">
                              {zone.subtitle[lang]}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full ${
                            zone.fee === 0
                              ? "bg-olive text-cream"
                              : "bg-gold-soft text-olive-deep border border-gold/40"
                          }`}
                        >
                          {zone.fee === 0
                            ? t.cart.freeLabel
                            : `+${zone.fee} ${t.menu.currency}`}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Customer Details */}
              <div className="p-4 rounded-2xl bg-surface border border-border-warm space-y-3.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-terracotta" />
                  <h3 className="text-xs sm:text-sm font-extrabold text-ink">
                    {t.cart.customerInfoTitle}
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-bold text-ink mb-1"
                  >
                    {t.cart.nameLabel}
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.cart.namePlaceholder}
                    className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm text-ink focus:outline-none focus:border-olive"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-customer-whatsapp"
                    className="block text-xs font-bold text-ink mb-1"
                  >
                    {t.cart.whatsappLabel}
                  </label>
                  <input
                    id="cart-customer-whatsapp"
                    type="tel"
                    dir="ltr"
                    required
                    value={customerWhatsapp}
                    onChange={(e) => setCustomerWhatsapp(e.target.value)}
                    placeholder={t.cart.whatsappPlaceholder}
                    className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm text-ink text-start focus:outline-none focus:border-olive"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-customer-notes"
                    className="block text-xs font-bold text-ink mb-1"
                  >
                    {t.cart.notesLabel}
                  </label>
                  <textarea
                    id="cart-customer-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.cart.notesPlaceholder}
                    className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm text-ink focus:outline-none focus:border-olive resize-none"
                  />
                </div>
              </div>

              {/* Validation Error Box */}
              {formError && (
                <div
                  id="cart-form-error"
                  role="alert"
                  className="p-3.5 rounded-2xl bg-terracotta-soft border border-terracotta text-terracotta-deep text-xs font-extrabold flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Invoice Summary & Confirm CTA */}
              <div className="p-4 rounded-2xl bg-parchment border border-border-warm space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-olive">
                  {t.cart.summaryTitle}
                </h3>
                <div className="flex items-center justify-between text-xs sm:text-sm text-ink-muted font-semibold">
                  <span>{t.cart.subtotal}</span>
                  <span>
                    {cartSubtotal} {t.menu.currency}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm text-ink-muted font-semibold">
                  <span>{t.cart.deliveryFee}</span>
                  <span>
                    {deliveryFee === 0
                      ? t.cart.freeLabel
                      : `${deliveryFee} ${t.menu.currency}`}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-border-warm flex items-center justify-between text-base sm:text-lg font-extrabold text-olive">
                  <span>{t.cart.total}</span>
                  <span className="text-terracotta">
                    {grandTotal} {t.menu.currency}
                  </span>
                </div>

                <button
                  type="submit"
                  id="confirm-regular-order-btn"
                  className="mt-3 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#1E8E45] hover:bg-[#177337] text-white font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t.cart.confirmBtn}</span>
                </button>
              </div>
            </form>
          )}
        </aside>
      </div>

      <WhatsAppConfirmModal
        isOpen={Boolean(sentPayload)}
        message={sentPayload?.message ?? ""}
        whatsappUrl={sentPayload?.url ?? ""}
        onClose={() => setSentPayload(null)}
      />
    </>
  );
}

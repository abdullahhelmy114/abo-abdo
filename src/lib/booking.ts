import {
  CATERING_DISH_SUGGESTIONS,
  DELIVERY_ZONES,
  KITCHEN_WHATSAPP_LINK,
  MENU_ITEMS,
} from "@/data/menu";
import { TRANSLATIONS, WEEKDAY_NAMES } from "@/data/translations";
import {
  CartItem,
  CateringOrderDetails,
  Language,
  MenuItem,
  PickupTimePreference,
  RegularOrderDetails,
} from "@/types/kitchen";

export const TIME_SLOT_OPTIONS: string[] = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
];

export function formatTimeSlot(hhmm: string, lang: Language): string {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  if (Number.isNaN(h) || !mStr) return hhmm;
  if (lang === "tr") {
    return hhmm;
  }
  const period = h < 12 ? "صباحاً" : h === 12 ? "ظهراً" : "مساءً";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${period}`;
}

export function getNextValidEndTime(fromTime: string): string {
  const idx = TIME_SLOT_OPTIONS.indexOf(fromTime);
  if (idx === -1) return "16:00";
  // Default +2 hours (4 half-hour steps) or last slot
  const targetIdx = Math.min(idx + 4, TIME_SLOT_OPTIONS.length - 1);
  return TIME_SLOT_OPTIONS[Math.max(idx + 1, targetIdx)] ?? "22:30";
}

export function isTimePreferenceValid(pref: PickupTimePreference): boolean {
  if (pref.mode === "exact") {
    return Boolean(pref.exactTime);
  }
  return Boolean(pref.fromTime && pref.toTime && pref.toTime > pref.fromTime);
}

export function formatTimePreference(
  pref: PickupTimePreference,
  lang: Language
): string {
  const t = TRANSLATIONS[lang].timePicker;
  if (pref.mode === "exact") {
    return `${t.atHourPrefix} ${formatTimeSlot(pref.exactTime, lang)}`;
  }
  if (lang === "tr") {
    return `${formatTimeSlot(pref.fromTime, "tr")} – ${formatTimeSlot(pref.toTime, "tr")} ${t.rangeSuffixTr}`;
  }
  return `${t.fromHourLabel} ${formatTimeSlot(pref.fromTime, "ar")} ${t.toHourLabel} ${formatTimeSlot(pref.toTime, "ar")}`;
}

/** Formats a Date object as local YYYY-MM-DD */
export function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parses YYYY-MM-DD cleanly in local timezone without UTC shift bugs */
export function parseLocalIsoDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0, 0);
  if (Number.isNaN(dt.getTime())) return null;
  return dt;
}

/** Adds `daysToAdd` calendar days to today's local date */
export function getFutureIsoDate(daysToAdd: number, baseDate?: Date): string {
  const now = baseDate ? new Date(baseDate) : new Date();
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + daysToAdd,
    12,
    0,
    0,
    0
  );
  return toLocalIsoDate(target);
}

/** Mandatory 24-hour rule: minimum regular pickup date is tomorrow (+1 day) */
export function getMinRegularOrderDate(): string {
  return getFutureIsoDate(1);
}

/** Mandatory 48-hour rule: minimum catering event date is +2 days */
export function getMinCateringDate(): string {
  return getFutureIsoDate(2);
}

export function isDateOnOrAfter(dateStr: string, minDateStr: string): boolean {
  if (!parseLocalIsoDate(dateStr) || !parseLocalIsoDate(minDateStr)) {
    return false;
  }
  return dateStr >= minDateStr;
}

export function getWeekdayIndex(dateStr: string): number | null {
  const dt = parseLocalIsoDate(dateStr);
  return dt ? dt.getDay() : null;
}

export function formatReadableDate(dateStr: string, lang: Language): string {
  const dt = parseLocalIsoDate(dateStr);
  if (!dt) return dateStr;
  const dayName = WEEKDAY_NAMES[lang][dt.getDay()];
  const dd = String(dt.getDate()).padStart(2, "0");
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const yyyy = dt.getFullYear();
  return `${dayName} (${dd}/${mm}/${yyyy})`;
}

export function formatShortChipDate(dateStr: string, lang: Language): {
  weekday: string;
  dayMonth: string;
} {
  const dt = parseLocalIsoDate(dateStr);
  if (!dt) return { weekday: "", dayMonth: dateStr };
  const weekday = WEEKDAY_NAMES[lang][dt.getDay()];
  const dd = String(dt.getDate()).padStart(2, "0");
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  return { weekday, dayMonth: `${dd}/${mm}` };
}

export function getUpcomingDates(startOffsetDays: number, count: number): string[] {
  const list: string[] = [];
  for (let i = 0; i < count; i++) {
    list.push(getFutureIsoDate(startOffsetDays + i));
  }
  return list;
}

export interface MismatchedCartEntry {
  cartItem: CartItem;
  menuItem: MenuItem;
  suggestedDates: string[];
}

export function getNextMatchingDates(
  allowedDays: number[],
  minDateStr: string,
  maxSuggestions = 2
): string[] {
  const base = parseLocalIsoDate(minDateStr);
  if (!base) return [];
  const results: string[] = [];
  for (let offset = 0; offset < 14 && results.length < maxSuggestions; offset++) {
    const candidate = new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate() + offset,
      12,
      0,
      0,
      0
    );
    if (allowedDays.includes(candidate.getDay())) {
      results.push(toLocalIsoDate(candidate));
    }
  }
  return results;
}

export function getMismatchedCartItems(
  cart: CartItem[],
  dateStr: string,
  minDateStr: string
): MismatchedCartEntry[] {
  const dayIdx = getWeekdayIndex(dateStr);
  if (dayIdx === null) return [];

  const mismatched: MismatchedCartEntry[] = [];
  for (const cartItem of cart) {
    const menuItem = MENU_ITEMS.find((m) => m.id === cartItem.menuItemId);
    if (!menuItem) continue;
    if (!menuItem.availableDays.includes(dayIdx)) {
      mismatched.push({
        cartItem,
        menuItem,
        suggestedDates: getNextMatchingDates(menuItem.availableDays, minDateStr, 2),
      });
    }
  }
  return mismatched;
}

/** Checks if a candidate date matches ALL items currently in the cart */
export function doesDateMatchEntireCart(cart: CartItem[], dateStr: string): boolean {
  if (cart.length === 0) return true;
  const dayIdx = getWeekdayIndex(dateStr);
  if (dayIdx === null) return false;
  return cart.every((ci) => {
    const mi = MENU_ITEMS.find((m) => m.id === ci.menuItemId);
    return mi ? mi.availableDays.includes(dayIdx) : true;
  });
}

/** Detects if the cart combines Saturday/Sunday items with Tuesday/Wednesday items */
export function hasConflictingScheduleGroups(cart: CartItem[]): boolean {
  if (cart.length <= 1) return false;
  for (let d = 0; d < 7; d++) {
    const allAvailable = cart.every((ci) => {
      const mi = MENU_ITEMS.find((m) => m.id === ci.menuItemId);
      return mi ? mi.availableDays.includes(d) : true;
    });
    if (allAvailable) return false;
  }
  return true;
}

export function getMenuItemUnitPrice(
  menuItem: MenuItem,
  variantId?: string
): number {
  if (variantId && menuItem.variants) {
    const matched = menuItem.variants.find((v) => v.id === variantId);
    if (matched && typeof matched.price === "number") {
      return matched.price;
    }
  }
  return menuItem.price;
}

export function calculateCartItemLineTotal(cartItem: CartItem): number {
  const menuItem = MENU_ITEMS.find((m) => m.id === cartItem.menuItemId);
  if (!menuItem) return 0;
  const unitPrice = getMenuItemUnitPrice(menuItem, cartItem.variantId);
  const baseTotal = unitPrice * cartItem.quantity;
  const extraTotal = (menuItem.extraPiecePrice ?? 0) * cartItem.extraPieces;
  return baseTotal + extraTotal;
}

export function calculateCartSubtotal(cart: CartItem[]): number {
  return cart.reduce((acc, item) => acc + calculateCartItemLineTotal(item), 0);
}

export function buildRegularOrderWhatsAppMessage(
  cart: CartItem[],
  details: RegularOrderDetails,
  lang: Language,
  hasDayMismatch: boolean
): { message: string; url: string } {
  const t = TRANSLATIONS[lang].whatsappMsg;
  const zone =
    DELIVERY_ZONES.find((z) => z.id === details.deliveryZoneId) ?? DELIVERY_ZONES[0];
  const subtotal = calculateCartSubtotal(cart);
  const deliveryFee = zone.fee;
  const finalTotal = subtotal + deliveryFee;

  const itemLines = cart
    .map((ci, idx) => {
      const mi = MENU_ITEMS.find((m) => m.id === ci.menuItemId);
      if (!mi) return "";
      const variantObj = mi.variants?.find((v) => v.id === ci.variantId);
      const variantSuffix = variantObj ? ` [${variantObj.label[lang]}]` : "";
      const linePrice = calculateCartItemLineTotal(ci);
      const extraText =
        ci.extraPieces > 0 && mi.extraPiecePrice
          ? ` (+ ${ci.extraPieces} ${t.extraPieceWord} × ${mi.extraPiecePrice} TL)`
          : "";
      return `${idx + 1}. ${mi.name[lang]}${variantSuffix}\n   • ${t.qtyLabel}: ${ci.quantity}${extraText} — *${linePrice} TL*`;
    })
    .filter(Boolean)
    .join("\n");

  const lines: string[] = [
    t.headerRegular,
    "━━━━━━━━━━━━━━━━━━━━",
    `📌 *${t.orderType}:* ${t.typeRegularVal}`,
    `👤 *${t.customerName}:* ${details.customerName.trim()}`,
    `📱 *${t.customerWhatsapp}:* ${details.customerWhatsapp.trim()}`,
    "━━━━━━━━━━━━━━━━━━━━",
    `🍽️ *${t.itemsList}:*`,
    itemLines,
    "━━━━━━━━━━━━━━━━━━━━",
    `📅 *${t.pickupDate}:* ${formatReadableDate(details.pickupDate, lang)}`,
    `⏰ *${t.pickupTime}:* ${formatTimePreference(details.timePreference, lang)}`,
    `📍 *${t.deliveryMethod}:* ${zone.name[lang]}`,
    `🚚 *${t.deliveryCost}:* ${deliveryFee === 0 ? t.freeWord : `${deliveryFee} TL`}`,
    `💵 *${t.subtotal}:* ${subtotal} TL`,
    `💰 *${t.finalTotal}:* *${finalTotal} TL*`,
  ];

  if (hasDayMismatch) {
    lines.push(t.mismatchNote);
  }

  lines.push(
    `📝 *${t.notes}:* ${details.notes.trim() ? details.notes.trim() : t.noNotes}`
  );

  const message = lines.join("\n");
  const url = `${KITCHEN_WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
  return { message, url };
}

export function buildCateringWhatsAppMessage(
  details: CateringOrderDetails,
  lang: Language
): { message: string; url: string } {
  const t = TRANSLATIONS[lang].whatsappMsg;
  const zone =
    DELIVERY_ZONES.find((z) => z.id === details.deliveryZoneId) ?? DELIVERY_ZONES[0];
  const deliveryFee = zone.fee;

  const pickedLabels = details.selectedDishes
    .map((id) => CATERING_DISH_SUGGESTIONS.find((d) => d.id === id)?.label[lang])
    .filter(Boolean);

  const allDishesParts: string[] = [];
  if (pickedLabels.length > 0) {
    allDishesParts.push(...pickedLabels.map((lbl) => `• ${lbl}`));
  }
  if (details.customDishes.trim()) {
    allDishesParts.push(`• ${details.customDishes.trim()}`);
  }

  const budgetNumber = Number(details.proposedBudget.replace(/[^\d.]/g, ""));
  const totalWithDelivery =
    !Number.isNaN(budgetNumber) && budgetNumber > 0
      ? `${budgetNumber + deliveryFee} TL (${budgetNumber} TL + ${deliveryFee} TL)`
      : `${details.proposedBudget.trim()} TL (${t.cateringDeliveryNote}: ${deliveryFee} TL)`;

  const lines: string[] = [
    t.headerCatering,
    "━━━━━━━━━━━━━━━━━━━━",
    `📌 *${t.orderType}:* ${t.typeCateringVal}`,
    `👤 *${t.customerName}:* ${details.customerName.trim()}`,
    `📱 *${t.customerWhatsapp}:* ${details.customerWhatsapp.trim()}`,
    "━━━━━━━━━━━━━━━━━━━━",
    `🎊 *${t.cateringDetails}:*`,
    `👥 *${t.guestsCount}:* ${details.guestsCount}`,
    `💳 *${t.proposedBudget}:* ${details.proposedBudget.trim()} TL`,
    `🍲 *${t.requestedDishes}:*\n${allDishesParts.join("\n")}`,
    "━━━━━━━━━━━━━━━━━━━━",
    `📅 *${t.pickupDate}:* ${formatReadableDate(details.eventDate, lang)}`,
    `⏰ *${t.pickupTime}:* ${formatTimePreference(details.timePreference, lang)}`,
    `📍 *${t.deliveryMethod}:* ${zone.name[lang]}`,
    `🚚 *${t.deliveryCost}:* ${deliveryFee === 0 ? t.freeWord : `${deliveryFee} TL`}`,
    `💰 *${t.finalTotal}:* *${totalWithDelivery}*`,
    `📝 *${t.notes}:* ${details.notes.trim() ? details.notes.trim() : t.noNotes}`,
  ];

  const message = lines.join("\n");
  const url = `${KITCHEN_WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
  return { message, url };
}

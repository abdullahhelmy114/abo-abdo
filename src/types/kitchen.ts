export type Language = "ar" | "tr";

export type CategoryId =
  | "breakfast"
  | "bechamel"
  | "mahshi"
  | "koshari"
  | "desserts";

export type DeliveryZoneId = "orman_park" | "kampus" | "carsi";

export interface LocalizedText {
  ar: string;
  tr: string;
}

export interface DishVariantOption {
  id: string;
  label: LocalizedText;
  price?: number;
}

export interface MenuItem {
  id: string;
  category: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  portionLabel: LocalizedText;
  price: number;
  originalPrice?: number;
  extraPiecePrice?: number;
  extraPieceLabel?: LocalizedText;
  /** JS Date.getDay() values: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat */
  availableDays: number[];
  availabilityBadge: LocalizedText;
  image: string;
  variants?: DishVariantOption[];
  popular?: boolean;
}

export interface CartItem {
  cartKey: string;
  menuItemId: string;
  quantity: number;
  extraPieces: number;
  variantId?: string;
}

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: LocalizedText;
  subtitle: LocalizedText;
  fee: number;
}

export type PickupTimeMode = "exact" | "range";

export interface PickupTimePreference {
  mode: PickupTimeMode;
  exactTime: string; // HH:MM (24h)
  fromTime: string; // HH:MM (24h)
  toTime: string; // HH:MM (24h)
}

export interface RegularOrderDetails {
  customerName: string;
  customerWhatsapp: string;
  pickupDate: string; // YYYY-MM-DD
  timePreference: PickupTimePreference;
  deliveryZoneId: DeliveryZoneId;
  notes: string;
}

export interface CateringOrderDetails {
  customerName: string;
  customerWhatsapp: string;
  guestsCount: number;
  proposedBudget: string;
  selectedDishes: string[];
  customDishes: string;
  eventDate: string; // YYYY-MM-DD
  timePreference: PickupTimePreference;
  deliveryZoneId: DeliveryZoneId;
  notes: string;
}

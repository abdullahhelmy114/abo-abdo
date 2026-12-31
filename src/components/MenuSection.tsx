"use client";

import React, { useState } from "react";
import { Calendar, Check, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { DishImage } from "@/components/DishImage";
import { MENU_ITEMS } from "@/data/menu";
import { useKitchen } from "@/context/KitchenContext";
import { CategoryId, MenuItem } from "@/types/kitchen";

function DishCard({ item }: { item: MenuItem }) {
  const { lang, t, cart, addToCart, openCart } = useKitchen();
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    item.variants?.[0]?.id
  );
  const [extraPiecesToAdd, setExtraPiecesToAdd] = useState<number>(0);
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant = item.variants?.find((v) => v.id === selectedVariantId);
  const activeUnitPrice =
    typeof selectedVariant?.price === "number"
      ? selectedVariant.price
      : item.price;
  const hasPricedVariants = Boolean(
    item.variants?.some((v) => typeof v.price === "number")
  );

  const savings =
    item.originalPrice && item.originalPrice > activeUnitPrice
      ? item.originalPrice - activeUnitPrice
      : 0;

  const existingCountInCart = cart
    .filter((c) => c.menuItemId === item.id)
    .reduce((sum, c) => sum + c.quantity, 0);

  const handleAdd = () => {
    addToCart({
      menuItemId: item.id,
      quantity: 1,
      extraPieces: extraPiecesToAdd,
      variantId: selectedVariantId,
    });
    setExtraPiecesToAdd(0);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const previewLinePrice =
    activeUnitPrice + (item.extraPiecePrice ?? 0) * extraPiecesToAdd;

  return (
    <article
      id={`dish-card-${item.id}`}
      className="group bg-surface rounded-3xl border border-border-warm overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Dish Image + Badges */}
        <div className="relative aspect-4/3 overflow-hidden bg-parchment">
          <DishImage
            src={item.image}
            alt={item.name[lang]}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

          {/* Availability Day Badge */}
          <div className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface/95 backdrop-blur-xs text-olive text-xs font-extrabold shadow-sm border border-border-warm">
            <Calendar className="w-3.5 h-3.5 text-terracotta" />
            <span>{item.availabilityBadge[lang]}</span>
          </div>

          {/* Discount Badge */}
          {savings > 0 && (
            <div className="absolute top-3 end-3 px-3 py-1.5 rounded-full bg-terracotta text-cream text-xs font-extrabold shadow-sm">
              {t.menu.saveBadge} {savings} {t.menu.currency}
            </div>
          )}

          {/* Popular Tag */}
          {item.popular && (
            <div className="absolute bottom-3 start-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold text-ink text-[11px] font-extrabold shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>{t.menu.popularBadge}</span>
            </div>
          )}

          {/* Extra Piece Price Tag on Photo */}
          {item.extraPieceLabel && (
            <div className="absolute bottom-3 end-3 px-2.5 py-1 rounded-full bg-olive-deep/90 text-cream text-[11px] font-bold shadow-sm">
              {item.extraPieceLabel[lang]}
            </div>
          )}
        </div>

        {/* Dish Details */}
        <div className="p-5 pb-3">
          <div className="text-xs font-bold text-terracotta mb-1">
            {item.portionLabel[lang]}
          </div>
          <h3 className="text-lg font-extrabold text-olive leading-snug">
            {item.name[lang]}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            {item.description[lang]}
          </p>

          {/* Variant Selector — Dual-Price Rows (e.g. Mahshi Veg vs Minced Meat) or Pill Selector */}
          {item.variants && item.variants.length > 0 && (
            <div className="mt-3.5 pt-3 border-t border-border-warm/70">
              <span className="block text-xs font-bold text-ink mb-2">
                {t.menu.chooseType}
              </span>
              {hasPricedVariants ? (
                <div className="grid grid-cols-1 gap-2">
                  {item.variants.map((v) => {
                    const active = selectedVariantId === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        id={`variant-${item.id}-${v.id}`}
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`w-full px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer border flex items-center justify-between gap-2 ${
                          active
                            ? "bg-olive text-cream border-olive shadow-xs"
                            : "bg-parchment/65 text-ink hover:bg-parchment border-border-warm"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              active
                                ? "border-gold bg-gold text-ink"
                                : "border-olive/40 bg-surface"
                            }`}
                          >
                            {active && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </span>
                          <span>{v.label[lang]}</span>
                        </span>
                        {typeof v.price === "number" && (
                          <span
                            className={`px-2.5 py-0.5 rounded-lg text-xs sm:text-sm font-extrabold shrink-0 ${
                              active
                                ? "bg-cream/15 text-gold"
                                : "bg-surface text-olive border border-border-warm"
                            }`}
                          >
                            {v.price} {t.menu.currency}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {item.variants.map((v) => {
                    const active = selectedVariantId === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                          active
                            ? "bg-olive text-cream border-olive"
                            : "bg-parchment/70 text-ink hover:bg-parchment border-border-warm"
                        }`}
                      >
                        {v.label[lang]}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Optional Extra Pieces Stepper for Mahshi items */}
          {item.extraPiecePrice && (
            <div className="mt-3.5 pt-3 border-t border-border-warm/70 flex items-center justify-between gap-2">
              <div>
                <span className="block text-xs font-bold text-ink">
                  {t.menu.extraPiecesTitle}
                </span>
                <span className="text-[11px] font-semibold text-olive">
                  +{item.extraPiecePrice} {t.menu.currency} /{" "}
                  {t.menu.extraPieceUnit}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 bg-parchment rounded-xl p-1 border border-border-warm">
                <button
                  type="button"
                  aria-label="Decrease extra pieces"
                  onClick={() =>
                    setExtraPiecesToAdd((prev) => Math.max(0, prev - 1))
                  }
                  disabled={extraPiecesToAdd === 0}
                  className="w-7 h-7 rounded-lg bg-surface text-olive flex items-center justify-center disabled:opacity-40 hover:bg-olive hover:text-cream transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span
                  dir="ltr"
                  className="min-w-6 text-center text-xs font-extrabold text-ink"
                >
                  +{extraPiecesToAdd}
                </span>
                <button
                  type="button"
                  aria-label="Increase extra pieces"
                  onClick={() => setExtraPiecesToAdd((prev) => prev + 1)}
                  className="w-7 h-7 rounded-lg bg-surface text-olive flex items-center justify-center hover:bg-olive hover:text-cream transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Price & Add to Cart Footer */}
      <div className="p-5 pt-3 mt-1 border-t border-border-warm/60 bg-parchment/30 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-olive">
              {previewLinePrice}
            </span>
            <span className="text-xs font-extrabold text-olive">
              {t.menu.currency}
            </span>
          </div>
          {item.originalPrice && (
            <div className="text-xs text-ink-muted">
              <span>{t.menu.insteadOf} </span>
              <span className="line-through font-bold text-terracotta/80">
                {item.originalPrice} {t.menu.currency}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {existingCountInCart > 0 && (
            <button
              type="button"
              onClick={openCart}
              className="px-2.5 py-2 rounded-xl bg-gold-soft border border-gold/50 text-olive-deep text-xs font-extrabold cursor-pointer hover:bg-gold/30 transition-colors"
              title={t.menu.openCart}
            >
              {existingCountInCart} {t.menu.inCartCount}
            </button>
          )}
          <button
            type="button"
            id={`add-to-cart-${item.id}`}
            onClick={handleAdd}
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl font-extrabold text-xs sm:text-sm transition-all cursor-pointer shadow-xs ${
              justAdded
                ? "bg-terracotta text-cream"
                : "bg-olive hover:bg-olive-deep text-cream"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t.menu.addedToCart}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-gold" />
                <span>{t.menu.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection() {
  const { t, activeMenuFilter, setActiveMenuFilter } = useKitchen();

  const categoriesOrder: CategoryId[] = [
    "breakfast",
    "bechamel",
    "mahshi",
    "koshari",
    "desserts",
  ];
  const visibleCategories =
    activeMenuFilter === "all" ? categoriesOrder : [activeMenuFilter];

  const filterTabs: { id: "all" | CategoryId; label: string }[] = [
    { id: "all", label: t.menu.tabs.all },
    { id: "breakfast", label: t.menu.tabs.breakfast },
    { id: "bechamel", label: t.menu.tabs.bechamel },
    { id: "mahshi", label: t.menu.tabs.mahshi },
    { id: "koshari", label: t.menu.tabs.koshari },
    { id: "desserts", label: t.menu.tabs.desserts },
  ];

  return (
    <section id="menu" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-terracotta">
            {t.menu.sectionLabel}
          </span>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-olive">
            {t.menu.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.menu.title}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10"
        >
          {filterTabs.map((tab) => {
            const active = activeMenuFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`menu-tab-${tab.id}`}
                aria-selected={active}
                onClick={() => setActiveMenuFilter(tab.id)}
                className={`shrink-0 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer border ${
                  active
                    ? "bg-olive text-cream border-olive shadow-sm"
                    : "bg-surface text-ink hover:bg-parchment border-border-warm"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grouped Menu Categories */}
        <div className="space-y-14">
          {visibleCategories.map((catId) => {
            const items = MENU_ITEMS.filter((m) => m.category === catId);
            const catHeader = t.menu.categoryHeaders[catId];
            return (
              <div key={catId} id={`menu-group-${catId}`}>
                <div className="mb-6 pb-4 border-b-2 border-gold/40 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-olive">
                      {catHeader.title}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1">
                      {catHeader.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <DishCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

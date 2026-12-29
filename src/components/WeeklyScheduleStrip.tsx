"use client";

import React from "react";
import {
  CakeSlice,
  CalendarDays,
  Coffee,
  Flame,
  PartyPopper,
  Soup,
} from "lucide-react";
import { useKitchen } from "@/context/KitchenContext";
import { CategoryId } from "@/types/kitchen";

export function WeeklyScheduleStrip() {
  const { t, setActiveMenuFilter } = useKitchen();

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveMenuFilter(cat);
    const el = document.getElementById("menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="schedule"
      className="py-12 sm:py-16 bg-parchment/60 border-b border-border-warm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-terracotta">
            {t.schedule.sectionLabel}
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-olive">
            {t.schedule.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-ink-muted">
            {t.schedule.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* All Week Sandwiches & Breakfast */}
          <button
            type="button"
            id="schedule-card-breakfast"
            onClick={() => handleSelectCategory("breakfast")}
            className="text-start group p-5 rounded-2xl bg-surface border border-border-warm hover:border-gold/70 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-gold-soft text-gold-deep flex items-center justify-center mb-4 group-hover:bg-gold group-hover:text-ink transition-colors">
                <Coffee className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-olive">
                {t.schedule.breakfastTitle}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                {t.schedule.breakfastDesc}
              </p>
            </div>
            <span className="mt-4 inline-block text-xs font-extrabold text-terracotta group-hover:underline">
              {t.schedule.browseOffer} →
            </span>
          </button>

          {/* Sat & Sun: Bechamel & Hawawshi */}
          <button
            type="button"
            id="schedule-card-bechamel"
            onClick={() => handleSelectCategory("bechamel")}
            className="text-start group p-5 rounded-2xl bg-surface border border-border-warm hover:border-olive/50 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-olive-soft text-olive flex items-center justify-center mb-4 group-hover:bg-olive group-hover:text-cream transition-colors">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-olive">
                {t.schedule.satSunTitle}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                {t.schedule.satSunDesc}
              </p>
            </div>
            <span className="mt-4 inline-block text-xs font-extrabold text-terracotta group-hover:underline">
              {t.schedule.browseOffer} →
            </span>
          </button>

          {/* Tue & Wed: Mahshi */}
          <button
            type="button"
            id="schedule-card-mahshi"
            onClick={() => handleSelectCategory("mahshi")}
            className="text-start group p-5 rounded-2xl bg-surface border border-border-warm hover:border-terracotta/50 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center mb-4 group-hover:bg-terracotta group-hover:text-cream transition-colors">
                <CalendarDays className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-terracotta">
                {t.schedule.tueWedTitle}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                {t.schedule.tueWedDesc}
              </p>
            </div>
            <span className="mt-4 inline-block text-xs font-extrabold text-olive group-hover:underline">
              {t.schedule.browseOffer} →
            </span>
          </button>

          {/* Thu & Fri: Koshari */}
          <button
            type="button"
            id="schedule-card-koshari"
            onClick={() => handleSelectCategory("koshari")}
            className="text-start group p-5 rounded-2xl bg-surface border border-border-warm hover:border-terracotta/50 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center mb-4 group-hover:bg-terracotta group-hover:text-cream transition-colors">
                <Soup className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-terracotta">
                {t.schedule.thuFriTitle}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                {t.schedule.thuFriDesc}
              </p>
            </div>
            <span className="mt-4 inline-block text-xs font-extrabold text-olive group-hover:underline">
              {t.schedule.browseOffer} →
            </span>
          </button>

          {/* All Week Desserts & Bakery */}
          <button
            type="button"
            id="schedule-card-desserts"
            onClick={() => handleSelectCategory("desserts")}
            className="text-start group p-5 rounded-2xl bg-surface border border-border-warm hover:border-gold/70 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-gold-soft text-gold-deep flex items-center justify-center mb-4 group-hover:bg-gold group-hover:text-ink transition-colors">
                <CakeSlice className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-olive">
                {t.schedule.allWeekTitle}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                {t.schedule.allWeekDesc}
              </p>
            </div>
            <span className="mt-4 inline-block text-xs font-extrabold text-terracotta group-hover:underline">
              {t.schedule.browseOffer} →
            </span>
          </button>

          {/* Catering 48h */}
          <a
            href="#catering"
            id="schedule-card-catering"
            className="text-start group p-5 rounded-2xl bg-olive text-cream border border-olive-deep shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-cream/15 text-gold flex items-center justify-center mb-4">
                <PartyPopper className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-gold">
                {t.schedule.cateringTitle}
              </h3>
              <p className="mt-1.5 text-sm text-cream/85 leading-relaxed">
                {t.schedule.cateringDesc}
              </p>
            </div>
            <span className="mt-4 inline-block text-xs font-extrabold text-gold group-hover:underline">
              {t.hero.ctaCatering} →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

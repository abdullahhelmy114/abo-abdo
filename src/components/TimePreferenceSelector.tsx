"use client";

import React from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { useKitchen } from "@/context/KitchenContext";
import {
  formatTimePreference,
  formatTimeSlot,
  getNextValidEndTime,
  isTimePreferenceValid,
  TIME_SLOT_OPTIONS,
} from "@/lib/booking";
import { PickupTimeMode, PickupTimePreference } from "@/types/kitchen";

const QUICK_EXACT_TIMES = ["13:00", "15:00", "17:00", "19:00", "21:00"];
const QUICK_TIME_RANGES: { from: string; to: string }[] = [
  { from: "12:00", to: "14:00" },
  { from: "14:00", to: "16:00" },
  { from: "16:00", to: "18:00" },
  { from: "18:00", to: "20:00" },
  { from: "20:00", to: "22:00" },
];

interface TimePreferenceSelectorProps {
  value: PickupTimePreference;
  onChange: (next: PickupTimePreference) => void;
  idPrefix?: string;
}

export function TimePreferenceSelector({
  value,
  onChange,
  idPrefix = "order-time",
}: TimePreferenceSelectorProps) {
  const { lang, t } = useKitchen();

  const handleModeSwitch = (mode: PickupTimeMode) => {
    onChange({ ...value, mode });
  };

  const handleExactChange = (exactTime: string) => {
    onChange({ ...value, mode: "exact", exactTime });
  };

  const handleFromChange = (fromTime: string) => {
    const nextTo =
      value.toTime > fromTime ? value.toTime : getNextValidEndTime(fromTime);
    onChange({
      ...value,
      mode: "range",
      fromTime,
      toTime: nextTo,
    });
  };

  const handleToChange = (toTime: string) => {
    onChange({
      ...value,
      mode: "range",
      toTime,
    });
  };

  const fromOptions = TIME_SLOT_OPTIONS.slice(0, -1);
  const toOptions = TIME_SLOT_OPTIONS.filter((slot) => slot > value.fromTime);
  const valid = isTimePreferenceValid(value);

  return (
    <div className="pt-3 border-t border-border-warm/70 space-y-3">
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-olive shrink-0" />
        <span className="text-xs sm:text-sm font-extrabold text-ink">
          {t.timePicker.title}
        </span>
      </div>

      {/* Mode Switcher: Specific Hour vs From Hour X to Hour Y */}
      <div
        role="tablist"
        aria-label={t.timePicker.title}
        className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-parchment border border-border-warm"
      >
        <button
          type="button"
          role="tab"
          id={`${idPrefix}-mode-exact`}
          aria-selected={value.mode === "exact"}
          onClick={() => handleModeSwitch("exact")}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
            value.mode === "exact"
              ? "bg-olive text-cream shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          {t.timePicker.modeExact}
        </button>

        <button
          type="button"
          role="tab"
          id={`${idPrefix}-mode-range`}
          aria-selected={value.mode === "range"}
          onClick={() => handleModeSwitch("range")}
          className={`px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
            value.mode === "range"
              ? "bg-olive text-cream shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          {t.timePicker.modeRange}
        </button>
      </div>

      {value.mode === "exact" ? (
        <div className="space-y-2.5">
          {/* Quick Exact Hour Chips */}
          <div>
            <span className="block text-[11px] font-bold text-ink-muted mb-1.5">
              {t.timePicker.quickTimesLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_EXACT_TIMES.map((slot) => {
                const active = value.exactTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => handleExactChange(slot)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                      active
                        ? "bg-olive text-cream border-olive shadow-2xs"
                        : "bg-cream text-ink border-border-warm hover:bg-parchment"
                    }`}
                  >
                    {formatTimeSlot(slot, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full 30-Minute Time Dropdown (text-base on mobile prevents iOS zoom) */}
          <div>
            <label
              htmlFor={`${idPrefix}-exact-select`}
              className="block text-xs font-bold text-ink mb-1"
            >
              {t.timePicker.selectExactLabel}
            </label>
            <select
              id={`${idPrefix}-exact-select`}
              value={value.exactTime}
              onChange={(e) => handleExactChange(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm font-bold text-ink focus:outline-none focus:border-olive"
            >
              {TIME_SLOT_OPTIONS.map((slot) => (
                <option key={slot} value={slot}>
                  {formatTimeSlot(slot, lang)} ({slot})
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {/* Quick Preset 2-Hour Window Chips */}
          <div>
            <span className="block text-[11px] font-bold text-ink-muted mb-1.5">
              {t.timePicker.quickTimesLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_TIME_RANGES.map((rng) => {
                const active =
                  value.fromTime === rng.from && value.toTime === rng.to;
                return (
                  <button
                    key={`${rng.from}-${rng.to}`}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        mode: "range",
                        fromTime: rng.from,
                        toTime: rng.to,
                      })
                    }
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                      active
                        ? "bg-olive text-cream border-olive shadow-2xs"
                        : "bg-cream text-ink border-border-warm hover:bg-parchment"
                    }`}
                  >
                    <span dir="ltr">
                      {rng.from} – {rng.to}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side-by-Side From Hour -> To Hour Selectors */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor={`${idPrefix}-from-select`}
                className="block text-xs font-bold text-ink mb-1"
              >
                {t.timePicker.fromHourLabel}
              </label>
              <select
                id={`${idPrefix}-from-select`}
                value={value.fromTime}
                onChange={(e) => handleFromChange(e.target.value)}
                className="w-full px-3 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm font-bold text-ink focus:outline-none focus:border-olive"
              >
                {fromOptions.map((slot) => (
                  <option key={slot} value={slot}>
                    {formatTimeSlot(slot, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-to-select`}
                className="block text-xs font-bold text-ink mb-1"
              >
                {t.timePicker.toHourLabel}
              </label>
              <select
                id={`${idPrefix}-to-select`}
                value={
                  toOptions.includes(value.toTime)
                    ? value.toTime
                    : (toOptions[0] ?? "22:30")
                }
                onChange={(e) => handleToChange(e.target.value)}
                className="w-full px-3 py-3 rounded-xl bg-cream border border-border-warm text-base sm:text-sm font-bold text-ink focus:outline-none focus:border-olive"
              >
                {toOptions.map((slot) => (
                  <option key={slot} value={slot}>
                    {formatTimeSlot(slot, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Live Selected Time Confirmation Badge */}
      {valid ? (
        <div
          id={`${idPrefix}-summary-badge`}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gold-soft/80 border border-gold/45 text-xs font-extrabold text-olive-deep"
        >
          <CheckCircle2 className="w-4 h-4 text-olive shrink-0" />
          <span>
            {t.timePicker.selectedSummaryPrefix}{" "}
            {formatTimePreference(value, lang)}
          </span>
        </div>
      ) : (
        <p className="text-xs font-bold text-terracotta">
          {t.timePicker.invalidRangeHint}
        </p>
      )}
    </div>
  );
}

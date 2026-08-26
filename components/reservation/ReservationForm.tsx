"use client";

import React, { useState } from "react";
import { reservationSchema, ReservationFormData } from "@/lib/validations";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { GuestSelector } from "./GuestSelector";
import { SeatingSelector } from "./SeatingSelector";
import { ReservationConfirmation } from "./ReservationConfirmation";
import { trackEvent } from "@/lib/analytics";
import { restaurant } from "@/data/restaurant";
import { getWhatsAppUrl } from "@/lib/constants";
import { MessageCircle, Phone, ArrowRight, Loader2, Sparkles } from "lucide-react";

export function ReservationForm() {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: "",
    phone: "",
    email: "",
    date: new Date().toISOString().split("T")[0],
    time: "07:30 PM",
    guests: 2,
    seatingArea: "any",
    occasion: "",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmationData, setConfirmationData] = useState<{
    referenceId: string;
    name: string;
    phone: string;
    email?: string;
    date: string;
    time: string;
    guests: number;
    seatingArea: string;
    occasion?: string;
    message?: string;
  } | null>(null);

  const handleChange = (
    field: keyof ReservationFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear specific error on change
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Validate using Zod
    const result = reservationSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    trackEvent("reservation_submit", {
      guests: formData.guests,
      date: formData.date,
      time: formData.time,
    });

    try {
      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit reservation");
      }

      setConfirmationData({
        referenceId: data.referenceId,
        ...formData,
      });
    } catch (err: any) {
      setSubmitError(
        "Something went wrong. Please try again or call us directly at " +
          restaurant.displayPhone
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmationData) {
    return (
      <ReservationConfirmation
        data={confirmationData}
        onReset={() => {
          setConfirmationData(null);
          setFormData({
            name: "",
            phone: "",
            email: "",
            date: new Date().toISOString().split("T")[0],
            time: "07:30 PM",
            guests: 2,
            seatingArea: "any",
            occasion: "",
            message: "",
            honeypot: "",
          });
        }}
      />
    );
  }

  return (
    <div className="bg-surface-container p-6 sm:p-10 md:p-12 border border-brass/40 shadow-2xl relative">
      <div className="mb-8 border-b border-brass/30 pb-6">
        <span className="text-xs uppercase tracking-[0.25em] text-tertiary font-sans block mb-2 font-medium">
          TABLE RESERVATION
        </span>
        <h3 className="font-serif text-3xl sm:text-4xl text-on-surface tracking-tight">
          Reserve your table at Pitara.
        </h3>
        <p className="mt-2 text-sm text-on-surface-variant font-sans font-light">
          For immediate or large group bookings (8+ guests), you can also enquire directly on WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Honeypot Spam Protection */}
        <input
          type="text"
          name="honeypot"
          value={formData.honeypot}
          onChange={(e) => handleChange("honeypot", e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Step 1: Guest Count */}
        <GuestSelector
          guests={formData.guests}
          onChange={(count) => handleChange("guests", count)}
          error={errors.guests}
        />

        {/* Step 2: Date Picker */}
        <DateSelector
          date={formData.date}
          onChange={(dateStr) => handleChange("date", dateStr)}
          error={errors.date}
        />

        {/* Step 3: Time Slot */}
        <TimeSelector
          time={formData.time}
          selectedDate={formData.date}
          onChange={(timeStr) => handleChange("time", timeStr)}
          error={errors.time}
        />

        {/* Step 4: Seating Zone */}
        <SeatingSelector
          seatingArea={formData.seatingArea}
          onChange={(area) => handleChange("seatingArea", area)}
        />

        {/* Step 5: Guest Contact Details */}
        <div className="space-y-4 pt-4 border-t border-brass/20">
          <h4 className="font-serif text-xl text-on-surface">Guest Details</h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
                Full Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className={`w-full bg-surface-container-high border px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors ${
                  errors.name ? "border-rose-500" : "border-outline-variant/40"
                }`}
              />
              {errors.name && (
                <p className="text-rose-400 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Mobile Phone */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
                Mobile Phone <span className="text-rose-400">*</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="e.g. 9820012345"
                className={`w-full bg-surface-container-high border px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors ${
                  errors.phone ? "border-rose-500" : "border-outline-variant/40"
                }`}
              />
              {errors.phone && (
                <p className="text-rose-400 text-xs mt-1">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
                Email Address <span className="text-on-surface-variant/50 text-[10px]">(Optional)</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="rahul@example.com"
                className={`w-full bg-surface-container-high border px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors ${
                  errors.email ? "border-rose-500" : "border-outline-variant/40"
                }`}
              />
              {errors.email && (
                <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Occasion */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
                Special Occasion <span className="text-on-surface-variant/50 text-[10px]">(Optional)</span>
              </label>
              <select
                value={formData.occasion}
                onChange={(e) => handleChange("occasion", e.target.value)}
                className="w-full bg-surface-container-high border border-outline-variant/40 px-4 py-3 text-xs font-sans text-on-surface focus:outline-none focus:border-tertiary transition-colors"
              >
                <option value="">Casual Dining / None</option>
                <option value="Birthday Celebration">Birthday Celebration</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Date Night">Date Night</option>
                <option value="Corporate Dinner">Corporate Dinner</option>
                <option value="Family Gathering">Family Gathering</option>
              </select>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
              Special Requests or Dietary Notes <span className="text-on-surface-variant/50 text-[10px]">(Optional)</span>
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              placeholder="e.g. Quiet corner table, Jain food options, birthday cake arrangement..."
              className="w-full bg-surface-container-high border border-outline-variant/40 px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors resize-none"
            />
          </div>
        </div>

        {/* Error Alert */}
        {submitError && (
          <div className="p-4 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-sans">
            {submitError}
          </div>
        )}

        {/* Live Selection Summary Pill */}
        <div
          className="p-4 rounded border flex flex-wrap items-center justify-between gap-2 text-xs font-sans"
          style={{
            backgroundColor: "rgba(201, 169, 110, 0.05)",
            borderColor: "rgba(201, 169, 110, 0.25)",
          }}
        >
          <span className="text-[11px] text-[#c9a96e] uppercase tracking-wider font-medium">
            Booking Summary:
          </span>
          <span className="text-[#ede8dd] font-serif text-sm">
            {formData.guests} {formData.guests === 1 ? "Guest" : "Guests"} &nbsp;·&nbsp; {formData.date} &nbsp;·&nbsp; {formData.time} &nbsp;·&nbsp; <span className="capitalize">{formData.seatingArea} area</span>
          </span>
        </div>

        {/* Submit & WhatsApp Alternates */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-cream w-full sm:w-auto justify-center disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-espresso" />
                <span>Submitting Request...</span>
              </>
            ) : (
              <>
                <span>Confirm Table Request</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>

          <a
            href={getWhatsAppUrl(
              `Hi Ooh Pitara, I'd like to book a table for ${formData.guests} guests on ${formData.date} at ${formData.time} (${formData.seatingArea === "any" ? "Any Seating" : formData.seatingArea + " area"}).${formData.name ? ` Name: ${formData.name}.` : ""}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "reservation_form" })}
            className="btn-whatsapp w-full sm:w-auto justify-center"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Book Instantly on WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}

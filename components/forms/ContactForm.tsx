"use client";

import React, { useState } from "react";
import { contactSchema, ContactFormData } from "@/lib/validations";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    subject: "General Inquiry",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    setErrorMessage(null);

    const result = contactSchema.safeParse(formData);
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

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit message");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setErrorMessage(
        "Something went wrong. Please try again or call us directly at " +
          restaurant.displayPhone
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-surface-container p-8 md:p-12 border border-brass/50 text-center">
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-tertiary/10 border border-tertiary text-tertiary mb-6">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-serif text-3xl text-on-surface mb-3">
          Message Received.
        </h3>
        <p className="text-sm text-on-surface-variant font-sans max-w-md mx-auto mb-6">
          Thank you, <strong className="text-on-surface">{formData.name}</strong>. Our team will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setIsSuccess(false);
            setFormData({
              name: "",
              phone: "",
              email: "",
              subject: "General Inquiry",
              message: "",
              honeypot: "",
            });
          }}
          className="text-xs font-sans uppercase tracking-widest text-tertiary border-b border-brass/50 pb-1"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={(e) => handleChange("honeypot", e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
            Your Name <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="e.g. Priya Sharma"
            className={`w-full bg-surface-container-high border px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors ${
              errors.name ? "border-rose-500" : "border-outline-variant/40"
            }`}
          />
          {errors.name && (
            <p className="text-rose-400 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
            Mobile Number <span className="text-rose-400">*</span>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Email */}
        <div>
          <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
            Email Address <span className="text-rose-400">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="priya@example.com"
            className={`w-full bg-surface-container-high border px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors ${
              errors.email ? "border-rose-500" : "border-outline-variant/40"
            }`}
          />
          {errors.email && (
            <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
            Subject
          </label>
          <select
            value={formData.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            className="w-full bg-surface-container-high border border-outline-variant/40 px-4 py-3 text-xs font-sans text-on-surface focus:outline-none focus:border-tertiary transition-colors"
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="Private Event Booking">Private Event Booking</option>
            <option value="Catering Query">Catering Query</option>
            <option value="Feedback & Press">Feedback &amp; Press</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-sans uppercase tracking-widest text-on-surface mb-2">
          Your Message <span className="text-rose-400">*</span>
        </label>
        <textarea
          rows={5}
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us what you have in mind..."
          className={`w-full bg-surface-container-high border px-4 py-3 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-tertiary transition-colors resize-none ${
            errors.message ? "border-rose-500" : "border-outline-variant/40"
          }`}
        />
        {errors.message && (
          <p className="text-rose-400 text-xs mt-1">{errors.message}</p>
        )}
      </div>

      {errorMessage && (
        <div className="p-4 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-sans">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-secondary-container text-on-surface hover:bg-secondary hover:text-on-secondary px-10 py-4 text-xs font-sans uppercase tracking-[0.2em] font-medium transition-all duration-300 border border-secondary/40 disabled:opacity-50 active:scale-95"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-tertiary" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <span>Submit Message</span>
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

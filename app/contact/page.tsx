import React from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { restaurant } from "@/data/restaurant";
import { getWhatsAppUrl } from "@/lib/constants";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  HelpCircle,
  Car,
} from "lucide-react";

export const metadata = {
  title: "Contact & Location | Sanpada, Navi Mumbai",
  description:
    "Get in touch with Ooh Pitara Bar & Kitchen in Sanpada, Navi Mumbai. Find our address, operating hours, direct phone, WhatsApp reservation line, and directions.",
};

export default function ContactPage() {
  const faqs = [
    {
      q: "Do you have valet parking available?",
      a: "Yes, dedicated valet parking is available right at our entrance for all dining guests.",
    },
    {
      q: "Are reservations mandatory?",
      a: "While walk-ins are always welcomed, we strongly recommend reserving a table for weekend evenings and live music nights to guarantee seating.",
    },
    {
      q: "Is the terrace open during monsoon/rain?",
      a: "Our terrace lounge has weather-proof covered sections so you can enjoy the rain and evening breeze comfortably.",
    },
    {
      q: "Do you offer vegetarian and Jain food options?",
      a: "Yes! We have an extensive range of gourmet vegetarian dishes and can customize select preparations for Jain preferences upon request.",
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 border-b border-brass/30 pb-8 max-w-3xl">
          <div className="inline-flex items-center space-x-2 text-tertiary text-xs uppercase tracking-[0.25em] font-sans border border-brass/50 px-3.5 py-1.5 mb-4 bg-tertiary/5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight mb-4">
            Find us in Sanpada.
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant font-sans font-light leading-relaxed">
            Whether you&apos;re planning a dinner, inquiring about private party bookings, or looking for directions, our team is always here to assist.
          </p>
        </div>

        {/* 2-Column Grid: Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left Column: Direct Info & Quick CTAs */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick WhatsApp & Call Buttons */}
            <div className="p-6 bg-surface-container border border-brass/40 space-y-4">
              <span className="text-xs font-sans uppercase tracking-widest text-secondary block font-medium">
                INSTANT ASSISTANCE
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp justify-center py-3.5 px-4"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${restaurant.phone}`}
                  className="flex items-center justify-center space-x-2 border border-brass/50 text-on-surface hover:bg-tertiary hover:text-surface-container-lowest py-3.5 px-4 text-xs font-sans uppercase tracking-wider transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

            {/* Address & Hours Cards */}
            <div className="space-y-6 text-sm font-sans">
              {/* Address */}
              <div className="flex items-start space-x-4 p-5 bg-surface-container border border-outline-variant/30">
                <MapPin className="h-5 w-5 text-tertiary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-lg text-on-surface mb-1">
                    Address
                  </h4>
                  <p className="text-on-surface-variant text-xs leading-relaxed mb-3">
                    {restaurant.fullAddress}
                  </p>
                  <span className="text-xs text-secondary block mb-3">
                    Landmark: {restaurant.landmark}
                  </span>
                  <a
                    href={restaurant.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-tertiary hover:text-on-surface uppercase tracking-wider border-b border-brass pb-0.5"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4 p-5 bg-surface-container border border-outline-variant/30">
                <Clock className="h-5 w-5 text-tertiary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-lg text-on-surface mb-1">
                    Hours of Operation
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    <strong className="text-on-surface">Tuesday – Sunday:</strong>{" "}
                    5:00 PM – 1:30 AM
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    <strong className="text-on-surface">Weekend Brunches:</strong>{" "}
                    12:30 PM – 4:00 PM
                  </p>
                  <p className="text-[11px] text-tertiary/70 mt-1">
                    *Closed on Mondays
                  </p>
                </div>
              </div>

              {/* Parking & Services */}
              <div className="flex items-start space-x-4 p-5 bg-surface-container border border-outline-variant/30">
                <Car className="h-5 w-5 text-tertiary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-lg text-on-surface mb-1">
                    Valet &amp; Amenities
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    Complimentary valet parking, elevator access, smoking terrace zone, and air-conditioned indoor dining.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-surface-container p-8 md:p-10 border border-brass/40 shadow-2xl">
            <h3 className="font-serif text-2xl sm:text-3xl text-on-surface mb-2">
              Send us an inquiry
            </h3>
            <p className="text-xs text-on-surface-variant font-sans mb-8">
              Fill in your details below and our team will get back to you promptly.
            </p>
            <ContactForm />
          </div>
        </div>

        {/* High Performance Static Map Preview Banner (Rule 24) */}
        <div className="mb-20 bg-surface-container border border-brass/40 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-12 rounded-full bg-tertiary/10 border border-brass/50 flex items-center justify-center text-tertiary shrink-0">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-serif text-xl text-on-surface">
                Navigating to Ooh Pitara
              </h4>
              <p className="text-xs text-on-surface-variant font-sans">
                Located near Palm Beach Road Junction, Sector 19D, Sanpada, Navi Mumbai
              </p>
            </div>
          </div>

          <a
            href={restaurant.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center space-x-2 bg-tertiary text-surface-container-lowest hover:bg-tertiary-fixed px-8 py-3.5 text-xs font-sans uppercase tracking-widest font-medium transition-all duration-300"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-secondary font-sans block mb-2">
              NEED ASSISTANCE?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-on-surface tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-surface-container p-6 border border-brass/30"
              >
                <h4 className="font-serif text-lg text-on-surface mb-2 flex items-start space-x-2">
                  <HelpCircle className="h-4 w-4 text-tertiary shrink-0 mt-1" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-on-surface-variant font-sans font-light leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { X, MessageCircle } from "lucide-react";
import { NAV_LINKS, getWhatsAppUrl } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col"
          style={{ backgroundColor: "#0a0906" }}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between px-6 py-6"
            style={{ borderBottom: "1px solid rgba(228,194,134,0.08)" }}
          >
            <Link
              href="/"
              onClick={onClose}
              className="font-serif text-[20px] tracking-[0.12em] text-[#e9e2d4]"
              style={{ fontWeight: 300 }}
            >
              OOH PITARA
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              style={{ color: "rgba(233,226,212,0.55)" }}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 flex flex-col justify-center px-8 gap-8">
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: "easeOut" }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-serif text-[clamp(28px,6vw,42px)] text-[#e9e2d4] tracking-[-0.01em] transition-colors duration-200 hover:text-[#e4c286]"
                  style={{ fontWeight: 400, fontStyle: "italic" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Bottom actions */}
          <div
            className="px-8 py-8 flex flex-col gap-4"
            style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }}
          >
            <Link
              href="/reservations"
              onClick={onClose}
              className="btn-cream justify-center text-center"
            >
              Reserve a Table
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp justify-center text-center"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

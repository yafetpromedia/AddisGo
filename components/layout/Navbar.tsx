"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { AddisGoIcon } from "@/components/ui/AddisGoIcon";
import { FlatIcon } from "@/components/ui/FlatIcon";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#finder", label: "Routes" },
  { href: "#features", label: "Features" },
  { href: "#map", label: "Map" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "glass-card border-b border-white/5 bg-near-black/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="container-app flex items-center justify-between py-3 sm:py-4">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <AddisGoIcon size={32} className="sm:h-9 sm:w-9" />
            <span className="font-heading text-lg font-bold tracking-tight sm:text-xl">
              Addis<span className="text-taxi-yellow">Go</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 transition-colors hover:text-taxi-yellow"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="#download" className="btn-primary hidden px-5 py-2.5 sm:inline-flex">
              Download App
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex rounded-xl border border-white/10 p-2.5 text-white/80 lg:hidden"
            >
              <FlatIcon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-0 z-40 bg-near-black/95 pt-20 backdrop-blur-xl lg:hidden"
          >
            <div className="container-app flex flex-col gap-2 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl border border-white/5 bg-white/5 px-5 py-4 text-lg font-medium text-white/90"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#download"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-4 w-full py-4"
              >
                Download App
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

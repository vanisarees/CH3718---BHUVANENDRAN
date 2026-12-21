"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business } from "@/data/business";
import { navLinks } from "@/data/navigation";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const onHome = pathname === "/";

  const isActive = (l: (typeof navLinks)[number]) =>
    onHome ? "section" in l && l.section === activeSection : l.href === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // On the home page, highlight the section currently in view.
  useEffect(() => {
    if (!onHome) return;
    const sections = navLinks
      .map((l) => ("section" in l ? document.getElementById(l.section) : null))
      .filter((el): el is HTMLElement => !!el);
    // The section crossing the middle of the viewport is "current"; none if
    // the middle falls on a section that has no nav link (e.g. the gallery preview).
    const update = () => {
      const mid = window.innerHeight / 2;
      const hit = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      setActiveSection(hit?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  // Lock scroll and allow Esc while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid
          ? "bg-ivory/95 shadow-[0_1px_0_rgba(100,21,47,0.12)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-page flex h-[4.5rem] items-center justify-between gap-6" aria-label="Main">
        <Link href="/#home" className="shrink-0" aria-label="Vani Sarees — home">
          <Logo tone={solid ? "dark" : "light"} />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const current = isActive(l);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current ? (onHome ? "true" : "page") : undefined}
                  className={`group relative px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-300 ${
                    solid
                      ? current
                        ? "text-maroon"
                        : "text-ink-soft hover:text-maroon"
                      : current
                        ? "text-ivory"
                        : "text-ivory/75 hover:text-ivory"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-silk ${
                      current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className={`hidden items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 sm:inline-flex ${
              solid
                ? "bg-maroon text-ivory hover:bg-burgundy"
                : "border border-gold/70 text-ivory hover:bg-gold hover:text-maroon-deep"
            }`}
          >
            Enquire Now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
              solid ? "text-maroon hover:bg-beige" : "text-ivory hover:bg-white/10"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-maroon/10 bg-ivory lg:hidden"
          >
            <ul className="container-page flex flex-col py-6">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.05 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between border-b border-maroon/10 py-4 font-serif text-3xl ${
                      isActive(l) ? "text-maroon" : "text-ink"
                    }`}
                  >
                    {l.label}
                    {isActive(l) && <span className="h-1.5 w-1.5 rotate-45 bg-gold" />}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-page flex flex-col gap-3 pb-10">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center rounded-full bg-maroon font-semibold text-ivory"
              >
                Enquire Now
              </Link>
              <a
                href={`tel:${business.phones[0].tel}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-maroon/25 font-semibold text-maroon"
              >
                <Phone className="h-4 w-4" /> {business.phones[0].display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

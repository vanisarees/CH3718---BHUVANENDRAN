"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import { collections } from "@/data/collections";
import { colourFamilies, products } from "@/data/products";
import ProductCard from "./ProductCard";
import ProductLightbox from "./ProductLightbox";

type Filter = { kind: "all" } | { kind: "colour"; id: string } | { kind: "category"; id: string };

export default function SareeGallery() {
  const [filter, setFilter] = useState<Filter>({ kind: "all" });
  const [lightbox, setLightbox] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Collection filters appear only once products are tagged with that collection.
  const categoryFilters = useMemo(
    () => collections.filter((c) => products.some((p) => p.category === c.id)),
    [],
  );
  const colourFilters = useMemo(
    () => colourFamilies.filter((c) => products.some((p) => p.colour === c.id)),
    [],
  );

  const filtered = useMemo(() => {
    if (filter.kind === "colour") return products.filter((p) => p.colour === filter.id);
    if (filter.kind === "category") return products.filter((p) => p.category === filter.id);
    return products;
  }, [filter]);

  const isActive = (f: Filter) =>
    f.kind === filter.kind && (f.kind === "all" || (filter.kind !== "all" && f.id === filter.id));

  const choose = (f: Filter) => {
    setFilter(f);
    setLightbox(null);
  };

  const close = useCallback(() => {
    setLightbox(null);
    triggerRef.current?.focus();
  }, []);

  const chip = (f: Filter, label: string, count: number, swatch?: string) => {
    const active = isActive(f);
    return (
      <button
        key={label}
        type="button"
        onClick={() => choose(f)}
        aria-pressed={active}
        className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${
          active
            ? "border-maroon bg-maroon text-ivory"
            : "border-maroon/20 bg-white/70 text-ink hover:border-maroon/60"
        }`}
      >
        {swatch && (
          <span
            className="h-3 w-3 rounded-full ring-1 ring-black/10"
            style={{ backgroundColor: swatch }}
            aria-hidden="true"
          />
        )}
        {label}
        <span className={`text-xs ${active ? "text-ivory/70" : "text-ink-soft/70"}`}>{count}</span>
      </button>
    );
  };

  return (
    <section aria-label="Saree designs" className="bg-beige/50 py-16 sm:py-24">
      <div className="container-page">

        <div
          role="group"
          aria-label="Filter designs"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {chip({ kind: "all" }, "All designs", products.length)}
          {categoryFilters.map((c) =>
            chip(
              { kind: "category", id: c.id },
              c.name,
              products.filter((p) => p.category === c.id).length,
            ),
          )}
          {colourFilters.map((c) =>
            chip(
              { kind: "colour", id: c.id },
              c.label,
              products.filter((p) => p.colour === c.id).length,
              c.swatch,
            ),
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {filtered.length} designs
        </p>

        <motion.ul layout className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard
                  product={p}
                  eager={i < 4}
                  collectionName={collections.find((c) => c.id === p.category)?.name}
                  onOpen={(el) => {
                    triggerRef.current = el;
                    setLightbox(i);
                  }}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

      </div>

      <ProductLightbox
        items={filtered}
        index={lightbox}
        onClose={close}
        onIndexChange={setLightbox}
      />
    </section>
  );
}

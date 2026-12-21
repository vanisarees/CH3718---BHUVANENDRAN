"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { business } from "@/data/business";
import type { Product } from "@/data/products";
import { productEnquiry } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

type Props = {
  items: Product[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
};

export default function ProductLightbox({ items, index, onClose, onIndexChange }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && items[index] !== undefined;
  const product = open ? items[index] : null;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        // Keep focus inside the dialog.
        const f = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <AnimatePresence>
      {product && index !== null && (
        <motion.div
          key="lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Saree design D.No ${product.code}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[70] flex flex-col bg-[#1c0a10]/95 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex items-center justify-between px-4 py-3 text-ivory sm:px-6">
            <p className="text-sm text-ivory/70" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full text-ivory transition-colors hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 flex-col items-center gap-6 px-4 pb-6 sm:px-16 lg:flex-row lg:justify-center lg:gap-12 lg:pb-10"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="relative min-h-0 w-full flex-1 cursor-grab touch-pan-y active:cursor-grabbing lg:h-full lg:max-w-[min(56vw,640px)]"
              >
                <Image
                  src={product.image}
                  alt={`Saree design D.No ${product.code}, shown on a model with contrast blouse`}
                  fill
                  quality={85}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="pointer-events-none select-none object-contain"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            <div className="w-full max-w-sm shrink-0 text-center text-ivory lg:text-left">
              <p className="eyebrow text-gold-soft">{business.catalogueTitle}</p>
              <h3 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">D.No {product.code}</h3>
              <p className="mt-3 text-ivory/70">Shown with contrast blouse.</p>
              <a
                href={productEnquiry(product.code)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 font-semibold text-maroon-deep transition-colors hover:bg-gold-soft sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Enquire about this design
              </a>
            </div>

            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-maroon sm:grid lg:left-6"
              aria-label="Previous design"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-maroon sm:grid lg:right-6"
              aria-label="Next design"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile prev/next */}
          <div className="flex items-center justify-center gap-4 pb-6 sm:hidden">
            <button
              type="button"
              onClick={() => go(-1)}
              className="grid h-12 w-12 place-items-center rounded-full border border-ivory/25 text-ivory"
              aria-label="Previous design"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="grid h-12 w-12 place-items-center rounded-full border border-ivory/25 text-ivory"
              aria-label="Next design"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

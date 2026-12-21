"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";
import { products } from "@/data/products";
import Ornament from "./Ornament";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-maroon text-ivory"
    >
      {/* Soft tonal depth behind the content */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,#8a2448_0%,transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#c5a15b_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className="container-page grid min-h-[100svh] items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-32">
        <div className="max-w-xl">
          <motion.p {...fade(0.1)} className="eyebrow text-gold-soft">
            {business.catalogueTitle}
          </motion.p>

          <motion.p
            {...fade(0.2)}
            className="mt-6 font-serif text-[clamp(3.25rem,9vw,6.5rem)] font-semibold leading-[0.9] tracking-tight text-ivory"
          >
            Vani Sarees
          </motion.p>
          <motion.div {...fade(0.3)}>
            <Ornament className="mt-6 text-gold" />
          </motion.div>

          <motion.h1
            {...fade(0.35)}
            id="hero-title"
            className="mt-6 font-serif text-3xl italic leading-tight text-gold-soft text-balance sm:text-4xl"
          >
            Tradition Woven Into Every Thread.
          </motion.h1>

          <motion.p {...fade(0.45)} className="mt-5 max-w-md text-base leading-relaxed text-ivory/80 sm:text-lg">
            Discover the timeless beauty of traditional sarees, thoughtfully curated to celebrate
            elegance, craftsmanship and heritage.
          </motion.p>

          <motion.div {...fade(0.55)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/gallery"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gold px-7 font-semibold text-maroon-deep transition-colors duration-300 hover:bg-gold-soft"
            >
              Explore Collections
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="#contact"
              className="inline-flex h-13 items-center justify-center rounded-full border border-ivory/35 px-7 font-semibold text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-maroon"
            >
              Contact Us
            </a>
          </motion.div>

          <motion.dl
            {...fade(0.65)}
            className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-ivory/15 pt-6 text-sm"
          >
            <div>
              <dt className="text-ivory/60">Current catalogue</dt>
              <dd className="mt-1 font-serif text-2xl text-ivory">{products.length} designs</dd>
            </div>
            <div>
              <dt className="text-ivory/60">Find us in</dt>
              <dd className="mt-1 flex items-center gap-1.5 font-serif text-2xl text-ivory">
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                Chinnalapatti
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[30rem] lg:max-w-none"
        >
          {/* Temple-arch frame, echoing the arches in the catalogue photography */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-t-[999px] border border-gold/45 sm:-inset-4"
          />
          <div className="relative aspect-[1000/1170] overflow-hidden rounded-t-[999px] bg-maroon-deep">
            <Image
              src="/images/hero-cover.webp"
              alt="Model wearing a violet saree with white floral motifs"
              fill
              preload
              quality={85}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-maroon-deep/70 to-transparent" />
          </div>
        </motion.div>
      </div>

      <div className="zari-rule absolute inset-x-0 bottom-0 opacity-70" aria-hidden="true" />
    </section>
  );
}

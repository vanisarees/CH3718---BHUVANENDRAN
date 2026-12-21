import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Ornament from "@/components/Ornament";
import Reveal from "@/components/Reveal";
import SareeGallery from "@/components/SareeGallery";
import { business } from "@/data/business";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Saree Gallery",
  description: `Browse all ${products.length} designs from the Vani Sarees ${business.catalogueTitle} catalogue. Filter by colour and enquire about any design number on WhatsApp.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-maroon-deep text-ivory">
        <Image
          src="/images/detail-5026.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-maroon-deep via-maroon-deep/85 to-maroon-deep/40" />
        <div className="container-page pb-16 pt-32 sm:pb-20 sm:pt-40">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-sm text-ivory/60">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-gold-soft">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ivory/90">
                  Gallery
                </li>
              </ol>
            </nav>
            <p className="eyebrow mt-8 text-gold-soft">Saree Gallery</p>
            <h1 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
              {business.catalogueTitle}
            </h1>
            <Ornament className="mt-6 text-gold" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              Explore all {products.length} designs. Tap a saree to view it larger, or enquire about a
              design number on WhatsApp.
            </p>
          </Reveal>
        </div>
        <div className="zari-rule absolute inset-x-0 bottom-0 opacity-70" aria-hidden="true" />
      </header>
      <SareeGallery />
    </>
  );
}

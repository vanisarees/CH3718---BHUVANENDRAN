"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { productEnquiry } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

type Props = {
  product: Product;
  collectionName?: string;
  onOpen: (trigger: HTMLElement) => void;
  eager?: boolean;
};

export default function ProductCard({ product, collectionName, onOpen, eager }: Props) {
  return (
    <article className="group flex h-full flex-col bg-white shadow-[0_1px_0_rgba(100,21,47,0.08)]">
      <button
        type="button"
        onClick={(e) => onOpen(e.currentTarget)}
        className="relative block aspect-[5/7] w-full overflow-hidden bg-beige"
        aria-label={`View saree design D.No ${product.code} larger`}
      >
        <Image
          src={product.image}
          alt={`Saree design D.No ${product.code}, shown on a model with contrast blouse`}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
          className="object-cover object-top transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-maroon-deep/0 transition-colors duration-500 group-hover:bg-maroon-deep/20" />
        <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-maroon opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <Expand className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            {collectionName ?? "Uniform Saree"}
          </p>
          <h3 className="mt-0.5 font-serif text-2xl font-semibold text-maroon">D.No {product.code}</h3>
        </div>
        <a
          href={productEnquiry(product.code)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-maroon/25 px-4 text-sm font-semibold text-maroon transition-colors hover:border-maroon hover:bg-maroon hover:text-ivory"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Enquire
          <span className="sr-only"> about D.No {product.code} on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

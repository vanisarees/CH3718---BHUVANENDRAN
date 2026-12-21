import { ArrowRight, ArrowUpRight, Gem, Layers, MessageCircleHeart, Palette } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { collectionEnquiry } from "@/lib/whatsapp";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const services = [
  {
    icon: Gem,
    title: "Quality Sarees",
    text: "Sarees selected with attention to colour, finish and detail.",
  },
  {
    icon: Palette,
    title: "Traditional Designs",
    text: "Classic checks, contrast borders and graceful floral motifs.",
  },
  {
    icon: Layers,
    title: "Exclusive Collections",
    text: "Coordinated catalogues with a design number for every saree.",
  },
  {
    icon: MessageCircleHeart,
    title: "Personalised Assistance",
    text: "Call or WhatsApp us for help choosing designs, colours and blouse combinations.",
  },
];

const featured = ["5021", "5025", "5014"];

export default function Services() {
  const featuredProducts = featured
    .map((code) => products.find((p) => p.id === code))
    .filter((p) => p !== undefined);

  return (
    <section id="products" aria-labelledby="products-title" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="products-title"
          eyebrow="Products & Services"
          title="Our sarees, and how we help"
          intro="Explore our current catalogue and collections, and let us help you choose with confidence."
        />

        {/* Catalogue spotlight */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal className="grid grid-cols-3 items-end gap-3 sm:gap-4">
            {featuredProducts.map((p, i) => (
              <Link
                key={p.id}
                href="/gallery"
                className={`group relative block overflow-hidden ${i === 1 ? "aspect-[3/4.6]" : "aspect-[3/4]"}`}
              >
                <Image
                  src={p.image}
                  alt={`Saree design D.No ${p.code}`}
                  fill
                  sizes="(min-width: 1024px) 18vw, 32vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-silk group-hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 bg-ivory/95 px-2 py-1 text-[0.7rem] font-semibold tracking-wide text-maroon">
                  D.No {p.code}
                </span>
              </Link>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-burgundy">Current Catalogue</p>
            <h3 className="mt-4 font-serif text-4xl font-medium leading-tight text-maroon sm:text-5xl">
              {business.catalogueTitle}
            </h3>
            <ul className="mt-6 space-y-3 text-ink-soft">
              {[
                `${products.length} designs, each with its own design number`,
                "A contrast blouse shown with every design",
                "A wide palette — from teal and emerald to magenta, mustard and violet",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/gallery"
              className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-7 font-semibold text-ivory transition-colors hover:bg-burgundy"
            >
              Browse the catalogue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Collections list */}
        <div className="mt-24">
          <Reveal>
            <h3 className="font-serif text-3xl font-medium text-maroon sm:text-4xl">Our Saree Collections</h3>
          </Reveal>
          <ul className="mt-8 divide-y divide-maroon/12 border-y border-maroon/12">
            {collections.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.06}>
                <a
                  href={collectionEnquiry(c.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-7 transition-colors sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-8"
                >
                  <span className="font-serif text-2xl italic text-gold">0{i + 1}</span>
                  <span>
                    <span className="block font-serif text-3xl text-maroon transition-colors group-hover:text-burgundy">
                      {c.name}
                    </span>
                    <span className="mt-1 block max-w-2xl text-ink-soft">{c.description}</span>
                  </span>
                  <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-burgundy sm:mt-0">
                    Enquire on WhatsApp
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="mt-24">
          <Reveal className="text-center">
            <h3 className="font-serif text-3xl font-medium text-maroon sm:text-4xl">Our Services</h3>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 0.08}
                className="group border-t-2 border-gold/70 bg-white/60 p-7 transition-colors duration-500 hover:bg-white"
              >
                <s.icon className="h-7 w-7 text-burgundy" strokeWidth={1.5} aria-hidden="true" />
                <h4 className="mt-5 font-serif text-2xl font-semibold text-maroon">{s.title}</h4>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-maroon px-7 font-semibold text-maroon transition-colors hover:bg-maroon hover:text-ivory"
            >
              Explore Our Collections
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

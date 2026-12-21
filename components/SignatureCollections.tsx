import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { collections } from "@/data/collections";
import { collectionEnquiry } from "@/lib/whatsapp";
import CollectionPattern from "./CollectionPattern";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function SignatureCollections() {
  return (
    <section aria-labelledby="collections-title" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="collections-title"
          eyebrow="Signature Collections"
          title="Sarees for every celebration"
          intro="Three traditions we love, each with its own character — ask us for the latest designs in any collection."
        />

        <ul className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {collections.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.12}>
              <a
                href={collectionEnquiry(c.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-maroon text-ivory md:aspect-[3/4.4]"
              >
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-105"
                  />
                ) : (
                  <CollectionPattern
                    pattern={c.pattern}
                    className="absolute inset-0 h-full w-full opacity-60 transition-transform duration-[1.6s] ease-silk group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-maroon-deep/70 to-maroon-deep/5" />
                <div className="absolute inset-3 border border-gold/0 transition-colors duration-700 group-hover:border-gold/60" />

                <span className="absolute left-7 top-6 font-serif text-6xl italic leading-none text-gold/80">
                  0{i + 1}
                </span>

                <div className="relative p-7 sm:p-8">
                  <p className="eyebrow text-gold-soft">{c.short}</p>
                  <h3 className="mt-3 font-serif text-3xl font-medium sm:text-[2.1rem]">{c.name}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/80">{c.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-soft">
                    Explore Collection
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="sr-only"> — opens a WhatsApp enquiry in a new tab</span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

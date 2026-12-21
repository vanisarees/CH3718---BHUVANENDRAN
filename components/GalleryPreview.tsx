import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const previewIds = ["5001", "5007", "5023", "5026"];

/** Home-page teaser for the full gallery at /gallery. */
export default function GalleryPreview() {
  const preview = previewIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  return (
    <section aria-labelledby="gallery-preview-title" className="bg-beige/50 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="gallery-preview-title"
          eyebrow="Saree Gallery"
          title="A glimpse of the catalogue"
          intro={`Browse all ${products.length} designs from our Exclusive Uniform Sarees catalogue in the gallery, filter by colour, and enquire about any design number.`}
        />
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {preview.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.08}>
              <Link href="/gallery" className="group block">
                <span className="relative block aspect-[5/7] overflow-hidden bg-beige">
                  <Image
                    src={p.image}
                    alt={`Saree design D.No ${p.code}`}
                    fill
                    sizes="(min-width: 1024px) 24vw, 48vw"
                    className="object-cover object-top transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-3 block font-serif text-xl font-semibold text-maroon">D.No {p.code}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className="group inline-flex h-13 items-center gap-2 rounded-full bg-maroon px-8 font-semibold text-ivory transition-colors hover:bg-burgundy"
          >
            View the full gallery
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

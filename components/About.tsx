import { Award, BadgeCheck, HeartHandshake, Sparkles } from "lucide-react";
import Image from "next/image";
import { business } from "@/data/business";
import Ornament from "./Ornament";
import Reveal from "./Reveal";

const values = [
  {
    icon: BadgeCheck,
    title: "Authenticity",
    text: "Honest, traditional designs presented exactly as they are — what you see is what you receive.",
  },
  {
    icon: Award,
    title: "Quality",
    text: "Every saree is chosen with attention to colour, finish and the small details that matter.",
  },
  {
    icon: Sparkles,
    title: "Craftsmanship",
    text: "We celebrate the skill behind each border, motif and pallu, and the heritage it carries.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    text: "Personal, patient help until you find the saree that feels just right.",
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      {/* Banner */}
      <div className="relative isolate overflow-hidden bg-maroon-deep text-ivory">
        <Image
          src="/images/detail-5023.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-maroon-deep via-maroon-deep/85 to-maroon-deep/30" />
        <div className="container-page py-20 sm:py-28">
          <Reveal>
            <p className="eyebrow text-gold-soft">About Us</p>
            <h2
              id="about-title"
              className="mt-4 max-w-2xl font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl"
            >
              The story behind <span className="italic text-gold-soft">Vani Sarees</span>
            </h2>
            <Ornament className="mt-6 text-gold" />
          </Reveal>
        </div>
        <div className="zari-rule absolute inset-x-0 bottom-0 opacity-70" aria-hidden="true" />
      </div>

      {/* Story */}
      <div className="container-page grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="grid grid-cols-[1.15fr_0.85fr] gap-4">
            <div className="relative row-span-2 aspect-[492/548] h-full overflow-hidden rounded-t-[999px]">
              <Image
                src="/images/cover-inset.webp"
                alt="Model in an orange saree with printed motifs and a green blouse"
                fill
                sizes="(min-width: 1024px) 28vw, 55vw"
                className="object-cover"
              />
            </div>
            <figure className="relative aspect-square overflow-hidden">
              <Image
                src="/images/detail-5011.webp"
                alt="Close-up of a saree pallu with blue leaf motifs on maroon"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </figure>
            <figure className="relative aspect-square overflow-hidden">
              <Image
                src="/images/detail-5026.webp"
                alt="Close-up of a saree pallu with silver motifs on mint and violet"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </figure>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.1}>
          <p className="eyebrow text-burgundy">Our Story</p>
          <h3 className="mt-4 font-serif text-4xl font-medium leading-tight text-maroon sm:text-5xl">
            Chosen with care, worn with pride
          </h3>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
            <p>
              Vani Sarees is a saree house in Poonjolai, Chinnalapatti, Tamil Nadu. We bring
              together sarees that honour tradition, from everyday favourites to designs made
              for celebrations.
            </p>
            <p>
              Our current catalogue, <em className="text-maroon">{business.catalogueTitle}</em>, offers
              coordinated designs in a wide palette of colours. Every design has its own number and
              comes with a contrast blouse. Alongside it, we offer Sungudi, Embroidery and Stone
              Work sarees.
            </p>
            <p>
              Whether you are choosing a single saree or matching designs for a group, we are happy
              to help you find the right colour and design.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Values */}
      <div className="bg-beige/60 py-24 sm:py-28">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-burgundy">Our Values</p>
            <h3 className="mt-4 font-serif text-4xl font-medium text-maroon sm:text-5xl">
              What every saree stands for
            </h3>
            <Ornament className="mx-auto mt-5 text-gold" />
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden border border-maroon/10 bg-maroon/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.08} className="bg-ivory p-8 lg:p-9">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/60 text-maroon">
                  <v.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h4 className="mt-6 font-serif text-2xl font-semibold text-maroon">{v.title}</h4>
                <p className="mt-3 leading-relaxed text-ink-soft">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

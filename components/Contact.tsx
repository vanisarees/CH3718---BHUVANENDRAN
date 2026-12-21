import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { business, mapsEmbedUrl, mapsUrl } from "@/data/business";
import { generalEnquiry } from "@/lib/whatsapp";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Contact() {
  const a = business.address;
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact Us"
          title="We're here to help you find your saree"
          intro="Call, WhatsApp or visit us. Share a design number from the gallery and we'll take it from there."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal className="flex flex-col gap-8">
            <div className="bg-maroon p-8 text-ivory sm:p-10">
              <h3 className="font-serif text-3xl font-medium">Get in touch</h3>
              <ul className="mt-8 space-y-7">
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-gold-soft">Visit us</p>
                    <address className="mt-2 not-italic leading-relaxed text-ivory/90">
                      {business.name}
                      <br />
                      {a.line1},
                      <br />
                      {a.line2} – {a.postalCode},
                      <br />
                      {a.region}, {a.country}
                    </address>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-soft underline-offset-4 hover:underline"
                    >
                      Open in Google Maps <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-gold-soft">Call us</p>
                    <ul className="mt-2 space-y-1">
                      {business.phones.map((p) => (
                        <li key={p.tel}>
                          <a href={`tel:${p.tel}`} className="text-lg text-ivory hover:text-gold-soft">
                            {p.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="eyebrow text-gold-soft">Email us</p>
                    <a
                      href={`mailto:${business.email}`}
                      className="mt-2 block break-all text-lg text-ivory hover:text-gold-soft"
                    >
                      {business.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <FileText className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-gold-soft">Business information</p>
                    <p className="mt-2 text-ivory/90">GSTIN/UIN: {business.gstin}</p>
                    <p className="text-ivory/90">
                      State: {a.region}, Code {business.stateCode}
                    </p>
                  </div>
                </li>
              </ul>
              <a
                href={generalEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold font-semibold text-maroon-deep transition-colors hover:bg-gold-soft"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden border border-maroon/10 bg-beige">
              <iframe
                src={mapsEmbedUrl}
                title={`Map showing ${business.name}, ${a.line2}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

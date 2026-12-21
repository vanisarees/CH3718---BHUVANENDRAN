import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { business } from "@/data/business";
import { collections } from "@/data/collections";
import { navLinks } from "@/data/navigation";
import { collectionEnquiry, generalEnquiry } from "@/lib/whatsapp";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const a = business.address;
  return (
    <footer className="relative bg-maroon-deep text-ivory">
      <div className="zari-rule opacity-70" aria-hidden="true" />
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs leading-relaxed text-ivory/70">
            Tradition woven into every thread. Traditional sarees, thoughtfully curated in
            Chinnalapatti, Tamil Nadu.
          </p>
          <a
            href={generalEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-maroon-deep transition-colors hover:bg-gold-soft"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow text-gold-soft">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ivory/80 transition-colors hover:text-gold-soft">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-gold-soft">Collections</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/gallery" className="text-ivory/80 transition-colors hover:text-gold-soft">
                {business.catalogueTitle}
              </Link>
            </li>
            {collections.map((c) => (
              <li key={c.id}>
                <a
                  href={collectionEnquiry(c.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 transition-colors hover:text-gold-soft"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-gold-soft">Contact</h2>
          <address className="mt-5 not-italic leading-relaxed text-ivory/80">
            {a.line1},
            <br />
            {a.line2} – {a.postalCode},
            <br />
            {a.region}, {a.country}
          </address>
          <ul className="mt-4 space-y-1">
            {business.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="text-ivory/90 hover:text-gold-soft">
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${business.email}`} className="break-all text-ivory/90 hover:text-gold-soft">
                {business.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 text-sm text-ivory/55 sm:flex-row sm:items-center">
          <p>
            © {business.copyrightYear} {business.name}. All rights reserved. · GSTIN {business.gstin}
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-gold-soft">
            Back to top <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

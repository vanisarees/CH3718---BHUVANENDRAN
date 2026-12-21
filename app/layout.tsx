import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { business, mapsUrl } from "@/data/business";
import { siteUrl } from "@/lib/site";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Vani Sarees, Chinnalapatti — traditional sarees thoughtfully curated to celebrate elegance, craftsmanship and heritage. Browse our Exclusive Uniform Sarees catalogue and enquire on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vani Sarees | Tradition Woven Into Every Thread",
    template: "%s | Vani Sarees",
  },
  description,
  keywords: [
    "Vani Sarees",
    "uniform sarees",
    "sarees Chinnalapatti",
    "sarees Dindigul",
    "Sungudi sarees",
    "embroidery sarees",
    "stone work sarees",
    "Tamil Nadu sarees",
  ],
  openGraph: {
    title: "Vani Sarees — Tradition Woven Into Every Thread",
    description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/branding/og-image.jpg", width: 1200, height: 630, alt: "Vani Sarees" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#64152F",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: business.name,
  url: siteUrl,
  telephone: business.phones.map((p) => p.tel),
  email: business.email,
  hasMap: mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.line1}, Poonjolai`,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode.replace(/\s/g, ""),
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ivory focus:px-4 focus:py-2 focus:text-maroon"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
      </body>
    </html>
  );
}

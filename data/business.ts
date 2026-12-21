/**
 * Verified business details — taken from the business details image supplied
 * by the client (bill header). Do not add details here that are not verified.
 */

export const business = {
  name: "Vani Sarees",
  /** Line printed on the catalogue cover. */
  catalogueTitle: "Exclusive Uniform Sarees",
  address: {
    line1: "6-4-9, Wilson Soda Factory South 3rd Street",
    line2: "Poonjolai, Chinnalapatti",
    postalCode: "624\u00a0301",
    locality: "Chinnalapatti",
    region: "Tamil Nadu",
    country: "India",
  },
  phones: [
    { display: "+91 98945 50856", tel: "+919894550856" },
  ],
  /** Number used for WhatsApp enquiries (digits only, country code first). Confirmed by the client. */
  whatsapp: "919894550856",
  /** Confirmed by the client. */
  email: "vanisarees81@gmail.com",
  gstin: "33AQEPB6724A1ZL",
  stateCode: "33",
  copyrightYear: 2026,
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2} – ${business.address.postalCode}, ${business.address.region}, ${business.address.country}`;

const mapsQuery = encodeURIComponent(
  `${business.address.line1}, Poonjolai, Chinnalapatti ${business.address.postalCode.replace(/\s/g, "")}, Tamil Nadu`,
);

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&z=15&output=embed`;

/**
 * Saree collections offered by Vani Sarees.
 *
 * The `image` paths below are illustrative fabric texture images representing
 * each craft, to be replaced with real photographs from the shop when they are
 * available. When `image` is omitted, cards fall back to the SVG pattern.
 */

export type CollectionId = "sungudi" | "embroidery" | "stone-work";

export type Collection = {
  id: CollectionId;
  name: string;
  short: string;
  description: string;
  pattern: "dots" | "vine" | "facets";
  image?: string;
};

export const collections: Collection[] = [
  {
    id: "sungudi",
    name: "Sungudi Sarees",
    short: "Classic dotted patterns",
    description:
      "A much-loved Tamil Nadu tradition, recognised by its distinctive dotted patterns and easy, everyday elegance.",
    pattern: "dots",
    image: "/collections/sungudi.webp",
  },
  {
    id: "embroidery",
    name: "Embroidery Sarees",
    short: "Thread-worked motifs",
    description:
      "Sarees with embroidered motifs and borders that add detail and character for festive occasions and celebrations.",
    pattern: "vine",
    image: "/collections/embroidery.webp",
  },
  {
    id: "stone-work",
    name: "Stone Work Sarees",
    short: "Embellishments that catch the light",
    description:
      "Sarees with stone work embellishments that bring a touch of sparkle to weddings, functions and special days.",
    pattern: "facets",
    image: "/collections/stone-work.webp",
  },
];

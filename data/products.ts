import type { CollectionId } from "./collections";

/**
 * Product catalogue — extracted from "Vani Saree - Book.pdf"
 * (cover title: "Exclusive Uniform Sarees").
 *
 * Every design in the catalogue is printed with a design number ("D.No")
 * and shown with a contrast blouse. Only those verified facts are recorded.
 *
 * Fields
 * - id:        unique key (also used in the image filename)
 * - code:      design number exactly as printed in the catalogue
 * - image:     photo cropped from the catalogue page (public/products/)
 * - colour:    colour family of the saree body, used only for filtering
 * - category:  optional collection id. Left unset because the catalogue does
 *              not state a category — set it once the client confirms it and
 *              the gallery will show a matching filter automatically.
 * - note:      internal remark, not shown on the website
 *
 * To add a design: put a WebP photo in public/products/ and add an entry.
 */

export type ColourFamily = "blue" | "green" | "pink" | "red" | "yellow";

export type Product = {
  id: string;
  code: string;
  image: string;
  width: number;
  height: number;
  colour: ColourFamily;
  category?: CollectionId;
  note?: string;
};

export const colourFamilies: { id: ColourFamily; label: string; swatch: string }[] = [
  { id: "pink", label: "Pinks & Corals", swatch: "#D9457A" },
  { id: "blue", label: "Blues & Purples", swatch: "#2F8FA8" },
  { id: "green", label: "Greens", swatch: "#3E9A5C" },
  { id: "yellow", label: "Yellows & Oranges", swatch: "#E3A21A" },
  { id: "red", label: "Reds & Maroons", swatch: "#8E2A2A" },
];

const p = (
  id: string,
  colour: ColourFamily,
  width = 1000,
  height = 1400,
  extra: Partial<Product> = {},
): Product => ({
  id,
  code: id.split("-")[0],
  image: `/products/vani-${id}.webp`,
  width,
  height,
  colour,
  ...extra,
});

export const products: Product[] = [
  p("5001", "blue"),
  p("5002", "yellow", 894, 1270),
  p("5003", "red"),
  p("5004", "pink", 863, 1286),
  p("5005", "blue"),
  p("5006", "pink"),
  p("5007", "green", 860, 1286),
  p("5008", "pink"),
  p("5008-b", "yellow", 806, 1400, {
    note: "Printed as D.No 5008 on catalogue page 6 (duplicate of page 5). Likely 5010 — confirm with client.",
  }),
  p("5009", "green"),
  p("5011", "blue", 857, 1292),
  p("5012", "pink"),
  p("5013", "green", 877, 1270),
  p("5014", "pink"),
  p("5015", "yellow"),
  p("5016", "blue"),
  p("5017", "pink"),
  p("5018", "green", 846, 1306),
  p("5019", "pink"),
  p("5020", "yellow", 864, 1318),
  p("5021", "red", 900, 1286),
  p("5022", "blue"),
  p("5023", "green"),
  p("5024", "pink"),
  p("5025", "blue", 892, 1298),
  p("5026", "blue"),
];

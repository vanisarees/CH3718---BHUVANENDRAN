/**
 * Site navigation. `section` marks links to a section on the home page,
 * so the navbar can highlight it while it is in view.
 */
export const navLinks = [
  { href: "/#home", label: "Home", section: "home" },
  { href: "/#about", label: "About Us", section: "about" },
  { href: "/#products", label: "Products & Services", section: "products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact Us", section: "contact" },
] as const;

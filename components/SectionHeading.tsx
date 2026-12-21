import Ornament from "./Ornament";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  id?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  id,
}: Props) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "text-gold-soft" : "text-burgundy"}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-4 font-serif text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-[3.5rem] ${
          dark ? "text-ivory" : "text-maroon"
        }`}
      >
        {title}
      </h2>
      <Ornament className={`mt-5 text-gold ${centered ? "mx-auto" : ""}`} />
      {intro && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? "text-ivory/80" : "text-ink-soft"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

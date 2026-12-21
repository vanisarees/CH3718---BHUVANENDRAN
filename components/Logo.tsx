type Props = { tone?: "light" | "dark"; className?: string };

/** Vani Sarees wordmark with a small lotus-arch emblem. */
export default function Logo({ tone = "dark", className = "" }: Props) {
  const main = tone === "light" ? "text-ivory" : "text-maroon";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="h-8 w-8 shrink-0 text-gold"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 54V29C12 17 21 10 32 6C43 10 52 17 52 29V54"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 54H46"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M32 46C26 40 23 34 23 28C23 23 27 19 32 15C37 19 41 23 41 28C41 34 38 40 32 46Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 46C23 43 18 37 18 31C21 31 24 33 26 36"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 46C41 43 46 37 46 31C43 31 40 33 38 36"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 23V39"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.65rem] font-semibold tracking-wide ${main}`}>Vani</span>
        <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.42em] text-gold">SAREES</span>
      </span>
    </span>
  );
}

type Props = { className?: string };

/** Small kolam-inspired divider: a diamond flanked by fine lines. */
export default function Ornament({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 120 12"
      className={`h-3 w-28 ${className}`}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M0 6h46M74 6h46" strokeWidth="0.8" />
      <path d="M60 1l5 5-5 5-5-5z" strokeWidth="1" />
      <circle cx="60" cy="6" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="50" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="70" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

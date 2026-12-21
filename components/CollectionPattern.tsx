import type { Collection } from "@/data/collections";

type Props = { pattern: Collection["pattern"]; className?: string };

/**
 * Decorative textile patterns used on collection panels when no verified
 * collection photograph is available.
 */
export default function CollectionPattern({ pattern, className = "" }: Props) {
  const id = `pat-${pattern}`;
  return (
    <svg className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        {pattern === "dots" && (
          <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse">
            <circle cx="8.5" cy="8.5" r="3.6" fill="none" stroke="#dcc493" strokeWidth="1.2" />
            <circle cx="8.5" cy="8.5" r="0.9" fill="#dcc493" />
            <circle cx="25.5" cy="25.5" r="3.6" fill="none" stroke="#fff8ee" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="25.5" cy="25.5" r="0.9" fill="#fff8ee" fillOpacity="0.55" />
          </pattern>
        )}
        {pattern === "vine" && (
          <pattern id={id} width="80" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M0 32c13-14 27-14 40 0s27 14 40 0"
              fill="none"
              stroke="#dcc493"
              strokeWidth="1.2"
            />
            <path d="M20 23c-3-6-1-11 5-13-1 6-2 10-5 13z" fill="#dcc493" fillOpacity="0.8" />
            <path d="M60 41c3 6 1 11-5 13 1-6 2-10 5-13z" fill="#fff8ee" fillOpacity="0.5" />
            <circle cx="40" cy="32" r="2.2" fill="none" stroke="#fff8ee" strokeOpacity="0.6" />
            <circle cx="0" cy="32" r="1.4" fill="#dcc493" />
            <circle cx="80" cy="32" r="1.4" fill="#dcc493" />
          </pattern>
        )}
        {pattern === "facets" && (
          <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M12 4l6 8-6 8-6-8z" fill="none" stroke="#dcc493" strokeWidth="1.1" />
            <path d="M6 12h12M12 4v16" stroke="#dcc493" strokeOpacity="0.5" strokeWidth="0.6" />
            <path d="M36 28l6 8-6 8-6-8z" fill="none" stroke="#fff8ee" strokeOpacity="0.6" strokeWidth="1.1" />
            <circle cx="36" cy="12" r="1.3" fill="#dcc493" />
            <circle cx="12" cy="36" r="1.3" fill="#fff8ee" fillOpacity="0.6" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Rogers Tech Hub logo">
      <defs>
        <linearGradient id="rth-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2b8bff" />
          <stop offset="1" stopColor="#1569f0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#rth-g)" />
      <path d="M16 34V14h7.5c3.6 0 6 2.2 6 5.6 0 2.5-1.4 4.3-3.6 5l4.4 9.4h-3.6l-4-8.7H19V34h-3zm3-11.3h4.2c1.9 0 3.1-1 3.1-2.7s-1.2-2.7-3.1-2.7H19v5.4z" fill="white" />
      <circle cx="34" cy="16" r="2.4" fill="#fff" opacity="0.9" />
    </svg>
  );
}

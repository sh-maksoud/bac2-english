/* Site logo: an open book whose pages form a speech bubble, with “EB” on the cover */
export function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-label="English – Egyptian Baccalaureate" role="img" className="logo-svg">
      <defs>
        <linearGradient id="lg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f3366" />
          <stop offset="1" stopColor="#14213d" />
        </linearGradient>
        <linearGradient id="lg-pg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#fca311" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#lg-bg)" />
      <path d="M32 20 C25 15 16 15 11 17 L11 45 C16 43 25 43 32 48 Z" fill="url(#lg-pg)" />
      <path d="M32 20 C39 15 48 15 53 17 L53 45 C48 43 39 43 32 48 Z" fill="#ffe9bd" />
      <path d="M32 20 L32 48" stroke="#14213d" strokeWidth="1.6" />
      <path d="M38 24 h10 M38 29 h10 M38 34 h7" stroke="#14213d" strokeWidth="2" strokeLinecap="round" opacity=".55" />
      <text x="21.5" y="37" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="12" fill="#14213d">EB</text>
      <path d="M45 46 l4 7 l1-7 z" fill="#ffe9bd" />
    </svg>
  )
}

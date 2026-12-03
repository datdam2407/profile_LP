import React from "react";

export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="brand-mark-svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="var(--brand-tile)" />
      <path
        d="M17.35 9.5H20.85V20.55C20.85 24.45 18.42 26.85 14.55 26.85C11.95 26.85 9.95 25.7 9 23.72L11.78 22.15C12.35 23.22 13.25 23.78 14.48 23.78C16.36 23.78 17.35 22.62 17.35 20.38V9.5Z"
        fill="var(--brand-letter)"
      />
      <circle cx="25.2" cy="24.4" r="2.45" fill="var(--accent)" />
    </svg>
  );
}

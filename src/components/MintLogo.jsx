import React from "react";

/**
 * Exact three-blade angular Mint / Syclient emblem.
 * Uses currentColor so it adapts seamlessly to #8C8B85 (muted stone) and #141413 (charcoal).
 */
export default function MintLogo({ className = "w-7 h-4", ...props }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.5 34.8L31.4 27.6L49.2 6.8L68.4 6.8L37.4 33.4L12.5 34.8Z" fill="currentColor" />
      <path d="M23.5 39.2L37.8 36.1L74.5 14.2L97.5 17.8L41.8 45.2L23.5 39.2Z" fill="currentColor" />
      <path d="M4.2 38.6L40.8 53.6L115.8 29.8L86.4 24.4L39.6 46.8L4.2 38.6Z" fill="currentColor" />
    </svg>
  );
}

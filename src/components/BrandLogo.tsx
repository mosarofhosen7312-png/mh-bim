import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  customLogoUrl?: string;
}

/**
 * Distinctive MH BIM Technology geometric monogram & engineering emblem.
 * Can be easily swapped for an official image file by passing `customLogoUrl`.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, customLogoUrl }) => {
  if (customLogoUrl) {
    return (
      <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
        <img
          src={customLogoUrl}
          alt="MH BIM Technology"
          className="h-9 w-auto rounded object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C9A34A]/40 bg-[#181A1F]">
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Isometric CAD wireframe frame */}
          <path
            d="M16 2.5L28 9.5V22.5L16 29.5L4 22.5V9.5L16 2.5Z"
            stroke="#C9A34A"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M4 9.5L16 16.5L28 9.5"
            stroke="#C9A34A"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          {/* Geometric M & H architectural monogram */}
          <path
            d="M8.5 21V11.5L12.2 15.8L15.8 11.5V21"
            stroke="#F5F5F2"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 11.5V21M23.5 11.5V21M19 16.2H23.5"
            stroke="#C9A34A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-sm font-bold tracking-wide text-white sm:text-base">
            MH BIM <span className="text-[#C9A34A]">TECHNOLOGY</span>
          </span>
        </div>
      )}
    </div>
  );
};

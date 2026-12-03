"use client";

import { useState } from "react";

interface AvatarProps {
  src: string;
  alt: string;
  initials: string;
  hasImage: boolean;
}

export function Avatar({ src, alt, initials, hasImage }: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = hasImage && !imgError;

  if (showImage) {
    return (
      <div className="h-40 w-40 sm:h-44 sm:w-44 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shadow-xs shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-[50%_25%]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="h-40 w-40 sm:h-44 sm:w-44 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-4xl font-semibold tracking-tight select-none shrink-0"
    >
      {initials}
    </div>
  );
}

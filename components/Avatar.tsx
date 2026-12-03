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
      <div className="w-[200px] h-[200px] rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl bg-slate-100 dark:bg-slate-800 shrink-0">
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
      className="w-[200px] h-[200px] rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-slate-800 dark:to-slate-700 text-primary-700 dark:text-primary-300 text-5xl font-bold tracking-tight flex items-center justify-center select-none shrink-0"
    >
      {initials}
    </div>
  );
}

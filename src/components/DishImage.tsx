"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  getDishImageServerSnapshot,
  getDishImageSnapshot,
  subscribeDishImage,
} from "@/lib/imageQueue";

interface DishImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function DishImage({
  src,
  alt,
  sizes,
  className = "object-cover",
}: DishImageProps) {
  const getSnapshot = useCallback(() => getDishImageSnapshot(src), [src]);

  const resolvedSrc = useSyncExternalStore(
    subscribeDishImage,
    getSnapshot,
    getDishImageServerSnapshot
  );

  return (
    <div className="absolute inset-0">
      {resolvedSrc ? (
        <Image
          src={resolvedSrc}
          alt={alt}
          fill
          sizes={sizes}
          className={className}
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-full h-full bg-gradient-to-br from-parchment via-gold-soft/60 to-parchment animate-pulse"
        />
      )}
    </div>
  );
}

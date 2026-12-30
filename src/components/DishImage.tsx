"use client";

import React from "react";
import Image from "next/image";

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
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      className={className}
    />
  );
}

"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/products";

type SmartImageProps = Omit<ImageProps, "src"> & { src: string };

/** Optimises local images, passes uploads and web addresses through, and never shows a broken image. */
export function SmartImage({ src, alt, ...props }: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const shown = !src || failedSrc === src ? PLACEHOLDER_IMAGE : src;
  return (
    <Image
      {...props}
      src={shown}
      alt={alt}
      unoptimized={!shown.startsWith("/")}
      onError={() => setFailedSrc(src)}
    />
  );
}

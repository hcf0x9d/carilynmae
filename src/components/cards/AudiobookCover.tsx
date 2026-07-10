"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

type AudiobookCoverProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
};

export function AudiobookCover({
  src,
  alt,
  width,
  height,
  sizes,
  className,
}: AudiobookCoverProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-background-section p-4 text-center text-small font-medium text-foreground-muted",
          className,
        )}
      >
        Cover coming soon
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={cn("h-full w-full object-cover", className)}
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  );
}

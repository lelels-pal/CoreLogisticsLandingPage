import type { ImgHTMLAttributes } from "react";

export interface CapturePictureProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  pictureClassName?: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  fetchPriority?: "high" | "low" | "auto";
}

export function CapturePicture({
  src,
  alt,
  width,
  height,
  className,
  pictureClassName,
  loading,
  decoding,
  fetchPriority,
}: CapturePictureProps) {
  const webpSrc = src.replace(/\.png$/i, ".webp");

  return (
    <picture className={pictureClassName}>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        {...(fetchPriority ? ({ fetchpriority: fetchPriority } as Record<string, string>) : {})}
        className={className}
      />
    </picture>
  );
}

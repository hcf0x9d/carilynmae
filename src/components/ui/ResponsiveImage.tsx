type Props = {
  image: { src: string; alt: string; width: number; height: number; avifWidths?: number[] };
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Static exports use the AVIF variants produced by scripts/optimize-images.mjs.
export function ResponsiveImage({ image, sizes, className, priority }: Props) {
  const { src, alt, width, height, avifWidths } = image;
  const base = src.slice(0, src.lastIndexOf("."));
  const srcSet = avifWidths && [
    ...avifWidths.map(w => `${base}-${w}.avif ${w}w`),
    `${base}.avif ${width}w`,
  ].join(", ");

  return (
    <>
      {priority && srcSet && (
        <link rel="preload" as="image" type="image/avif" imageSrcSet={srcSet}
          imageSizes={sizes} fetchPriority="high" />
      )}
      <picture className="contents">
        {srcSet && <source hidden type="image/avif" sizes={sizes} srcSet={srcSet} />}
        <img src={src} alt={alt} width={width} height={height} className={className}
          decoding="async" loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined} />
      </picture>
    </>
  );
}

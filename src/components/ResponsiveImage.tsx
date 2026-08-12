import { sitePath } from "../site";

type ResponsiveImageProps = {
  stem: string;
  widths: number[];
  sizes: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  reveal?: string;
  revealGroup?: string;
  revealOrder?: number;
};

export function ResponsiveImage({
  stem,
  widths,
  sizes,
  alt,
  width,
  height,
  className,
  loading = "lazy",
  fetchPriority = "auto",
  reveal,
  revealGroup,
  revealOrder,
}: ResponsiveImageProps) {
  const avif = widths
    .map((item) => `${sitePath(`/images/${stem}-${item}.avif`)} ${item}w`)
    .join(", ");
  const jpg = widths
    .map((item) => `${sitePath(`/images/${stem}-${item}.jpg`)} ${item}w`)
    .join(", ");
  const fallbackWidth = widths[Math.min(1, widths.length - 1)];

  return (
    <picture
      className={className}
      data-reveal={reveal}
      data-reveal-group={revealGroup}
      data-reveal-order={revealOrder}
    >
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <img
        src={sitePath(`/images/${stem}-${fallbackWidth}.jpg`)}
        srcSet={jpg}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}

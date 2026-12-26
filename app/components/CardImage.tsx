import Image, { type ImageProps } from "next/image";
import { cardSrcSet } from "./card-images";

type CardProps = Pick<ImageProps, "alt" | "fill" | "width" | "height" | "style"> & {
  src: string;
  sizes: string;
  unoptimized: true;
};

// Use only for lazy card artwork. The original remains the fallback and the
// positioned parent still controls the image dimensions and crop.
export function CardImage({ src, sizes, alt, ...props }: CardProps) {
  const srcSet = cardSrcSet(src);
  const image = <Image src={src} alt={alt} sizes={sizes} loading="lazy" {...props} />;
  if (!srcSet) return image;
  return (
    <picture style={{ display: "contents" }}>
      <source srcSet={srcSet} sizes={sizes} />
      {image}
    </picture>
  );
}

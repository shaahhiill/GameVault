import images from '@/data/images.json';

type Entry = {width: number; height: number; sizes: number[]; fallback: number};
const manifest = images as Record<string, Entry>;

type Props = {
  /** Key in images.json, such as "covers/elden-ring". */
  image: string;
  /** Empty when the text next to the picture already names it. */
  alt: string;
  /** How wide the picture is shown, so the browser can choose a file. */
  sizes: string;
  isPriority?: boolean;
  className?: string;
};

export const imageUrl = (image: string) => `/images/${image}-${manifest[image]?.fallback}.webp`;

export function Picture({image, alt, sizes, isPriority = false, className}: Props) {
  const entry = manifest[image];
  if (!entry) throw new Error(`No image named "${image}". Run npm run images.`);

  return (
    <picture>
      <source type="image/avif" srcSet={entry.sizes.map((width) => `/images/${image}-${width}.avif ${width}w`).join(', ')} sizes={sizes} />

      <img
        className={className}
        src={imageUrl(image)}
        width={entry.width}
        height={entry.height}
        alt={alt}
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}

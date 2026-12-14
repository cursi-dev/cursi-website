import manifest from '@/lib/generated/responsive.json';

type Props = {
  src: keyof typeof manifest;
  alt: string;
  className: string;
  sizes: string;
  width: number;
  height: number;
  priority?: boolean;
};

export function ResponsiveImage({ src, sizes, priority = false, ...props }: Props) {
  const { avif, webp, media } = manifest[src];
  return (
    <picture className="responsive-image">
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} media={media || undefined} />}
      <img
        {...props}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        sizes={sizes}
        srcSet={webp}
        src={src}
      />
    </picture>
  );
}

import { existsSync, readFileSync } from "node:fs";
import { getImageProps, type ImageProps } from "next/image";

type Preview = {
  variants: { src: string; width: number }[];
  width: number;
  height: number;
  placeholder: string | null;
};

const manifest = ".image-previews.json";
const previews: Record<string, Preview> = existsSync(manifest)
  ? JSON.parse(readFileSync(manifest, "utf8"))
  : {};

type Props = Omit<ImageProps, "src" | "priority"> & {
  src: string;
  sizes: string;
  preloadMedia?: string;
};

export default function SiteImage({ src, sizes, preloadMedia, ...options }: Props) {
  const preview = previews[src];
  const dimensions = !options.fill && preview ? { width: preview.width, height: preview.height } : {};
  const { props: { src: original, ...props } } = getImageProps({ ...options, ...dimensions, src });
  const srcSet = preview?.variants.map((v) => `${v.src} ${v.width}w`).join(", ");
  const fallback = preview?.variants.at(-1)?.src ?? original;
  const background = preview?.placeholder && {
    backgroundImage: `url(${preview.placeholder})`,
    backgroundSize: options.className?.includes("object-contain") ? "contain" : "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <>
      {preloadMedia && (
        <link rel="preload" as="image" media={preloadMedia} fetchPriority="high"
          href={srcSet ? undefined : fallback} imageSrcSet={srcSet} imageSizes={sizes} />
      )}
      <img {...props} style={{ ...props.style, ...background }} sizes={sizes} srcSet={srcSet} src={fallback} />
    </>
  );
}

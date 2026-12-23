import Image from "next/image";

export function ArticleImage({
  url,
  alt,
  caption,
  width,
  height,
}: {
  url: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  const w = width && width > 0 ? width : 1600;
  const h = height && height > 0 ? height : Math.round(w * 0.62);
  return (
    <figure className="article-figure">
      <Image
        src={url}
        alt={alt || ""}
        width={w}
        height={h}
        sizes="(max-width: 800px) 100vw, 800px"
        className="article-figure__image"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

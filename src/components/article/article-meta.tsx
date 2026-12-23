import { articleDateTime, authorInitials, formatArticleDate } from "@/lib/format-date";
import { ShareLinkButton } from "./share-link-button";

export function ArticleMeta({
  name,
  image,
  publishedAt,
  updatedAt,
  minutes,
  path,
}: {
  name: string;
  image?: string;
  publishedAt?: string;
  updatedAt?: string;
  minutes: number;
  path: string;
}) {
  const published = formatArticleDate(publishedAt);
  const updated = formatArticleDate(updatedAt);
  const showUpdated = Boolean(updated && updated !== published);

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6">
      <div className="flex min-w-0 items-center gap-3">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="size-10 rounded-full object-cover" width={40} height={40} />
        ) : (
          <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft font-mono text-[12px] font-medium text-brand-dark">
            {authorInitials(name)}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">{name}</p>
          <p className="text-[13px] text-muted-foreground">
            {published ? (
              <>
                Published{" "}
                <time dateTime={articleDateTime(publishedAt)}>{published}</time>
              </>
            ) : null}
            {showUpdated ? (
              <>
                {" "}
                · Updated <time dateTime={articleDateTime(updatedAt)}>{updated}</time>
              </>
            ) : null}
            {published || showUpdated ? " · " : null}
            {minutes} min read
          </p>
        </div>
      </div>
      <ShareLinkButton path={path} />
    </div>
  );
}

import { authorInitials } from "@/lib/format-date";
import type { Article } from "@/lib/content/types";

export function AuthorBio({ article }: { article: Article }) {
  if (!article.authorBio && !article.authorTitle) return null;

  return (
    <section className="mt-12 rounded-lg border border-border bg-white px-5 py-5" aria-label="About the author">
      <div className="flex gap-4">
        {article.authorImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.authorImage}
            alt=""
            className="size-12 rounded-full object-cover"
            width={48}
            height={48}
          />
        ) : (
          <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft font-mono text-sm font-medium text-brand-dark">
            {authorInitials(article.author)}
          </span>
        )}
        <div className="min-w-0">
          <p className="font-semibold text-foreground">{article.author}</p>
          {article.authorTitle ? <p className="text-[13px] text-muted-foreground">{article.authorTitle}</p> : null}
          {article.authorBio ? <p className="mt-2 text-sm leading-6 text-secondary-foreground">{article.authorBio}</p> : null}
          {(article.socialLinks?.length || article.authorWebsite) ? (
            <ul className="mt-3 flex flex-wrap gap-3 text-[13px]">
              {article.authorWebsite ? (
                <li>
                  <a href={article.authorWebsite} className="text-brand-dark hover:underline" rel="noreferrer">
                    Website
                  </a>
                </li>
              ) : null}
              {article.socialLinks?.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-brand-dark hover:underline" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

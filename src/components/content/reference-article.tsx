import { ArticleBody } from "@/components/article/article-body";
import { Breadcrumbs, type Crumb } from "@/components/docs/breadcrumbs";
import { MobileDocNavSlot } from "@/components/docs/mobile-doc-nav";
import type { ArticleBlock } from "@/lib/content/types";

export async function ReferenceArticle({
  kicker,
  title,
  description,
  body,
  crumbs,
}: {
  kicker: string;
  title: string;
  description: string;
  body: ArticleBlock[];
  crumbs: Crumb[];
}) {
  return (
    <article className="text-[15px] leading-7 text-secondary-foreground">
      <Breadcrumbs items={crumbs} />
      <p className="eyebrow mt-5">{kicker}</p>
      <h1 className="mt-2 text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[32px] md:text-[38px]">{title}</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
      <MobileDocNavSlot />
      <div className="mt-8">
        <ArticleBody blocks={body} />
      </div>
    </article>
  );
}

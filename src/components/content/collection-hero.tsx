import type { ReactNode } from "react";
import { CollectionIntroArt } from "@/components/brand/illustrations";
import { Breadcrumbs, type Crumb } from "@/components/docs/breadcrumbs";

export function CollectionHero({
  crumbs,
  eyebrow,
  title,
  description,
  token,
  actions,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  description: ReactNode;
  token: string;
  actions?: ReactNode;
}) {
  return (
    <div className="editorial-wrap pt-8 pb-2 md:pt-10">
      <Breadcrumbs items={crumbs} />
      <section className="relative mt-6 min-h-[9.5rem] overflow-hidden pb-2 md:pr-[min(36%,18rem)]">
        <CollectionIntroArt token={token} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 max-w-2xl text-[32px] leading-tight font-semibold tracking-[-0.03em] md:text-[38px]">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-6 text-muted-foreground md:text-base">{description}</p>
        {actions ? <div className="mt-5 flex flex-wrap gap-3">{actions}</div> : null}
      </section>
    </div>
  );
}

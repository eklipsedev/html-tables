import { CtaTableArt } from "@/components/brand/illustrations";
import { CtaActions } from "@/components/home/cta-actions";

const DEFAULT_HEADING = "Less coding. Better tables.";
const DEFAULT_TEXT = "Build your table, customize its appearance, and copy the code. All in your browser.";

export function HomeCta({
  heading = DEFAULT_HEADING,
  text = DEFAULT_TEXT,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  heading?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-brand-action text-white" data-site-chrome>
      <div className="editorial-wrap grid items-center gap-8 py-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div>
          <h2 className="text-[32px] leading-[1.15] font-semibold tracking-[-0.03em] text-white md:text-[40px]">{heading}</h2>
          <p className="mt-3 max-w-md text-base leading-7 text-white/95">{text}</p>
          <CtaActions
            primaryLabel={primaryLabel}
            primaryHref={primaryHref}
            secondaryLabel={secondaryLabel}
            secondaryHref={secondaryHref}
          />
        </div>
        <div className="hidden justify-end md:flex">
          <CtaTableArt />
        </div>
      </div>
    </section>
  );
}

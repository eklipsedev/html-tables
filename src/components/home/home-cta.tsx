import { CtaTableArt } from "@/components/brand/illustrations";
import { CtaActions } from "@/components/home/cta-actions";

const DEFAULT_HEADING = "Less coding. Better tables.";
const DEFAULT_TEXT = "Build a responsive HTML table in seconds, right in your browser.";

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
      <div className="editorial-wrap grid items-center gap-5 py-8 sm:py-9 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-10 lg:py-12">
        <div className="min-w-0">
          <h2 className="text-[26px] leading-[1.15] font-semibold tracking-[-0.03em] text-white sm:text-[28px] md:text-[34px] lg:text-[40px]">
            {heading}
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-6 text-white/95 sm:text-base sm:leading-7">{text}</p>
          <CtaActions
            primaryLabel={primaryLabel}
            primaryHref={primaryHref}
            secondaryLabel={secondaryLabel}
            secondaryHref={secondaryHref}
          />
        </div>
        <div className="hidden justify-end md:flex">
          <CtaTableArt className="h-[180px] max-w-[340px] lg:h-[220px] lg:max-w-[420px]" />
        </div>
      </div>
    </section>
  );
}

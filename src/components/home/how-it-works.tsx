import { HowItWorksCode, HowItWorksPaste, HowItWorksStyle } from "@/components/brand/illustrations";
import { SectionHeading } from "@/components/home/section-heading";

const steps = [
  {
    n: "01",
    title: "Add your data",
    copy: "Paste from a spreadsheet, import a CSV, or enter your data manually.",
    art: HowItWorksPaste,
  },
  {
    n: "02",
    title: "Make it yours",
    copy: "Customize colors, borders, typography, and layout with a live preview.",
    art: HowItWorksStyle,
  },
  {
    n: "03",
    title: "Copy your code",
    copy: "Export clean HTML and CSS, ready to use on your website.",
    art: HowItWorksCode,
  },
];

export function HowItWorks() {
  return (
    <section className="bg-[#f3f4f6]" data-site-chrome>
      <div className="editorial-wrap home-section">
        <SectionHeading eyebrow="How it works" title="From spreadsheet to HTML in seconds." />
        <ol className="section-body grid gap-6 md:grid-cols-3 md:gap-5">
          {steps.map((step) => (
            <li key={step.n} className="flex h-full flex-col">
              <step.art />
              <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-brand-dark">STEP {step.n}</p>
              <h3 className="mt-1 text-[20px] font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

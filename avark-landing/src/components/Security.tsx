import { BRAND } from "../brand";
import { SECURITY } from "../copy";
import { AnimatedItem, AnimatedSection } from "./AnimatedSection";
import { SectionBadge } from "./SectionBadge";
import { ArrowRightIcon, CheckIcon } from "./icons";

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="scroll-mt-24 border-b border-border-default bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionBadge index="03" label={SECURITY.eyebrow} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <h2
              id="security-heading"
              className="heading-2 max-w-[680px] text-text"
            >
              {SECURITY.heading}
            </h2>
            <p className="body-3 max-w-[680px] text-text-muted">
              {SECURITY.lead}
            </p>
            <a
              href={BRAND.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable button-sm mt-2 inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface-raised px-4 py-2.5 text-text hover:bg-surface-raised-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              {SECURITY.cta}
              <ArrowRightIcon className="h-4 w-4 text-brand-text" />
            </a>
          </div>

          <AnimatedSection as="ul" className="flex flex-col gap-3">
            {SECURITY.pillars.map((pillar) => (
              <AnimatedItem
                as="li"
                key={pillar.title}
                className="interactive-card flex items-start gap-4 rounded-2xl border border-border-default bg-surface-raised p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-default bg-surface text-accent-500">
                  <CheckIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="title-2 text-text">{pillar.title}</h3>
                  <p className="body-6 mt-1 text-text-muted">
                    {pillar.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

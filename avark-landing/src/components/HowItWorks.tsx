import type { ComponentType, SVGProps } from "react";
import { HOW_IT_WORKS } from "../copy";
import { AnimatedItem, AnimatedSection } from "./AnimatedSection";
import { SectionBadge } from "./SectionBadge";
import {
  CreateIllustration,
  ReceiveIllustration,
  RenewIllustration,
  SpendIllustration,
} from "./StepIllustrations";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const ILLUSTRATIONS: readonly IconComponent[] = [
  CreateIllustration,
  ReceiveIllustration,
  SpendIllustration,
  RenewIllustration,
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 border-b border-border-default bg-surface-muted"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionBadge index="02" label={HOW_IT_WORKS.eyebrow} />

        <div className="mt-8 flex flex-col gap-4">
          <h2
            id="how-it-works-heading"
            className="heading-2 max-w-[680px] text-text"
          >
            {HOW_IT_WORKS.heading}
          </h2>
          <p className="body-3 max-w-[680px] text-text-muted">
            {HOW_IT_WORKS.lead}
          </p>
        </div>

        <AnimatedSection
          as="ol"
          className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {HOW_IT_WORKS.steps.map((step, i) => {
            const Illustration = ILLUSTRATIONS[i];
            const number = String(i + 1).padStart(2, "0");
            return (
              <AnimatedItem
                as="li"
                key={step.title}
                className="interactive-card flex flex-col justify-between gap-6 rounded-2xl border border-border-default bg-surface-raised p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-default bg-surface text-text">
                    {Illustration && <Illustration className="h-6 w-6" />}
                  </div>
                  <span className="caption-3 font-mono tabular-nums text-brand-text">
                    {number}
                  </span>
                </div>

                <div>
                  <h3 className="heading-6 text-text">{step.title}</h3>
                  <p className="body-6 mt-2 text-text-muted">
                    {step.description}
                  </p>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}

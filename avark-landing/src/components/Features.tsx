import type { ComponentType, SVGProps } from "react";
import { FEATURES, type FeatureId } from "../copy";
import { AnimatedItem, AnimatedSection } from "./AnimatedSection";
import {
  BoltIcon,
  GatewayIcon,
  KeyIcon,
  LayersIcon,
  LockIcon,
  PhoneIcon,
} from "./FeatureIcons";
import { SectionBadge } from "./SectionBadge";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const FEATURE_ORDER: readonly {
  id: FeatureId;
  Icon: IconComponent;
  featured?: boolean;
}[] = [
  { id: "ark", Icon: LayersIcon, featured: true },
  { id: "lightning", Icon: BoltIcon },
  { id: "boarding", Icon: GatewayIcon },
  { id: "custody", Icon: KeyIcon },
  { id: "pin", Icon: LockIcon },
  { id: "mobile", Icon: PhoneIcon },
] as const;

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-24 border-b border-border-default bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionBadge index="01" label={FEATURES.eyebrow} />

        <div className="mt-8 flex flex-col gap-4">
          <h2
            id="features-heading"
            className="heading-2 max-w-[680px] text-text"
          >
            {FEATURES.heading}
          </h2>
          <p className="body-3 max-w-[680px] text-text-muted">
            {FEATURES.lead}
          </p>
        </div>

        <AnimatedSection
          as="ul"
          className="mt-12 grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]"
        >
          {FEATURE_ORDER.map(({ id, Icon, featured }, i) => {
            const { title, description } = FEATURES.items[id];
            const number = String(i + 1).padStart(2, "0");
            const spanClass = featured
              ? "md:col-span-3 md:row-span-2"
              : "md:col-span-3 lg:col-span-2";

            return (
              <AnimatedItem
                as="li"
                key={id}
                className={`${spanClass} interactive-card rounded-2xl border border-border-default bg-surface-raised p-6 md:p-8`}
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex items-center justify-center rounded-xl border border-border-default bg-surface text-brand-text ${
                        featured ? "h-12 w-12" : "h-10 w-10"
                      }`}
                    >
                      <Icon className={featured ? "h-6 w-6" : "h-5 w-5"} />
                    </div>
                    <span className="caption-4 font-mono tabular-nums text-text-faint">
                      {number}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={
                        featured
                          ? "heading-4 text-text"
                          : "heading-6 text-text"
                      }
                    >
                      {title}
                    </h3>
                    <p
                      className={`mt-3 text-text-muted ${
                        featured ? "body-3 max-w-md" : "body-6"
                      }`}
                    >
                      {description}
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}

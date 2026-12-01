import { BRAND } from "../brand";
import { FINAL_CTA, HERO } from "../copy";
import { useLatestRelease } from "../release";
import { AnimatedItem, AnimatedSection } from "./AnimatedSection";
import { DownloadIcon, GithubIcon } from "./icons";

export function FinalCta() {
  const release = useLatestRelease();
  const href = release?.htmlUrl ?? BRAND.githubUrl;
  const label = release
    ? `${HERO.releaseCta} ${release.version}`
    : HERO.primaryCta;
  const Icon = release ? DownloadIcon : GithubIcon;

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-b border-border-default bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <AnimatedSection className="rounded-3xl border border-border-strong bg-surface-muted p-8 md:p-16">
          <AnimatedItem className="flex flex-col items-start gap-6">
            <p className="caption-3 font-mono uppercase tracking-[0.14em] text-brand-text">
              {FINAL_CTA.eyebrow}
            </p>
            <h2
              id="final-cta-heading"
              className="heading-2 max-w-[680px] text-text"
            >
              {FINAL_CTA.heading}
            </h2>
            <p className="body-3 max-w-[680px] text-text-muted">
              {FINAL_CTA.subhead}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable button-md inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-black hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
              <span className="caption-2 text-text-faint">
                {FINAL_CTA.reassurance}
              </span>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}

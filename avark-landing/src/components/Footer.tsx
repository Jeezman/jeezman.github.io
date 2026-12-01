import { Mark, Wordmark } from "../assets/brand";
import { BRAND, TAGLINE } from "../brand";
import { SECTIONS } from "../sections";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <a
              href="#top"
              className="pressable flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <Mark className="h-7 w-7" />
              <Wordmark size="text-xl" />
            </a>
            <p className="body-6 max-w-sm text-text-muted">{TAGLINE}</p>
          </div>

          <FooterColumn title="Product">
            {SECTIONS.map((section) => (
              <FooterLink key={section.id} href={`#${section.id}`}>
                {section.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Resources">
            <FooterLink href={BRAND.githubUrl} external>
              GitHub repository
            </FooterLink>
            <FooterLink href={BRAND.arkadeDocsUrl} external>
              Arkade documentation
            </FooterLink>
            <FooterLink href={`${BRAND.githubUrl}/releases`} external>
              Releases
            </FooterLink>
            <FooterLink href={`${BRAND.githubUrl}/issues`} external>
              Report an issue
            </FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border-default pt-6 caption-4 font-mono text-text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>Built on Arkade · Self custody Bitcoin</p>
          <p>© {year} Avark · MIT License</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="caption-3 mb-4 font-mono uppercase tracking-[0.12em] text-text-faint">
        {title}
      </h4>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" as const }
    : {};
  return (
    <li>
      <a
        href={href}
        className="body-6 rounded-sm text-text-muted transition-colors duration-200 hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        {...externalProps}
      >
        {children}
      </a>
    </li>
  );
}

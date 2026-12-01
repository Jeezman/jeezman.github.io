import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Mark, Wordmark } from "../assets/brand";
import { BRAND } from "../brand";
import { EASE_BASE } from "../motion";
import { SECTIONS, type SectionId } from "../sections";
import { ThemeToggle } from "../theme";
import { GithubIcon } from "./icons";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const reduceMotion = useReducedMotion();

  // Track which section is currently active in the viewport.
  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu when resizing into desktop range or pressing Escape.
  useEffect(() => {
    if (!open) return;

    const mql = window.matchMedia("(min-width: 768px)");
    const onResize = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    mql.addEventListener("change", onResize);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      mql.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary"
          className="floating-nav pointer-events-auto flex w-full max-w-2xl items-center justify-between gap-4 rounded-2xl px-4 py-2 md:w-auto md:max-w-none md:gap-6"
        >
          <a
            href="#top"
            className="pressable flex items-center gap-2 rounded-lg px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label={`${BRAND.name} home`}
          >
            <Mark className="h-6 w-6" />
            <Wordmark size="text-base" />
          </a>

          <div className="hidden md:flex items-center gap-1">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`pressable title-4 rounded-lg px-3 py-1.5 transition-[color,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    isActive
                      ? "bg-surface-raised text-text"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={BRAND.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable button-sm hidden md:inline-flex items-center gap-2 rounded-lg bg-brand-500 px-3 py-2 text-black hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <button
              type="button"
              className="pressable md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-default bg-surface-raised text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <MenuToggleIcon open={open} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.3, ease: EASE_BASE }}
            className="mobile-menu-surface fixed inset-0 z-40 flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {SECTIONS.map((section, idx) => {
                const isActive = activeSection === section.id;
                const delay = reduceMotion ? 0 : Math.min(idx * 0.06, 0.4);
                return (
                  <motion.li
                    key={section.id}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, transform: "translateY(24px)" }
                    }
                    animate={{ opacity: 1, transform: "translateY(0px)" }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, transform: "translateY(12px)" }
                    }
                    transition={{
                      duration: reduceMotion ? 0.15 : 0.45,
                      delay,
                      ease: EASE_BASE,
                    }}
                  >
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setOpen(false)}
                      className={`pressable heading-4 block rounded-xl px-4 py-3 ${
                        isActive
                          ? "bg-surface-raised text-text"
                          : "text-text-muted hover:text-text"
                      }`}
                    >
                      {section.label}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "translateY(24px)" }
              }
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0.15 : 0.45,
                delay: reduceMotion ? 0 : Math.min(SECTIONS.length * 0.06, 0.4),
                ease: EASE_BASE,
              }}
              className="flex flex-col gap-3 border-t border-border-default pt-6"
            >
              <a
                href={BRAND.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="pressable button-md inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-3 py-3 text-black hover:bg-brand-400"
              >
                <GithubIcon className="h-4 w-4" />
                Get Avark on GitHub
              </a>
              <p className="caption-4 text-center text-text-faint">
                Self custody · Arkade protocol · MIT license
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Morphing two line menu toggle that rotates cleanly between open and close. */
function MenuToggleIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative flex h-4 w-4 items-center justify-center">
      <span
        className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-y-0 rotate-45" : "-translate-y-[3.5px] rotate-0"
        }`}
      />
      <span
        className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-y-0 -rotate-45" : "translate-y-[3.5px] rotate-0"
        }`}
      />
    </span>
  );
}

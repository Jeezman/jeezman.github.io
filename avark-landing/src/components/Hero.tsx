import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useState } from "react";
import { Mark } from "../assets/brand";
import { BRAND } from "../brand";
import { HERO } from "../copy";
import { EASE_BASE, SPRING_CRITICALLY_DAMPED } from "../motion";
import { useLatestRelease, type ReleaseInfo } from "../release";
import {
  ArrowDownIcon,
  CheckIcon,
  DownloadIcon,
  GithubIcon,
} from "./icons";

type RailId = "ark" | "lightning" | "onchain";

interface ActivityEntry {
  id: string;
  label: string;
  meta: string;
  amount: string;
  positive?: boolean;
}

const RAIL_TABS: readonly { id: RailId; label: string }[] = [
  { id: "ark", label: "Ark" },
  { id: "lightning", label: "Lightning" },
  { id: "onchain", label: "On chain" },
] as const;

const INITIAL_ACTIVITY: Record<RailId, readonly ActivityEntry[]> = {
  ark: [
    {
      id: "ark-1",
      label: "VTXO renewal",
      meta: "Ark round · Instant",
      amount: "250,000 sats",
    },
    {
      id: "ark-2",
      label: "Split dinner",
      meta: "Ark address · 0.9s",
      amount: "+38,400 sats",
      positive: true,
    },
  ],
  lightning: [
    {
      id: "ln-1",
      label: "Morning espresso",
      meta: "Lightning swap · 1.2s",
      amount: "−4,200 sats",
    },
    {
      id: "ln-2",
      label: "Tip received",
      meta: "BOLT11 invoice · 0.8s",
      amount: "+15,000 sats",
      positive: true,
    },
  ],
  onchain: [
    {
      id: "oc-1",
      label: "Boarded to Ark",
      meta: "Base chain · 2 conf",
      amount: "+500,000 sats",
      positive: true,
    },
    {
      id: "oc-2",
      label: "Cold storage",
      meta: "UTXO settle · 6 conf",
      amount: "−210,000 sats",
    },
  ],
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const release = useLatestRelease();

  return (
    <section className="border-b border-border-default bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-28 pb-20 md:pt-36 md:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <motion.div
          className="flex flex-col items-start gap-6"
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: "translateY(24px)" }
          }
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: reduceMotion ? 0.2 : 0.6, ease: EASE_BASE }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-raised px-3 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-brand-500"
            />
            <span className="caption-4 font-mono text-text-muted">
              {HERO.eyebrow}
            </span>
          </div>

          <h1 className="heading-1 hero-heading-gradient max-w-[680px]">
            {HERO.headlineLines.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i < HERO.headlineLines.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p className="body-3 max-w-[680px] text-text-muted">
            {HERO.subhead}
          </p>

          <div className="mt-2 flex flex-col items-start gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <PrimaryCta release={release} />
              <a
                href="#how-it-works"
                className="pressable title-4 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-text-muted hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                {HERO.secondaryCta}
                <ArrowDownIcon className="h-4 w-4" />
              </a>
            </div>
            <ReleaseMeta release={release} />
          </div>

          <dl className="mt-4 grid w-full max-w-[520px] grid-cols-3 gap-4 border-t border-border-default pt-6">
            {HERO.proofItems.map((item) => (
              <div key={item.label}>
                <dt className="caption-5 font-mono text-text-faint">
                  {item.label}
                </dt>
                <dd className="title-4 mt-1 text-text">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: "translateY(32px)" }
          }
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{
            duration: reduceMotion ? 0.2 : 0.7,
            delay: reduceMotion ? 0 : 0.1,
            ease: EASE_BASE,
          }}
        >
          <WalletPreview />
        </motion.div>
      </div>
    </section>
  );
}

function PrimaryCta({ release }: { release: ReleaseInfo | null }) {
  const href = release?.htmlUrl ?? BRAND.githubUrl;
  const label = release
    ? `${HERO.releaseCta} ${release.version}`
    : HERO.primaryCta;
  const Icon = release ? DownloadIcon : GithubIcon;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="pressable button-md inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-black hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}

function ReleaseMeta({ release }: { release: ReleaseInfo | null }) {
  if (!release) return null;

  const date = new Date(release.publishedAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const assetCount = release.assets.length;
  const assetLabel = assetCount === 1 ? "1 asset" : `${assetCount} assets`;

  return (
    <a
      href={release.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="caption-4 inline-flex items-center gap-2 font-mono text-text-faint transition-colors duration-200 hover:text-text"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
      <span>{release.prerelease ? "Prerelease" : "Latest release"}</span>
      <span aria-hidden="true">·</span>
      <span>{date}</span>
      <span aria-hidden="true">·</span>
      <span>{assetLabel}</span>
    </a>
  );
}

/**
 * Interactive Avark wallet preview.
 * Lets visitors switch between Ark, Lightning, and On chain views and test
 * an instant off chain send right above the fold.
 */
function WalletPreview() {
  const reduceMotion = useReducedMotion();
  const [rail, setRail] = useState<RailId>("ark");
  const [sats, setSats] = useState(842_150);
  const [sendCount, setSendCount] = useState(0);
  const [justSettled, setJustSettled] = useState(false);

  const handleSimulateSend = () => {
    if (sats < 4_200) {
      setSats(842_150);
      setSendCount(0);
      setJustSettled(false);
      return;
    }
    setSats((prev) => prev - 4_200);
    setSendCount((prev) => prev + 1);
    setRail("ark");
    setJustSettled(true);
    window.setTimeout(() => setJustSettled(false), 1800);
  };

  const btcFormatted = (sats / 100_000_000).toFixed(8);
  const satsFormatted = sats.toLocaleString("en-US");

  const entries: ActivityEntry[] =
    rail === "ark" && sendCount > 0
      ? [
          {
            id: `demo-${sendCount}`,
            label: "Instant Ark spend",
            meta: "Settled in 0.8s · Demo",
            amount: "−4,200 sats",
          },
          ...INITIAL_ACTIVITY.ark.slice(0, 1),
        ]
      : [...INITIAL_ACTIVITY[rail]];

  return (
    <div
      aria-label="Interactive Avark wallet preview"
      className="mx-auto w-full max-w-md rounded-3xl border border-border-strong bg-surface-muted p-3"
    >
      {/* Inner screen uses nested radius: 24px (rounded-3xl) - 12px (p-3) = 12px (rounded-xl) */}
      <div className="flex flex-col gap-5 rounded-xl border border-border-default bg-surface p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mark className="h-5 w-5" />
            <span className="title-4 text-text">Main wallet</span>
          </div>
          <span className="caption-4 inline-flex items-center gap-1.5 rounded-lg border border-border-default bg-surface-raised px-2 py-1 font-mono text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
            Keychain locked
          </span>
        </div>

        <div className="rounded-xl border border-border-default bg-surface-raised p-4">
          <p className="caption-4 font-mono text-text-faint">Total balance</p>
          <p className="heading-4 mt-1 font-mono tabular-nums text-text">
            {satsFormatted}{" "}
            <span className="title-3 font-mono text-text-muted">sats</span>
          </p>
          <p className="caption-4 mt-1 font-mono tabular-nums text-text-faint">
            {btcFormatted} BTC · 0 channels to manage
          </p>
        </div>

        {/* Segmented rail switcher: outer rounded-xl (12px) - p-1 (4px) = inner rounded-lg (8px) */}
        <div
          role="tablist"
          aria-label="Payment rails"
          className="grid grid-cols-3 gap-1 rounded-xl border border-border-default bg-surface-muted p-1"
        >
          {RAIL_TABS.map((tab) => {
            const active = rail === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRail(tab.id)}
                className={`pressable caption-3 relative rounded-lg px-2 py-2 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  active ? "text-text" : "text-text-muted hover:text-text"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="wallet-rail-pill"
                    transition={
                      reduceMotion ? { duration: 0 } : SPRING_CRITICALLY_DAMPED
                    }
                    className="absolute inset-0 rounded-lg border border-border-strong bg-surface-raised"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <ul className="flex flex-col gap-2" aria-live="polite">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border-default bg-surface-raised px-3 py-3"
            >
              <div className="min-w-0">
                <p className="body-5 truncate text-text">{entry.label}</p>
                <p className="caption-5 font-mono text-text-faint">
                  {entry.meta}
                </p>
              </div>
              <span
                className={`caption-3 shrink-0 font-mono tabular-nums ${
                  entry.positive ? "text-accent-500" : "text-text"
                }`}
              >
                {entry.amount}
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleSimulateSend}
          className="pressable button-sm relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-border-strong bg-surface-raised px-3 py-2.5 text-text hover:bg-surface-raised-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <AnimatePresence mode="wait" initial={false}>
            {justSettled ? (
              <motion.span
                key="settled"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                transition={{ duration: 0.18, ease: EASE_BASE }}
                className="inline-flex items-center gap-2 text-accent-500"
              >
                <CheckIcon className="h-4 w-4" />
                Settled in 0.8s
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                transition={{ duration: 0.18, ease: EASE_BASE }}
                className="inline-flex items-center gap-2"
              >
                <span className="h-2 w-2 rounded-full bg-brand-500" />
                {sats < 4_200
                  ? "Reset preview balance"
                  : "Simulate 4,200 sat Ark spend"}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}

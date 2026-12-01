/**
 * Single source of truth for all user facing Avark landing page copy.
 * Keep copy specific, benefit driven, sentence case, and free of hyphens.
 */

export const HERO = {
  eyebrow: "Ark native Bitcoin wallet",
  headlineLines: ["Bitcoin without", "the waiting."],
  subhead:
    "A self custody Bitcoin wallet built on Arkade. Instant Lightning and Ark spends, keys stored in your device keychain, and zero custodians between you and your sats.",
  primaryCta: "Get Avark on GitHub",
  releaseCta: "Download",
  secondaryCta: "See how it works",
  proofItems: [
    { label: "Protocol", value: "Ark + Lightning" },
    { label: "Custody", value: "100% self custody" },
    { label: "License", value: "MIT open source" },
  ],
} as const;

export const FEATURES = {
  eyebrow: "Why Avark",
  heading: "A Bitcoin wallet built for daily spending.",
  lead: "Built on the Arkade protocol and paired with Lightning, designed so everyday payments feel instant while your keys stay on your device.",
  items: {
    ark: {
      title: "Instant Ark settlements",
      description:
        "Native VTXOs let you hold and spend Bitcoin off chain with settlements measured in seconds, while full custody stays with you.",
    },
    lightning: {
      title: "One tap Lightning spends",
      description:
        "Send and receive Lightning payments without opening channels or managing inbound liquidity. Avark handles swaps behind the scenes.",
    },
    boarding: {
      title: "Seamless boarding and settle",
      description:
        "On chain UTXOs live right beside your VTXOs. Settle to the base chain when fees are low and stay off chain when blocks are full.",
    },
    pin: {
      title: "PIN and biometrics",
      description:
        "Unlock through your device secure enclave with a PIN or Face ID. Keys stay encrypted locally and never touch a cloud server.",
    },
    custody: {
      title: "True self custody",
      description:
        "Your 12 word seed, your keys. No accounts to create, no recovery emails, and no custodian standing between you and your sats.",
    },
    mobile: {
      title: "Crafted for one hand",
      description:
        "Every screen is tuned for quick mobile payments on the move, with the same open source build available on macOS desktop.",
    },
  },
} as const;

export type FeatureId = keyof typeof FEATURES.items;

export const TAGLINE_REVEAL = {
  eyebrow: "Built for sovereign speed",
  statement:
    "Your bitcoin should move at the speed of a message, without ever leaving your keys.",
} as const;

export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  heading: "From install to first spend in under a minute.",
  lead: "No accounts, no emails, and no channel setup. Four clear steps from download to instant self custodial Bitcoin.",
  steps: [
    {
      title: "Create your wallet",
      description:
        "Install Avark, choose a PIN, and write down your 12 recovery words. Keys encrypt directly into your OS keychain.",
    },
    {
      title: "Receive Bitcoin",
      description:
        "Share a Lightning invoice, an Ark address, or an on chain boarding address. Incoming sats appear in seconds.",
    },
    {
      title: "Spend anywhere",
      description:
        "Pay Lightning invoices, Ark recipients, or on chain addresses. Avark selects the fastest, lowest fee rail automatically.",
    },
    {
      title: "Renew your VTXOs",
      description:
        "Refresh before expiry in a single tap so your off chain balance stays spendable with zero manual bookkeeping.",
    },
  ],
} as const;

export const SECURITY = {
  eyebrow: "Security",
  heading: "Your keys. Your device. Your rules.",
  lead: "Avark is non custodial from the first line of code. Your 12 words, your hardware keychain, and public MIT source mean nothing depends on a company staying online.",
  cta: "Inspect the source on GitHub",
  pillars: [
    {
      title: "Non custodial by design",
      description:
        "No company holds your balance or signs on your behalf. Even if Avark disappeared tomorrow, your sats remain yours to spend.",
    },
    {
      title: "12 word local seed",
      description:
        "Generated directly on your device. Back it up on paper or steel; Avark never sees, stores, or transmits your recovery phrase.",
    },
    {
      title: "Hardware backed keychain",
      description:
        "Keys are stored inside iOS Keychain, Android Keystore, or macOS Keychain, protected by your device secure enclave.",
    },
    {
      title: "PIN and biometric lock",
      description:
        "Every unlock stays local to your hardware with no shared secrets and no cloud backup required.",
    },
    {
      title: "Open source and auditable",
      description:
        "Every commit is public under the MIT license. Read the code, verify the build, or open a pull request at any time.",
    },
  ],
} as const;

export const FAQ = {
  eyebrow: "FAQ",
  heading: "Questions, answered.",
  lead: "Straight answers on how Ark, Lightning, and self custody work inside Avark.",
  items: [
    {
      question: "What is Ark?",
      answer:
        "Ark is a Bitcoin layer 2 protocol that lets you hold and spend Bitcoin off chain while keeping full self custody. Payments settle in seconds and batch to the Bitcoin base chain periodically. Avark is built natively on top of Arkade.",
    },
    {
      question: "Is Avark custodial?",
      answer:
        "No. Avark is completely self custodial. Your 12 word seed is generated on your device and never leaves it. Nobody can freeze, censor, or move your funds.",
    },
    {
      question: "Which platforms does Avark support?",
      answer:
        "Avark is designed mobile first for iOS and Android, with a native macOS desktop build available today. Linux and Windows builds are on the roadmap.",
    },
    {
      question: "When does it launch?",
      answer:
        "Public beta releases are published directly on GitHub. Watch the repository for the latest builds, release notes, and platform binaries.",
    },
    {
      question: "How do I back up my wallet?",
      answer:
        "On first launch, Avark generates 12 recovery words. Write them down on paper or metal. If you lose your phone, you can restore your balance on a new install with those 12 words.",
    },
    {
      question: "How is this different from a Lightning wallet?",
      answer:
        "Traditional Lightning wallets require managing channels, inbound liquidity, and uptime. Avark uses Ark VTXOs for off chain balances and bridges to Lightning automatically when you pay or receive an invoice.",
    },
    {
      question: "Is Avark open source?",
      answer:
        "Yes. Every line of code is public on GitHub under the MIT license. You can inspect the implementation, report issues, or contribute patches.",
    },
    {
      question: "What happens if the Avark project stops?",
      answer:
        "Your seed belongs to you. Any Ark compatible wallet can restore from your 12 words, and you can unilaterally exit to the Bitcoin base chain without our permission.",
    },
  ],
} as const;

export const FINAL_CTA = {
  eyebrow: "Start with Avark",
  heading: "Take custody without the friction.",
  subhead:
    "Free, open source, and MIT licensed. Download the latest release or inspect every line on GitHub.",
  reassurance: "No account required · MIT licensed · 12 word local backup",
} as const;

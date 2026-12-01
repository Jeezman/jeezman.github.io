import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { FAQ as FAQ_COPY } from "../copy";
import { EASE_BASE } from "../motion";
import { ChevronDownIcon } from "./icons";
import { SectionBadge } from "./SectionBadge";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-b border-border-default bg-surface-muted"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionBadge index="04" label={FAQ_COPY.eyebrow} />

        <div className="mt-8 flex flex-col gap-4">
          <h2 id="faq-heading" className="heading-2 max-w-[680px] text-text">
            {FAQ_COPY.heading}
          </h2>
          <p className="body-3 max-w-[680px] text-text-muted">
            {FAQ_COPY.lead}
          </p>
        </div>

        <ul className="mt-12 flex flex-col gap-3">
          {FAQ_COPY.items.map((item, i) => (
            <FaqItem
              key={item.question}
              index={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              onToggle={() =>
                setOpenIndex((current) => (current === i ? null : i))
              }
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqItem({
  index,
  question,
  answer,
  isOpen,
  onToggle,
}: {
  index: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const buttonId = `faq-trigger-${index}`;
  const panelId = `faq-panel-${index}`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <li className="rounded-2xl border border-border-default bg-surface-raised">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="pressable flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <div className="flex items-baseline gap-4">
            <span className="caption-4 shrink-0 font-mono tabular-nums text-text-faint">
              {number}
            </span>
            <span className="title-2 text-text">{question}</span>
          </div>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.24, ease: EASE_BASE }
            }
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-default bg-surface text-text-muted"
          >
            <ChevronDownIcon className="h-4 w-4" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={
              reduceMotion
                ? { opacity: 1, height: "auto" }
                : { opacity: 0, height: 0 }
            }
            animate={{ opacity: 1, height: "auto" }}
            exit={
              reduceMotion
                ? { opacity: 1, height: "auto" }
                : { opacity: 0, height: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: EASE_BASE }
            }
            className="overflow-hidden"
          >
            <p className="body-6 px-6 pb-6 pt-0 text-text-muted md:pl-14 md:pr-16">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

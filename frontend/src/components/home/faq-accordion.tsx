"use client";

import * as React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How does SoftZoof price projects for Indian and international clients?",
    a: "We offer both fixed-milestone pricing for well-defined scopes and monthly dedicated retainers for evolving products, billed transparently in INR or USD.",
  },
  {
    q: "Do we receive full ownership of the source code and intellectual property?",
    a: "Yes. Upon milestone completion, you receive full ownership of the Git repository, database migrations, design assets, and cloud deployment configurations.",
  },
  {
    q: "How involved is the founder during development?",
    a: "Every engagement has direct architectural and product oversight from our founder—from initial technical scoping through weekly staging reviews and production launch.",
  },
  {
    q: "Can you take an existing prototype or MVP to production?",
    a: "Yes. We regularly audit, refactor, and harden early prototypes into secure, multi-tenant production applications with proper database constraints, RLS, and automated tests.",
  },
  {
    q: "What happens after the product launches?",
    a: "We provide a post-launch stabilization window, clear technical documentation, and optional ongoing engineering retainers for new features and performance monitoring.",
  },
];

export function FaqAccordion() {
  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue="item-0"
      className="mt-10 space-y-3"
    >
      {FAQS.map((faq, idx) => (
        <Accordion.Item
          key={faq.q}
          value={`item-${idx}`}
          className="overflow-hidden rounded-2xl border border-[#E2E5E9] bg-white transition-colors"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-bold text-[#111827] sm:text-lg cursor-pointer">
              <span>{faq.q}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[#4B5563] transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#0052CC]" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-6 pb-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            {faq.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

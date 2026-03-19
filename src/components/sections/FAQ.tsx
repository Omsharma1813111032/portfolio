"use client";

import { useState } from "react";

import { Container } from "@/components/ui/Container";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "I design and build responsive, modern web interfaces with product-focused UX and clean architecture.",
  },
  {
    question: "Do you build full-stack projects?",
    answer: "Yes. I mostly focus on frontend quality but can deliver full-stack features end-to-end.",
  },
  {
    question: "How quickly can we start?",
    answer: "Usually within a few days after scope, expectations, and milestones are aligned.",
  },
  {
    question: "Is this chatbot connected to backend?",
    answer: "For this portfolio version, chat is local and frontend-only by design.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-space">
      <Container className="max-w-3xl">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-text-secondary">FAQ</p>
        <h2 className="mb-8 text-center font-heading text-4xl text-text-primary">Frequently Asked Questions</h2>

        <div className="overflow-hidden rounded-2xl border border-border bg-[#050b13]">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question} className="border-b border-border last:border-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-text-primary"
                >
                  {item.question}
                  <span className="text-accent">{open ? "−" : "+"}</span>
                </button>
                {open ? <p className="px-5 pb-4 text-sm text-text-secondary">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

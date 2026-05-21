// app/components/FAQSection.tsx
"use client";
import { useState } from "react";

interface FAQ {
  question: string;
  answer: string;
}
interface FAQSectionProps {
  faqs: FAQ[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) =>
    setOpenIndex((cur) => (cur === idx ? null : idx));

  return (
    <section id="faqs" className="py-12 scroll-mt-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h2>
        <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
          Find answers to common questions about our services
        </p>

        <div className="space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-colors card-shadow"
              >
                {/* Header */}
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 flex items-center justify-between font-semibold text-lg hover:text-accent transition-colors"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {/* Content */}
                <div
                  className={`bg-muted/30 text-muted-foreground leading-relaxed px-6 transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid grid-rows-[1fr]" : "grid grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden py-0">
                    <div className={`pb-6 ${isOpen ? "pt-0" : ""}`}>
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

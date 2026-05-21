"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

export default function CompanyFAQ({ faqs, companyName }: {
  faqs: FAQ[];
  companyName: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Common questions about {companyName}
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="card-shadow border-l-4 border-accent overflow-hidden hover:shadow-xl transition-all bg-gradient-to-br from-card to-muted/20"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/30 transition-colors group"
              >
                <h3 className="text-lg font-bold text-foreground pr-4 group-hover:text-accent transition-colors">
                  {faq.question}
                </h3>

                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                    openIndex === index
                      ? "bg-gradient-to-br from-accent to-secondary shadow-lg"
                      : "bg-muted group-hover:bg-accent/20"
                  }`}
                >
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-white" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-foreground group-hover:text-accent" />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 pt-2 bg-gradient-to-br from-muted/50 to-muted/30 border-t border-accent/20">
                  <p className="text-foreground leading-relaxed text-lg">
                    {faq.answer}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

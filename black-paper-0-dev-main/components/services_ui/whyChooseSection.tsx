// app/components/WhyChooseSection.tsx

import { Card, CardContent } from "@/components/ui/card";

interface Benefit {
  text: string;
}

interface WhyChooseSectionProps {
  benefits?: Benefit[];
}

export default function WhyChooseSection({ benefits }: WhyChooseSectionProps) {
  // ✅ Default fallback benefits
  const defaultBenefits: Benefit[] = [
    { text: "Get Your Expert Guidance & Update on your WhatsApp" },
    { text: "Get Only 2 sets of proof of legal business" },
    { text: "Easy govt. fee payments — no hidden charges" },
    { text: "Transparent Pricing" },
    { text: "10,000+ Businesses served" },
    { text: "500+ Google reviews" },
  ];

  // ✅ Use provided benefits or fallback to default
  const items = benefits && benefits.length > 0 ? benefits : defaultBenefits;

  return (
    <section className="py-10 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="card-shadow bg-card border-border">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6 text-accent">Why us?</h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {items.map((benefit, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span className="text-foreground">{benefit.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

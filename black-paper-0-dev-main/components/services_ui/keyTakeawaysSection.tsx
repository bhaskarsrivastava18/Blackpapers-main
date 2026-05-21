// app/components/KeyTakeawaysSection.tsx

import { Card, CardContent } from "@/components/ui/card";

interface Takeaway {
  text: string;
}

interface KeyTakeawaysSectionProps {
  takeaways: Takeaway[];
}

export default function KeyTakeawaysSection({ takeaways }: KeyTakeawaysSectionProps) {
  return (
    <section className="py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="card-shadow bg-primary text-primary-foreground border-accent">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-8 italic">Key Takeaways!</h2>
            <ul className="space-y-4">
              {takeaways.map((takeaway, idx) => (
                <li 
                  key={idx} 
                  className="flex items-start hover:text-accent transition-colors cursor-pointer group"
                >
                  <span className="text-accent mr-3 mt-1 group-hover:scale-110 transition-transform">▸</span>
                  <span>{takeaway.text}</span>
                </li>
              ))}
            </ul>
            <p className="text-right text-sm text-primary-foreground/70 mt-8 italic">
              Excited to know more about? Read Below...
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
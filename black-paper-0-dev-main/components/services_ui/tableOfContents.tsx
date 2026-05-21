// app/components/TableOfContents.tsx

"use client";

import { Card, CardContent } from "@/components/ui/card";

interface TableOfContentsProps {
  items: string[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const midpoint = Math.ceil(items.length / 2);
  const firstColumn = items.slice(0, midpoint);
  const secondColumn = items.slice(midpoint);

  return (
    <section className="py-10 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="card-shadow bg-card border-border">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-8 border-b border-border pb-4 text-foreground text-center">
              Table of Content with Links
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Column */}
              <div className="space-y-2">
                {firstColumn.map((item, idx) => (
                  <a
                    key={idx}
                    href={`#${item.toLowerCase().replace(/\s+/g, "-").replace(/[?]/g, "")}`}
                    className="block text-sm hover:text-accent transition-all py-3 px-4 rounded hover:bg-muted cursor-pointer border-l-2 border-transparent hover:border-accent hover:pl-6 text-muted-foreground"
                  >
                    <span className="text-accent font-semibold mr-2">{idx + 1}.</span>
                    <span>{item}</span>
                  </a>
                ))}
              </div>

              {/* Second Column */}
              <div className="space-y-2">
                {secondColumn.map((item, idx) => (
                  <a
                    key={midpoint + idx}
                    href={`#${item.toLowerCase().replace(/\s+/g, "-").replace(/[?]/g, "")}`}
                    className="block text-sm hover:text-accent transition-all py-3 px-4 rounded hover:bg-muted cursor-pointer border-l-2 border-transparent hover:border-accent hover:pl-6 text-muted-foreground"
                  >
                    <span className="text-accent font-semibold mr-2">{midpoint + idx + 1}.</span>
                    <span>{item}</span>
                  </a>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

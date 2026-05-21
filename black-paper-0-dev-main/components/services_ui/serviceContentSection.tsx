// app/components/ServiceContentSection.tsx

interface ServiceContentProps {
  content: string;
}

export default function ServiceContentSection({ content }: ServiceContentProps) {
  return (
    <section className="py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-muted/30 border border-accent/20 p-8 rounded-lg">
          <p className="text-base leading-relaxed mb-6 text-foreground">
            {content}
          </p>

          {/* Bottom Navigation */}
          <div className="flex flex-wrap items-center gap-4 text-sm border-t border-accent/20 pt-4 mt-4 text-muted-foreground">
            <span className="font-semibold text-foreground">Reading Time: 5 Mins</span>
            <span>|</span>
            <button className="hover:text-accent transition-colors">Listen Summary</button>
            <span>|</span>
            <button className="hover:text-accent transition-colors">Listen Complete</button>
            <span>|</span>
            <button className="hover:text-accent transition-colors">Learn from Videos</button>
            <span>|</span>
            <button className="hover:text-accent transition-colors">Consult our BGC</button>
          </div>
        </div>
      </div>
    </section>
  );
}
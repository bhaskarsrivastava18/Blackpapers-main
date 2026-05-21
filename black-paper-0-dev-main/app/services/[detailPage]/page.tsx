import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import FAQSection from "@/components/services_ui/faqSection";
import KeyTakeawaysSection from "@/components/services_ui/keyTakeawaysSection";
import ServiceContentSection from "@/components/services_ui/serviceContentSection";
import ServiceHeroSection from "@/components/services_ui/serviceHeroSection";
import TableOfContents from "@/components/services_ui/tableOfContents";
import WhyChooseSection from "@/components/services_ui/whyChooseSection";
import DetailedSections from "@/components/services_ui/detailedSections";
import Testimonials from "@/components/testimonials";
import PartnersSection from "@/components/ui/partners-section";
import CTASection from "@/components/cta-section";
import VideoMarquee from "@/components/VideoMarquee";

type Service = {
  slug: string;
  seo?: { title?: string; description?: string; keywords?: string[] };
  hero: {
    title: string;
    author?: string;
    lastUpdated?: string;
    servicesCount?: string;
    rating?: string;
    readers?: string;
  };
  intro?: string;
  whyChoose?: string[];
  takeaways?: string[];
  videos?: { title: string; url: string; thumbnail?: string }[];
  toc?: string[];
  sections?: {
    // DetailedSections data:
    definition?: { text: string };
    objectiveOfRegistration?: { intro: string; points: string[] };
    eligibility?: { text: string };
    benefits?: string[];
    documentsRequired?: string[];
    process?: string[];
    whenToApply?: string;
    outputDocuments?: string[];
    serviceCompletionTime?: string;
    otherCompliances?: { title: string; desc: string }[];
    conclusion?: { text: string };
    resources?: string[];
    sources?: { label: string; href?: string }[];
    peopleAlsoRead?: string[];

    // already used separately:
    faqs?: { question: string; answer: string }[];
    partners?: { name: string; logo: string; href: string }[];
  };
};

type MarkdownService = {
  content: string;
  title: string;
  description: string;
};

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function stripMarkdownMeta(content: string) {
  return content
    .replace(/\n?## SEO Title\n[\s\S]*?(?=\n## )/i, "\n")
    .replace(/\n?## Meta Description\n[\s\S]*?(?=\n## )/i, "\n")
    .replace(/\n?## URL Slug\n[\s\S]*?(?=\n## )/i, "\n")
    .replace(/\n?## Featured Snippet Summary\n([\s\S]*?)(?=\n---|\n## )/i, (_match, summary) => {
      const text = summary.trim();
      return text ? `\n> ${text}\n\n` : "\n";
    })
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function extractMarkdownTitle(content: string, slug: string) {
  const h1 = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  return h1 || `${titleFromSlug(slug)} | BlackPapers`;
}

function extractMarkdownDescription(content: string) {
  const explicit = content.match(/## Meta Description\n([\s\S]*?)(?=\n## |\n---|$)/i)?.[1]?.trim();
  if (explicit) return explicit.replace(/^`|`$/g, "");

  const paragraph = content
    .replace(/^#.*$/gm, "")
    .split(/\n{2,}/)
    .map((part) => part.replace(/[`*_>#|-]/g, "").trim())
    .find((part) => part.length > 80);

  return paragraph?.slice(0, 160) || "";
}

function loadMarkdownService(slug: string): MarkdownService | null {
  if (!slug) return null;

  const file = path.join(process.cwd(), "data", "blogs", `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, "utf8");
  return {
    content: stripMarkdownMeta(raw),
    title: extractMarkdownTitle(raw, slug),
    description: extractMarkdownDescription(raw),
  };
}

export async function generateMetadata({
  params,
}: {
  params: { detailPage: string };
}): Promise<Metadata> {
  const markdown = loadMarkdownService(params.detailPage);

  if (markdown) {
    return {
      title: markdown.title,
      description: markdown.description,
    };
  }

  return {
    title: `${titleFromSlug(params.detailPage)} | BlackPapers`,
  };
}

// function loadService(slug: string): Service | null {
//   const file = path.join(
//     process.cwd(),
//     "data",
//     "services",
//     "service-blog.json"
//   );
//   console.log(
//     "Exists:",
//     fs.existsSync(
//       path.join(process.cwd(), "data", "services", "service-blog.json")
//     )
//   );

//   const raw = fs.readFileSync(file, "utf8");
//   const { services } = JSON.parse(raw) as { services: Service[] };

//   return services.find((s) => s.slug === slug) ?? null;
// }

async function loadService(slug: string): Promise<Service | null> {
  if (!slug) return null;

  try {
    const res = await fetch(`http://72.61.78.86:2201/api/services/${slug}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000), // Don't wait too long
    });

    if (res.ok) {
      const data = await res.json();
      return mapStrapiService(data?.data);
    }
  } catch (err) {
    console.warn("Service fetch failed or timed out, falling back to local data:", slug);
  }

  // Fallback to local data
  try {
    const file = path.join(process.cwd(), "data", "services", "service-blog.json");
    if (fs.existsSync(file)) {
      const raw = fs.readFileSync(file, "utf8");
      const { services } = JSON.parse(raw) as { services: Service[] };
      return services.find((s) => s.slug === slug) ?? null;
    }
  } catch (err) {
    console.error("Local service data load failed:", err);
  }

  return null;
}

function mapStrapiService(apiData: any): Service {
  return {
    slug: apiData.slug,

    seo: apiData.seo
      ? {
          title: apiData.seo.title,
          description: apiData.seo.description,
          keywords: apiData.seo.keywords ?? [],
        }
      : undefined,

    hero: {
      title: apiData.hero?.title,
      author: apiData.hero?.author,
      lastUpdated: apiData.hero?.lastUpdated,
      servicesCount: apiData.hero?.servicesCount,
      rating: apiData.hero?.rating,
      readers: apiData.hero?.readers,
    },

    intro: apiData.definitionText,

    whyChoose: apiData.whyChoose?.map((i: any) => i.items) ?? [],

    takeaways: apiData.takeaways?.map((i: any) => i.items) ?? [],

    videos:
      apiData.videos?.map((v: any) => ({
        title: v.title ?? "",
        url: v.url ?? "",
        thumbnail: v.thumbnail ?? undefined,
      })) ?? [],

    toc: apiData.toc?.map((t: any) => t.label ?? "") ?? [],

    sections: {
      definition: apiData.definitionText
        ? { text: apiData.definitionText }
        : undefined,

      objectiveOfRegistration: apiData.objectiveIntro
        ? {
            intro: apiData.objectiveIntro,
            points: apiData.objectivePoints?.map((i: any) => i.items) ?? [],
          }
        : undefined,

      eligibility: apiData.eligibilityText
        ? { text: apiData.eligibilityText }
        : undefined,

      benefits: apiData.benefits?.map((i: any) => i.items) ?? [],

      documentsRequired:
        apiData.documentsRequired?.map((i: any) => i.items) ?? [],

      process: apiData.process?.map((i: any) => i.items) ?? [],

      whenToApply: apiData.whenToApply,

      outputDocuments: apiData.outputDocuments?.map((i: any) => i.items) ?? [],

      serviceCompletionTime: apiData.serviceCompletionTime,

      otherCompliances:
        apiData.otherCompliances?.map((c: any) => ({
          title: c.title,
          desc: c.description,
        })) ?? [],

      conclusion: apiData.conclusionText
        ? { text: apiData.conclusionText }
        : undefined,

      faqs:
        apiData.faqs?.map((f: any) => ({
          question: f.question,
          answer: f.answer,
        })) ?? [],

      partners:
        apiData.partners?.map((p: any) => ({
          name: p.name,
          logo: p.logo,
          href: p.href,
        })) ?? [],
    },
  };
}

export default async function Page({
  params,
}: {
  params: { detailPage: string };
}) {
  const markdown = loadMarkdownService(params.detailPage);

  if (markdown) {
    return <MarkdownServicePage markdown={markdown} />;
  }

  const service = await loadService(params.detailPage);
  if (!service) {
    return (
      <main className="min-h-screen bg-background pt-20">
        <div className="max-w-3xl mx-auto p-8">Service not found.</div>
      </main>
    );
  }

  const {
    hero,
    intro = "",
    whyChoose = [],
    takeaways = [],
    videos = [],
    toc = [],
    sections = {},
  } = service;

  return (
    <main className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <ServiceHeroSection {...hero} />

      {/* Intro content */}
      {intro && <ServiceContentSection content={intro} />}

      {/* Why Choose */}
      {whyChoose.length > 0 && (
        <WhyChooseSection benefits={whyChoose.map((text) => ({ text }))} />
      )}

      {/* Key Takeaways */}
      {takeaways.length > 0 && (
        <KeyTakeawaysSection takeaways={takeaways.map((text) => ({ text }))} />
      )}

      {/* {console.log(">>vidoes>>",videos.length)} */}

      {/* Videos */}
      {videos.length > 0 && (
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6"> */}
            <VideoMarquee videos={videos} />

            {/* </div> */}
          </div>
        </section>
      )}

      {/* TOC */}
      {/* {console.log(">>>TOC<<",toc)} */}
      {toc.length > 0 && <TableOfContents items={toc} />}

      {/* Detailed Sections (your existing component can stay static or accept JSON) */}
      {sections && <DetailedSections data={sections} />}

      {/* Testimonials */}
      <Testimonials />

      {/* Partners */}
      {sections.partners && sections.partners.length > 0 && (
        <PartnersSection partners={sections.partners} autoPlayIfMoreThan={4} />
      )}

      {/* FAQs */}
      {sections.faqs && sections.faqs.length > 0 && (
        <FAQSection faqs={sections.faqs} />
      )}

      {/* CTA */}
      <CTASection />
    </main>
  );
}

function MarkdownServicePage({ markdown }: { markdown: MarkdownService }) {
  return (
    <main className="min-h-screen bg-background pt-36 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 pt-2">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card shadow-sm text-sm font-medium text-muted-foreground hover:text-accent hover:border-accent/40 hover:shadow-md transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Services</span>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 relative">
          <div className="w-full lg:w-2/3">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground mb-8 border-b border-border pb-4">
              <span>Written By: Professionals</span>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <span>Updated: Recently</span>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <span className="text-accent">★ 4.8+ Google Reviews</span>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <span>10,000+ Readers</span>
            </div>

            <article className="max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight tracking-tight"
                      {...props}
                    />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2
                      className="text-3xl font-bold text-primary mt-12 mb-6 border-b border-border pb-2"
                      {...props}
                    />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3
                      className="text-2xl font-semibold text-foreground mt-8 mb-4"
                      {...props}
                    />
                  ),
                  h4: ({ node, ...props }) => (
                    <h4
                      className="text-xl font-medium text-foreground mt-6 mb-3"
                      {...props}
                    />
                  ),
                  p: ({ node, ...props }) => (
                    <p
                      className="text-lg text-muted-foreground leading-relaxed mb-6"
                      {...props}
                    />
                  ),
                  a: ({ node, ...props }) => (
                    <a
                      className="text-accent font-medium hover:text-accent/80 underline underline-offset-4 transition-colors"
                      {...props}
                    />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul
                      className="list-disc pl-6 mb-6 space-y-2 text-lg text-muted-foreground marker:text-accent"
                      {...props}
                    />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol
                      className="list-decimal pl-6 mb-6 space-y-2 text-lg text-muted-foreground marker:text-primary"
                      {...props}
                    />
                  ),
                  blockquote: ({ node, children, ...props }) => (
                    <blockquote
                      className="my-8 pl-6 border-l-4 border-accent bg-accent/5 py-4 pr-4 rounded-r-lg shadow-sm"
                      {...props}
                    >
                      <div className="text-lg italic font-medium text-foreground">
                        {children}
                      </div>
                    </blockquote>
                  ),
                  table: ({ node, ...props }) => (
                    <div className="my-10 w-full overflow-x-auto rounded-xl border border-border shadow-sm">
                      <table className="w-full text-left border-collapse" {...props} />
                    </div>
                  ),
                  thead: ({ node, ...props }) => (
                    <thead className="bg-muted/50 border-b border-border" {...props} />
                  ),
                  tbody: ({ node, ...props }) => (
                    <tbody className="divide-y divide-border bg-card" {...props} />
                  ),
                  tr: ({ node, ...props }) => (
                    <tr className="hover:bg-muted/30 transition-colors" {...props} />
                  ),
                  th: ({ node, ...props }) => (
                    <th
                      className="px-6 py-4 text-sm font-bold text-foreground uppercase tracking-wider"
                      {...props}
                    />
                  ),
                  td: ({ node, ...props }) => (
                    <td
                      className="px-6 py-4 text-sm text-muted-foreground align-top"
                      {...props}
                    />
                  ),
                  hr: ({ node, ...props }) => (
                    <hr className="my-12 border-t-2 border-border/50" {...props} />
                  ),
                  strong: ({ node, ...props }) => (
                    <strong className="font-bold text-foreground" {...props} />
                  ),
                  code: ({ node, inline, ...props }: any) =>
                    inline ? (
                      <code
                        className="bg-muted px-1.5 py-0.5 rounded-md text-sm font-mono text-accent"
                        {...props}
                      />
                    ) : (
                      <code
                        className="block bg-[#1e1e1e] text-white p-4 rounded-xl overflow-x-auto text-sm font-mono my-6 shadow-md"
                        {...props}
                      />
                    ),
                }}
              >
                {markdown.content}
              </ReactMarkdown>
            </article>
          </div>

          <aside className="w-full lg:w-1/3">
            <div className="sticky top-28 space-y-6">
              <div className="premium-card rounded-2xl overflow-hidden border-2 border-accent/20 shadow-xl">
                <div className="bg-gradient-to-r from-primary to-secondary p-6 text-center">
                  <h3 className="text-xl font-bold text-primary-foreground">
                    Need help with this service?
                  </h3>
                  <p className="text-sm text-primary-foreground/80 mt-2">
                    Talk to BlackPapers professionals for practical guidance.
                  </p>
                </div>

                <div className="p-6 bg-card">
                  <Link
                    href="/contact"
                    className="block w-full btn-gradient text-white font-bold py-3 rounded-md text-center shadow-lg hover:shadow-xl transition-all"
                  >
                    Book Free Consultation
                  </Link>
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    Transparent process, dedicated updates, and expert support.
                  </p>
                </div>
              </div>

              <div className="premium-card rounded-2xl p-6 shadow-lg border-border border">
                <h4 className="font-bold text-lg text-foreground mb-4 border-b border-border pb-2">
                  Why Choose BlackPapers?
                </h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {[
                    "Professional CA, CS, legal and compliance guidance",
                    "Transparent pricing and no hidden fees",
                    "Dedicated WhatsApp updates",
                    "Documentation, filing, and query support",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <CTASection />
    </main>
  );
}

// // (optional) SSG
// export async function generateStaticParams() {
//   const file = path.join(process.cwd(), "data", "services", "index.json");
//   const raw = fs.readFileSync(file, "utf8");
//   const { services } = JSON.parse(raw) as { services: Service[] };
//   return services.map((s) => ({ detailPage: s.slug }));
// }

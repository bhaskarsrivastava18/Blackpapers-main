import fs from 'fs/promises';
import path from 'path';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import CTASection from '@/components/cta-section';

export async function generateMetadata({ params }: { params: { detailPage: string } }) {
  const filePath = path.join(process.cwd(), 'data', 'blogs', `${params.detailPage}.md`);
  try {
    const rawContent = await fs.readFile(filePath, 'utf8');
    const titleMatch = rawContent.match(/# 1\. SEO TITLE\n([^\n]+)/);
    const descMatch = rawContent.match(/# 2\. META DESCRIPTION\n([^\n]+)/);
    return {
      title: titleMatch ? titleMatch[1].trim() : `${params.detailPage} Guide | BlackPapers`,
      description: descMatch ? descMatch[1].trim() : '',
    };
  } catch (e) {
    return {
      title: 'Service Guide | BlackPapers',
    };
  }
}

export default async function ServiceGuidePage({ params }: { params: { detailPage: string } }) {
  const filePath = path.join(process.cwd(), 'data', 'blogs', `${params.detailPage}.md`);
  let content = '';

  try {
    content = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    return (
      <main className="min-h-screen bg-background pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-4">Guide Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The guide for "{params.detailPage}" is currently being generated or does not exist.
          </p>
          <Link href="/services">
            <button className="btn-gradient px-6 py-2 rounded-md text-white font-medium inline-flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </button>
          </Link>
        </div>
      </main>
    );
  }

  // Parse the metadata out of the content so it doesn't render in the UI
  // We want to skip sections 1, 2, 3, and 4. Start rendering from 5 onwards or just strip them.
  let displayContent = content;
  
  // A simple way to strip the specific meta headers that were generated
  const splitContent = content.split('# 5. INTRODUCTION');
  if (splitContent.length > 1) {
    displayContent = '# Introduction\n' + splitContent[1];
  } else {
    // Fallback if the exact heading '# 5. INTRODUCTION' wasn't used
    // Try to remove everything before the first actual content header
    const fallbackSplit = content.split('---');
    if (fallbackSplit.length >= 2) {
      displayContent = fallbackSplit.slice(1).join('---').trim();
    }
  }

  // Remove the numbering from headers like "# 6. QUICK HIGHLIGHTS SECTION" -> "# Quick Highlights Section"
  displayContent = displayContent.replace(/# \d+\.\s/g, '# ');

  return (
    <main className="min-h-screen bg-background pt-36 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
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
          
          {/* LEFT COLUMN: Main Content */}
          <div className="w-full lg:w-2/3">
            
            {/* Meta Information Bar (Matches wireframe) */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground mb-8 border-b border-border pb-4">
              <span>Written By: Professionals</span>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <span>Updated: Recently</span>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <span className="text-accent">★ 4.8+ Google Reviews</span>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <span>10,000+ Readers</span>
            </div>

            {/* Markdown Content rendered via ReactMarkdown and styled with Tailwind */}
            <article className="max-w-none">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]} 
                rehypePlugins={[rehypeRaw]}
                components={{
                  h1: ({node, ...props}) => <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight tracking-tight" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-3xl font-bold text-primary mt-12 mb-6 border-b border-border pb-2" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-2xl font-semibold text-foreground mt-8 mb-4" {...props} />,
                  h4: ({node, ...props}) => <h4 className="text-xl font-medium text-foreground mt-6 mb-3" {...props} />,
                  p: ({node, ...props}) => <p className="text-lg text-muted-foreground leading-relaxed mb-6" {...props} />,
                  a: ({node, ...props}) => <a className="text-accent font-medium hover:text-accent/80 underline underline-offset-4 transition-colors" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-2 text-lg text-muted-foreground marker:text-accent" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-lg text-muted-foreground marker:text-primary font-medium" {...props} />,
                  li: ({node, ...props}) => <li className="" {...props} />,
                  blockquote: ({node, children, ...props}) => (
                    <blockquote className="my-8 pl-6 border-l-4 border-accent bg-accent/5 py-4 pr-4 rounded-r-lg shadow-sm" {...props}>
                      <div className="text-lg italic font-medium text-foreground">
                        {children}
                      </div>
                    </blockquote>
                  ),
                  table: ({node, ...props}) => (
                    <div className="my-10 w-full overflow-x-auto rounded-xl border border-border shadow-sm">
                      <table className="w-full text-left border-collapse" {...props} />
                    </div>
                  ),
                  thead: ({node, ...props}) => <thead className="bg-muted/50 border-b border-border" {...props} />,
                  tbody: ({node, ...props}) => <tbody className="divide-y divide-border bg-card" {...props} />,
                  tr: ({node, ...props}) => <tr className="hover:bg-muted/30 transition-colors" {...props} />,
                  th: ({node, ...props}) => <th className="px-6 py-4 text-sm font-bold text-foreground uppercase tracking-wider" {...props} />,
                  td: ({node, ...props}) => <td className="px-6 py-4 text-sm text-muted-foreground align-top" {...props} />,
                  hr: ({node, ...props}) => <hr className="my-12 border-t-2 border-border/50" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-bold text-foreground" {...props} />,
                  code: ({node, inline, ...props}: any) => 
                    inline 
                      ? <code className="bg-muted px-1.5 py-0.5 rounded-md text-sm font-mono text-accent" {...props} />
                      : <code className="block bg-[#1e1e1e] text-white p-4 rounded-xl overflow-x-auto text-sm font-mono my-6 shadow-md" {...props} />
                }}
              >
                {displayContent}
              </ReactMarkdown>
            </article>
          </div>

          {/* RIGHT COLUMN: Sticky Sidebar CTA */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-28 space-y-6">
              
              {/* Lead Generation Form Card */}
              <div className="premium-card rounded-2xl overflow-hidden border-2 border-accent/20 shadow-xl">
                <div className="bg-gradient-to-r from-primary to-secondary p-6 text-center">
                  <h3 className="text-xl font-bold text-primary-foreground">
                    Hurry! Your Business is facing any issues??
                  </h3>
                  <p className="text-sm text-primary-foreground/80 mt-2">
                    Contact our professional experts for <span className="font-bold text-yellow-300">Free 👏</span>
                  </p>
                </div>
                
                <div className="p-6 bg-card">
                  <form className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Name:</label>
                      <input 
                        type="text" 
                        placeholder="Enter your name" 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Phone Number:</label>
                      <input 
                        type="tel" 
                        placeholder="Enter your phone number" 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Email:</label>
                      <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">NGO/Business:</label>
                      <input 
                        type="text" 
                        placeholder="Enter business name" 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <button type="button" className="w-full btn-gradient text-white font-bold py-3 rounded-md mt-4 shadow-lg hover:shadow-xl transition-all">
                      Submit & Book Free Consultation
                    </button>
                  </form>
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    Your data is 100% secure with BlackPapers.
                  </p>
                </div>
              </div>

              {/* Service Packages Placeholder Box */}
              <div className="premium-card rounded-2xl p-6 shadow-lg border-border border">
                <h4 className="font-bold text-lg text-foreground mb-4 border-b border-border pb-2">Why Choose BlackPapers?</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">✓</div>
                    100% Professional Guidance
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">✓</div>
                    Transparent Pricing & No Hidden Fees
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">✓</div>
                    24*7 Dedicated WhatsApp Support
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">✓</div>
                    In-house CAs, CSs, and Lawyers
                  </li>
                </ul>
              </div>
              
              {/* Client Reviews Placeholder Box */}
              <div className="premium-card rounded-2xl p-6 shadow-lg border-border border">
                <h4 className="font-bold text-lg text-foreground mb-4 border-b border-border pb-2">Client Reviews</h4>
                <div className="italic text-sm text-muted-foreground mb-2">
                  "BlackPapers completely transformed how we handle our compliance. Super fast and reliable!"
                </div>
                <div className="text-xs font-bold text-accent">- Rahul S., Tech Founder</div>
              </div>

            </div>
          </div>
        </div>

      </div>
      
      <CTASection />
    </main>
  );
}

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, Handshake, TrendingUp, ShieldCheck, Globe, Users } from "lucide-react"
import CTASection from "@/components/cta-section"

export default function PartnerUsPage() {
  return (
    <main className="min-h-screen bg-background pt-[180px] pb-16">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20 rounded-b-[3rem] mx-4 md:mx-8 mb-16 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-accent text-white hover:bg-accent/90 mb-6 px-4 py-1.5 text-sm uppercase tracking-widest border-none">
              B2B Partner Network
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Grow Together. <br className="hidden md:block"/>
              <span className="text-gradient">Partner with BlackPapers</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 font-light max-w-2xl mx-auto">
              Join India's fastest-growing legal and compliance network. We empower CAs, CSs, Lawyers, and Agencies to scale their business with zero overhead.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 relative">
          
          {/* LEFT COLUMN: Benefits & Value Prop */}
          <div className="w-full lg:w-3/5 space-y-16">
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">The BlackPapers Edge</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                Partnering with BlackPapers isn't just about outsourcing; it's about joining a technological revolution in the Indian legal and compliance space. We provide the infrastructure, you provide the vision.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { icon: TrendingUp, title: "High Revenue Share", desc: "Start with 20% and scale up to 35% commission as your volume grows. Monthly payouts guaranteed." },
                  { icon: ShieldCheck, title: "White-Label Excellence", desc: "Deliver reports, filings, and certificates under your own brand name. We remain your invisible backend powerhouse." },
                  { icon: Handshake, title: "Co-Branded Marketing", desc: "Get access to our design team for custom brochures, pitch decks, and social media assets to close more deals." },
                  { icon: Globe, title: "Tech-First Compliance", desc: "Give your clients a custom dashboard to track their compliance status in real-time. No more manual follow-ups." },
                ].map((feature, idx) => (
                  <div key={idx} className="group p-1 rounded-2xl bg-gradient-to-br from-border to-transparent hover:from-accent/50 transition-all">
                    <Card className="glass-card border-none h-full bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-8">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <feature.icon className="w-6 h-6 text-accent" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Tiered Models Section */}
            <div className="pt-8">
              <h2 className="text-3xl font-bold text-foreground mb-8">Partnership Models</h2>
              <div className="space-y-4">
                {[
                  { type: "Referral Partner", focus: "Freelancers & Consultants", commission: "20% per lead", perks: "Basic Dashboard, Referral Links" },
                  { type: "Standard Partner", focus: "Accounting & Legal Firms", commission: "25% - 30% flat", perks: "Dedicated Manager, White-Labeling" },
                  { type: "Channel Partner", focus: "Agencies & Large Entities", commission: "Custom Payouts", perks: "API Access, On-site Training, Co-Branding" }
                ].map((model, i) => (
                  <div key={i} className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border hover:bg-muted/50 transition-all">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">{model.type}</h4>
                      <p className="text-sm text-muted-foreground">Best for: {model.focus}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-accent font-bold">{model.commission}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{model.perks}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Section */}
            <div className="bg-primary/5 p-10 rounded-3xl border border-primary/10">
              <h3 className="text-2xl font-bold text-foreground mb-10 text-center">Seamless Onboarding</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { step: "01", title: "Apply", desc: "Submit the form" },
                  { step: "02", title: "Verify", desc: "Quick KYC call" },
                  { step: "03", title: "Onboard", desc: "Access Portal" },
                  { step: "04", title: "Scale", desc: "Start Earning" }
                ].map((step, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl font-black text-accent/20 mb-2">{step.step}</div>
                    <h4 className="font-bold text-foreground text-sm mb-1">{step.title}</h4>
                    <p className="text-[10px] text-muted-foreground uppercase">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Partner Application Form */}
          <div className="w-full lg:w-2/5">
            <div className="sticky top-28">
              <div className="premium-card rounded-2xl overflow-hidden border-2 border-accent/20 shadow-2xl">
                <div className="bg-gradient-to-r from-primary via-secondary to-primary p-8 text-center relative overflow-hidden">
                  <div className="absolute inset-0 mesh-gradient opacity-20"></div>
                  <h3 className="text-2xl font-bold text-primary-foreground relative z-10">
                    Apply for Partnership
                  </h3>
                  <p className="text-sm text-primary-foreground/80 mt-2 relative z-10">
                    Join our network of 500+ successful partners across India.
                  </p>
                </div>
                
                <div className="p-8 bg-card">
                  <form className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-foreground mb-1.5 block">Full Name <span className="text-red-500">*</span></label>
                        <input type="text" required placeholder="John Doe" className="w-full bg-muted border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-foreground mb-1.5 block">Phone <span className="text-red-500">*</span></label>
                        <input type="tel" required placeholder="+91 98765" className="w-full bg-muted border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1.5 block">Email Address <span className="text-red-500">*</span></label>
                      <input type="email" required placeholder="john@firm.com" className="w-full bg-muted border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all" />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1.5 block">Current Profession <span className="text-red-500">*</span></label>
                      <select required className="w-full bg-muted border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all">
                        <option value="">Select Profession...</option>
                        <option value="ca">Chartered Accountant</option>
                        <option value="cs">Company Secretary</option>
                        <option value="lawyer">Advocate / Lawyer</option>
                        <option value="agency">Marketing / Web Agency</option>
                        <option value="consultant">Business Consultant</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1.5 block">Annual Lead Volume (Approx)</label>
                      <select className="w-full bg-muted border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all">
                        <option value="1-10">1 - 10 clients / month</option>
                        <option value="11-50">11 - 50 clients / month</option>
                        <option value="50+">50+ clients / month</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1.5 block">Why do you want to partner with us?</label>
                      <textarea rows={3} placeholder="Share your vision..." className="w-full bg-muted border border-border rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none transition-all" />
                    </div>

                    <button type="button" className="w-full btn-gradient text-white font-bold py-4 rounded-md mt-6 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all uppercase tracking-widest text-xs">
                      Submit Partnership Application
                    </button>
                    <p className="text-[10px] text-center text-muted-foreground mt-4">
                      By submitting, you agree to our Partnership Terms and Privacy Policy.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-20">
        <CTASection />
      </div>
    </main>
  );
}

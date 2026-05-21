import { Card } from "@/components/ui/card";
import FoundersSection from "@/components/ui/foundersSection";
import {
  Users,
  Award,
  Target,
  Heart,
  Briefcase,
  TrendingUp,
  Shield,
  FileText,
  UserCheck,
  Globe,
  Zap,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  BadgeCheck,
  Percent,
  BriefcaseBusiness,
} from "lucide-react";

export default function Sarthi() {
  const ourSharthiesImg = [
    {
      image: "/oursarthies1.jpg",
      title: "Adv. Ayush Mishra",
      description: "Trademark Attorney",
      // bio: "Visionary leader driving innovation in education technology",
    },
    {
      image: "/oursarthies2.jpg",
      title: "Adv. Nandlal Mani Tripathi",
      description: "Corporate Law and Contract Act",
      // bio: "Strategic business architect transforming educational partnerships",
    },
    {
      image: "/oursarthies3.jpg",
      title: "CS Isha Taneja",
      description: "MCA Compliance",
      // bio: "Strategic business architect transforming educational partnerships",
    },
    {
      image: "/oursarthies4.jpg",
      title: "CA Shweta Sharma",
      description: "Trust/ Society Management",
      // bio: "Strategic business architect transforming educational partnerships",
    },
    {
      image: "/oursarthies5.jpg",
      title: "CA Sheril Gupta",
      description: "Finance, Accounting and Auditing",
      // bio: "Strategic business architect transforming educational partnerships",
    },
    {
      image: "/oursarthies6.jpg",
      title: "CA Neeraj Agarwal",
      description: "Income & Corporate Tax",
      // bio: "Strategic business architect transforming educational partnerships",
    },
    {
      image: "/oursarthies7.jpg",
      title: "CA Nitin Dami",
      description: "NGO Compliances",
      // bio: "Strategic business architect transforming educational partnerships",
    },
  ];
  return (
    <main className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="pt-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-8">
          <div className="max-w-3xl text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              Become our{" "}
              <span className="text-gradient bg-gradient-to-r from-white to-white/80 bg-clip-text">
                Sarthi!
              </span>
            </h1>

            <a
              href="https://forms.gle/VuxtuRTNnjbscGdD7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 mb-8 btn-gradient font-semibold rounded-lg hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
            >
              Apply as Sarthi
            </a>

            <div className="flex flex-wrap gap-4 justify-center pb-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Globe className="w-5 h-5" />
                <span>Work from Anywhere</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <TrendingUp className="w-5 h-5" />
                <span>Grow Your Practice</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>Community Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}

      <section className="py-6 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-muted/30 border border-accent/20 p-8 rounded-lg">
            <p className="text-base leading-relaxed text-foreground">
              Entrepreneurs, NGOs, and SMEs need reliable experts they can trust
              with compliance, legal, finance, and operations. You bring the
              domain expertise; we bring the brand, demand, and systems that let
              you do your best work. As a BlackPapers’ Sarthi, you’re matched
              with curated, pre-qualified projects in your niche, backed by our
              operation Playbooks, QA reviews, and client-success support. We
              actively build your personal brand by featuring you on our website
              and socials, co-creating case studies, and showcasing your wins
              while giving you access to tools, templates, software perks, and a
              peer community to solve complex matters faster. BlackPapers
              handles marketing, lead vetting, proposals, contracts, invoicing,
              and collections, so you spend your time on delivery and outcomes
              not on cold outreach, negotiation, or payment follow-ups. In
              short: do great work, and we’ll handle the rest.
            </p>
          </div>
        </div>
      </section>

      {/* What Is Sarthi Section */}
      <section className="py-10 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-muted/30 border border-accent/20 p-8 rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
              What is '<span className="text-accent">Sarthi</span>'?
            </h2>
            <p className="text-base leading-relaxed mb-4 text-foreground">
              Sarthi is BlackPapers' community of vetted professionals—CAs, CSs,
              Advocates and allied experts—who deliver high-quality services to
              Startups, NGOs, and SMEs under the BlackPapers umbrella. We handle
              visibility, client pipeline, and operations support so you can
              focus on delivery.
            </p>
            <p className="text-base leading-relaxed text-foreground">
              <span className="font-semibold">Why this exists:</span> founders
              struggle with management, compliance, licensing, registrations,
              digital presence, and branding. BlackPapers bridges that gap with
              a guided, affordable, expert-led model—powered by you.
            </p>
          </div>
        </div>
      </section>

      {/* Who Can Apply (Eligibility) Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              Who Can Apply <span className="text-gradient">(Eligibility)</span>
              ?
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent hover:scale-105 transition-transform p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <UserCheck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  Qualified Professionals
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  CA / CS / Advocate (and allied domains) working with
                  Businesses, Startups, or NGOs
                </p>
              </Card>

              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent hover:scale-105 transition-transform p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  COP Required
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  You hold a valid COP or are starting up as a
                  freelancer/self-employed with COP
                </p>
              </Card>

              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent hover:scale-105 transition-transform p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  Right Mindset
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Collaborative, team-first, and passionate about Startup & NGO
                  impact
                </p>
              </Card>

              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent hover:scale-105 transition-transform p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  Work Model
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Remote-friendly; work from anywhere
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 justify-center mb-12">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Benefits You'll Love
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: "No Client Chasing",
                  description:
                    "Free from negotiation, conversion, or payment recovery—we manage it",
                  color: "from-blue-600 to-sky-500", // trust & security
                },
                {
                  icon: TrendingUp,
                  title: "Steady Growth",
                  description:
                    "Extra projects to grow your practice; outsource beyond your niche to other Sarthi",
                  color: "from-green-500 to-emerald-500", // growth & success
                },
                {
                  icon: BadgeCheck,
                  title: "Brand Lift",
                  description:
                    "Featured on our website & social handles; promote yourself as a Sarthi on LinkedIn and beyond",
                  color: "from-purple-500 to-indigo-500", // premium branding
                },
                {
                  icon: Zap,
                  title: "Toolkit Advantage",
                  description:
                    "Content support + free tools & courses to ease your practice",
                  color: "from-yellow-500 to-orange-500", // energy & tools
                },
                {
                  icon: Percent,
                  title: "Software Savings",
                  description: "Access essential software at 50–70% discounts",
                  color: "from-pink-500 to-rose-500", // offers & savings
                },
                {
                  icon: BriefcaseBusiness,
                  title: "Delivery Support",
                  description:
                    "Get help from semi-qualified professionals where needed",
                  color: "from-indigo-500 to-violet-500", // professional support
                },
                {
                  icon: Users,
                  title: "Community & Learning",
                  description:
                    "Active peer support for doubts, updates, and complex cases",
                  color: "from-teal-500 to-cyan-500", // community & collaboration
                },
                {
                  icon: Globe,
                  title: "Work from Anywhere",
                  description:
                    "Work independently and stressfree from anywhere around the globe",
                  color: "from-blue-500 to-indigo-500", // global & remote
                },
                {
                  icon: FileText,
                  title: "Access to SOPs",
                  description: "Get Access to 1000+ Drafts, Formats and SOPs",
                  color: "from-gray-600 to-slate-500", // documents & structure
                },
              ].map((benefit, index) => (
                <Card
                  key={index}
                  className="card-shadow text-center border-border hover:border-accent transition-all hover:-translate-y-2 hover:shadow-xl group p-8"
                >
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Do Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 justify-center mb-12">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What You'll Do
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-t-4 border-accent p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  Deliver Quality Services
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Provide high-quality professional services including
                  compliance, finance, accounting, legal, registrations,
                  licenses, and branding-linked filings
                </p>
              </Card>

              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-t-4 border-accent p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  Collaborate with Sarthi
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Work together with fellow Sarthi to cover end-to-end client
                  needs and deliver comprehensive solutions
                </p>
              </Card>

              <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-t-4 border-accent p-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center text-foreground">
                  Maintain Excellence
                </h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Keep timelines, communication hygiene, and documentation
                  quality at the highest standards
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              Application &{" "}
              <span className="text-gradient">Selection Process</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Screening Process */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                    <span className="text-white text-sm">1</span>
                  </div>
                  Screening Process
                </h3>
                <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent p-6">
                  <ol className="space-y-4">
                    {[
                      "Apply by clicking the link",
                      "Read thoroughly & check benefits",
                      "Fill the Form & upload documents",
                      "Screening & Shortlisting",
                      "1-on-1 Meeting",
                      "Team will connect for onboarding",
                    ].map((step, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-accent text-sm font-semibold">
                            {index + 1}
                          </span>
                        </div>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </Card>
              </div>

              {/* Documents Required */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                    <FileText className="w-4 h-4 text-white" />
                  </div>
                  Documents Required
                </h3>
                <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent p-6">
                  <ul className="space-y-4">
                    {[
                      "Aadhar Card",
                      "PAN Card",
                      "Latest Photograph",
                      "Membership ID Card",
                      "Certificate of Practice",
                      "Website, CV, Proof of Work (if any)",
                    ].map((doc, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        <span className="leading-relaxed">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FoundersSection images={ourSharthiesImg} />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent to-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Apply now and become a part of our growing community of
              professionals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://forms.gle/VuxtuRTNnjbscGdD7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
              >
                Apply as Sarthi
              </a>
              {/* <a
                href="https://www.blackpapers.in/Sarthi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/20 transition-all border border-white/20"
              >
                Learn More
              </a> */}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// app/components/services_ui/detailedSections.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  Target,
  CheckCircle,
  Gift,
  File,
  Cog,
  Clock,
  FileCheck,
  Shield,
  Timer,
  Lightbulb,
  BookOpen,
} from "lucide-react";

export type DetailedSectionsData = {
  definition?: { text: string };
  objectiveOfRegistration?: { intro: string; points: string[] };
  eligibility?: { text: string };
  benefits?: string[];
  documentsRequired?: string[];
  process?: string[];
  whenToApply?: string;
  outputDocuments?: string[];
  serviceCompletionTime?: string; // e.g. "10-15 working days (subject to MCA workload)"
  otherCompliances?: { title: string; desc: string }[];
  conclusion?: { text: string };
  resources?: string[];
  sources?: { label: string; href?: string }[];
  peopleAlsoRead?: string[];
  // NOTE: faqs/partners ko yahan skip kiya hai kyunki aap unhe alag components se render kar rahe ho
};

interface Props {
  data: DetailedSectionsData;
}

export default function DetailedSections({ data }: Props) {
  const {
    definition,
    objectiveOfRegistration,
    eligibility,
    benefits = [],
    documentsRequired = [],
    process = [],
    whenToApply,
    outputDocuments = [],
    serviceCompletionTime,
    otherCompliances = [],
    conclusion,
    resources = [],
    sources = [],
    peopleAlsoRead = [],
  } = data || {};

  return (
    <section className="py-10 bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Definition */}
        {definition?.text && (
          <div id="definition" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Definition</h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {definition.text}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Objective of Registration */}
        {(objectiveOfRegistration?.intro ||
          objectiveOfRegistration?.points?.length) && (
          <div id="objective-of-registration" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Objective of Registration
              </h2>
            </div>

            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                {objectiveOfRegistration?.intro && (
                  <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                    {objectiveOfRegistration.intro}
                  </p>
                )}

                {objectiveOfRegistration?.points?.length ? (
                  <ul className="grid md:grid-cols-2 gap-3">
                    {objectiveOfRegistration.points.map((text, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border border-border hover:border-accent/50 hover:bg-muted/60 transition-all"
                      >
                        <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white text-xs font-semibold">
                          ✓
                        </span>
                        <span className="text-muted-foreground font-medium">
                          {text}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Eligibility */}
        {eligibility?.text && (
          <div id="eligibility" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Eligibility
              </h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-accent/10 to-transparent border-l-4 border-accent p-6 rounded-r-xl">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {eligibility.text}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Benefits */}
        {benefits.length > 0 && (
          <div id="benefits" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Benefits</h2>
            </div>

            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-4">
                  {benefits.map((text, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-5 rounded-xl bg-muted/40 border border-border hover:border-accent hover:bg-muted/60 transition-all"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/90 text-white font-semibold">
                        {idx + 1}
                      </span>
                      <span className="text-muted-foreground font-medium pt-1">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Documents Required */}
        {documentsRequired.length > 0 && (
          <div id="documents-required" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <File className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Documents Required
              </h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-4">
                  {documentsRequired.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-accent/5 to-transparent border border-accent/20 hover:border-accent/50 hover:bg-accent/10 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <span className="text-xl">📄</span>
                      </div>
                      <span className="text-muted-foreground font-medium group-hover:text-foreground transition-colors">
                        {doc}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Process */}
        {process.length > 0 && (
          <div id="process" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Cog className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Process</h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <div className="space-y-4">
                  {process.map((step, idx) => (
                    <div
                      key={idx}
                      className="relative flex items-start gap-4 p-5 rounded-xl bg-gradient-to-r from-accent/10 via-accent/5 to-transparent border border-accent/20 hover:border-accent hover:shadow-md transition-all group"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                        {idx + 1}
                      </div>
                      <span className="text-muted-foreground font-medium group-hover:text-foreground transition-colors pt-1">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* When to Apply */}
        {whenToApply && (
          <div id="when-to-apply" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                When you Need to Apply?
              </h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-accent/10 to-transparent border-l-4 border-accent p-6 rounded-r-xl">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {whenToApply}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Output Documents */}
        {outputDocuments.length > 0 && (
          <div id="output-documents" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <FileCheck className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Output Documents
              </h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    {outputDocuments.map((text, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-accent/5 to-transparent border border-accent/20 hover:border-accent/50 hover:bg-accent/10 transition-all group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <FileText className="w-5 h-5 text-accent" />
                        </div>
                        <span className="text-muted-foreground font-medium group-hover:text-foreground transition-colors">
                          {text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="relative border-2 border-dashed border-accent/30 rounded-2xl p-8 bg-gradient-to-br from-accent/5 to-transparent flex items-center justify-center min-h-[280px] group hover:border-accent/60 transition-all">
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <FileCheck className="w-10 h-10 text-accent" />
                      </div>
                      <p className="text-muted-foreground font-medium">
                        Sample Images of Output Documents
                      </p>
                      <p className="text-xs text-muted-foreground/70 mt-2">
                        Coming soon...
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Service Completion Time */}
        {serviceCompletionTime && (
          <div id="service-completion-time" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Timer className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Service Completion Time
              </h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-accent/10 via-card to-muted/30 border-2 border-accent/30">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-accent to-secondary mb-4 shadow-lg">
                    <span className="text-3xl font-bold text-white">
                      {serviceCompletionTime.replace(/[^0-9–-]/g, "") || "—"}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-accent mb-2">
                    Working Days
                  </p>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    The complete registration process typically takes{" "}
                    <span className="text-accent font-semibold">
                      {serviceCompletionTime}
                    </span>
                    .
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Other Compliances */}
        {otherCompliances.length > 0 && (
          <div id="other-compliances" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Other Compliances
              </h2>
            </div>
            <p className="text-muted-foreground mb-6 text-lg">
              Related compliance services you might need
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {otherCompliances.map((item, idx) => (
                <div
                  key={idx}
                  className="group rounded-xl border border-border bg-card p-5 hover:border-accent hover:shadow-lg hover:-translate-y-[2px] transition-all"
                >
                  <h3 className="font-semibold text-foreground group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.desc}
                  </p>
                  <div className="mt-3 text-sm text-accent inline-flex items-center gap-2">
                    Learn more{" "}
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Conclusion */}
        {conclusion?.text && (
          <div id="conclusion" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Conclusion</h2>
            </div>
            <Card className="card-shadow bg-gradient-to-br from-accent/5 via-card to-secondary/5 border-2 border-accent/30">
              <CardContent className="p-8">
                <p className="text-muted-foreground leading-relaxed text-lg text-center max-w-4xl mx-auto">
                  {conclusion.text}
                  <span className="block mt-4 text-xl font-semibold text-accent">
                    Start your registration today!
                  </span>
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Our Resources */}
        {resources.length > 0 && (
          <div
            id="our-free-resources-for-startups--ngos"
            className="scroll-mt-24"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                Our Resources
              </h2>
            </div>
            <p className="text-muted-foreground mb-8 text-lg">
              Free and affordable resources to help you succeed
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {resources.map((resource, idx) => (
                <div
                  key={idx}
                  className="card-shadow border border-border rounded-xl p-6 text-center hover:border-accent hover:shadow-lg transition-all"
                >
                  <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent font-semibold">
                    {String.fromCharCode(65 + (idx % 26))}
                  </div>
                  <p className="font-semibold text-foreground">{resource}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sources */}
        {sources.length > 0 && (
          <div id="sources-of-content" className="scroll-mt-24">
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-4 text-accent">
                  Sources of Content
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  All information is sourced from official government portals
                  and verified by our experts
                </p>
                <ul className="space-y-3">
                  {sources.map((s, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-xl p-4 bg-muted/40 border border-border hover:border-accent/50 transition-all"
                    >
                      <span className="mt-[6px] h-2.5 w-2.5 rounded-full bg-accent"></span>
                      {s.href ? (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-accent font-medium"
                        >
                          {s.label}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">{s.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* People Also Read */}
        {peopleAlsoRead.length > 0 && (
          <div id="people-also-read" className="scroll-mt-24">
            <h2 className="text-3xl font-bold mb-8 text-foreground text-center">
              People Also Read
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {peopleAlsoRead.map((title, idx) => (
                <div
                  key={idx}
                  className="card-shadow bg-card border border-border rounded-xl p-5 hover:border-accent hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-accent"></div>
                    <h3 className="font-semibold text-foreground flex-1">
                      {title}
                    </h3>
                  </div>
                  <div className="mt-3 text-sm text-accent inline-flex items-center gap-2">
                    Read more{" "}
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

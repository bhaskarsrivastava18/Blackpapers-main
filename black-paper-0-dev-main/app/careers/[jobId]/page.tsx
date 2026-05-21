import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Briefcase, ArrowLeft, UploadCloud } from "lucide-react"
import Link from "next/link"
import CTASection from "@/components/cta-section"

import fs from "fs"
import path from "path"

function getJobData(jobId: string) {
  const filePath = path.join(process.cwd(), "data", "jobs", `${jobId}.json`)
  if (!fs.existsSync(filePath)) return null
  
  const content = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(content)
}

export default function JobDetailsPage({ params }: { params: { jobId: string } }) {
  const job = getJobData(params.jobId);

  if (!job) {
    return (
      <main className="min-h-screen bg-background pt-32 pb-20 text-center">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Job Not Found</h1>
        <p className="text-muted-foreground mb-8">The position you are looking for does not exist or has been closed.</p>
        <Link href="/careers">
          <Button className="btn-gradient">View All Openings</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background pt-[180px] pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/careers" className="text-accent hover:underline inline-flex items-center transition-all text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Careers
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 relative">
          
          {/* LEFT COLUMN: Job Details */}
          <div className="w-full lg:w-2/3">
            <div className="mb-8 border-b border-border pb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 leading-tight tracking-tight">
                {job.title}
              </h1>
              <div className="flex flex-wrap gap-3 mb-6">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 text-sm px-3 py-1">{job.department}</Badge>
                <Badge variant="outline" className="border-border text-muted-foreground text-sm px-3 py-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {job.location}
                </Badge>
                <Badge variant="outline" className="border-border text-muted-foreground text-sm px-3 py-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {job.type}
                </Badge>
                <Badge variant="outline" className="border-border text-muted-foreground text-sm px-3 py-1 flex items-center gap-1">
                  <Briefcase className="w-3 h-3" /> {job.experience}
                </Badge>
              </div>
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-a:text-accent prose-strong:text-foreground">
              <h3 className="text-2xl font-bold text-primary mb-4">About the Role</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">{job.about}</p>

              <h3 className="text-2xl font-bold text-primary mb-4">Key Responsibilities</h3>
              <ul className="list-disc pl-6 mb-8 space-y-2 text-muted-foreground marker:text-accent">
                {job.responsibilities.map((req: string, i: number) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>

              <h3 className="text-2xl font-bold text-primary mb-4">Requirements & Qualifications</h3>
              <ul className="list-disc pl-6 mb-8 space-y-2 text-muted-foreground marker:text-accent">
                {job.requirements.map((req: string, i: number) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>

              <div className="my-8 pl-6 border-l-4 border-accent bg-accent/5 py-4 pr-4 rounded-r-lg shadow-sm">
                <p className="text-lg font-medium text-foreground m-0">
                  <strong>Salary:</strong> {job.salary} <span className="text-sm font-normal text-muted-foreground">(Commensurate with experience and interview performance)</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Application Form Sticky Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-28">
              <div className="premium-card rounded-2xl overflow-hidden border-2 border-accent/20 shadow-xl">
                <div className="bg-gradient-to-r from-primary to-secondary p-6 text-center">
                  <h3 className="text-xl font-bold text-primary-foreground">
                    Apply for this Position
                  </h3>
                  <p className="text-sm text-primary-foreground/80 mt-2">
                    Submit your application and our HR team will get back to you within 48 hours.
                  </p>
                </div>
                
                <div className="p-6 bg-card">
                  <form className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Full Name <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe" 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-foreground mb-1 block">Email <span className="text-red-500">*</span></label>
                        <input 
                          type="email" 
                          required
                          placeholder="john@example.com" 
                          className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-foreground mb-1 block">Phone <span className="text-red-500">*</span></label>
                        <input 
                          type="tel" 
                          required
                          placeholder="+91 98765 43210" 
                          className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">LinkedIn Profile URL</label>
                      <input 
                        type="url" 
                        placeholder="https://linkedin.com/in/johndoe" 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Resume/CV (Google Drive Link) <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <UploadCloud className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <input 
                          type="url" 
                          required
                          placeholder="Paste viewable link here" 
                          className="w-full bg-muted border border-border rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-1">Please ensure link access is set to "Anyone with the link"</p>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Cover Letter / Note (Optional)</label>
                      <textarea 
                        rows={3}
                        placeholder="Tell us why you are a great fit..." 
                        className="w-full bg-muted border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                      />
                    </div>

                    <button type="button" className="w-full btn-gradient text-white font-bold py-3 rounded-md mt-6 shadow-lg hover:shadow-xl transition-all">
                      Submit Application
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <CTASection />
    </main>
  );
}

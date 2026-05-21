import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Users, Briefcase, ChevronRight, Zap, Target, Heart } from "lucide-react"
import Link from "next/link"
import CTASection from "@/components/cta-section"

import fs from "fs"
import path from "path"

function getJobOpenings() {
  const jobsDir = path.join(process.cwd(), "data", "jobs")
  if (!fs.existsSync(jobsDir)) return []
  
  const files = fs.readdirSync(jobsDir)
  return files
    .filter(file => file.endsWith(".json"))
    .map(file => {
      const content = fs.readFileSync(path.join(jobsDir, file), "utf-8")
      return JSON.parse(content)
    })
}

export default function CareersPage() {
  const jobOpenings = getJobOpenings()
  return (
    <main className="min-h-screen bg-background pt-[180px] pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-24 mx-4 md:mx-8 mb-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-accent text-white hover:bg-accent/90 mb-6 px-4 py-1.5 text-sm uppercase tracking-widest border-none">
              We are hiring
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
              Build Your Future at <br className="hidden md:block"/><span className="text-gradient">BlackPapers</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 font-light max-w-2xl mx-auto">
              Join India's fastest-growing legal and compliance firm. We are looking for visionaries who want to shape the future of business.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why BlackPapers?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We believe in a culture of continuous learning, aggressive growth, and absolute ownership.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Fast-Paced Growth", description: "Don't just climb the corporate ladder; build the escalator. We reward high performance with rapid promotions." },
              { icon: Target, title: "Impact-Driven Work", description: "Your work directly helps startups and massive enterprises navigate complex legal landscapes to succeed." },
              { icon: Heart, title: "People First Culture", description: "Flexible working hours, comprehensive health insurance, and a team that feels like a family." }
            ].map((value, index) => (
              <div key={index} className="group p-1 rounded-3xl bg-gradient-to-br from-border to-transparent hover:from-accent/40 transition-all duration-500">
                <Card className="glass-card border-none h-full bg-card/60 backdrop-blur-md hover:bg-card/90 transition-all">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-accent/10 transition-all">
                      <value.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-border pb-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Open Positions</h2>
              <p className="text-muted-foreground">Find your next big opportunity.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Badge variant="secondary" className="text-sm px-4 py-1.5">{jobOpenings.length} Roles Available</Badge>
            </div>
          </div>

          <div className="space-y-4">
            {jobOpenings.length === 0 ? (
              <div className="text-center py-20 bg-muted/30 rounded-3xl border border-border border-dashed">
                <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-foreground mb-2">No Openings Right Now</h3>
                <p className="text-muted-foreground">Check back later or send your resume to HR.</p>
              </div>
            ) : (
              jobOpenings.map((job: any, index: number) => (
                <Link key={index} href={`/careers/${job.id}`} className="block group">
                  <div className="bg-card border border-border hover:border-accent/50 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                            {job.title}
                          </h3>
                          <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none">{job.department}</Badge>
                        </div>
                        
                        <p className="text-muted-foreground mb-5 max-w-2xl line-clamp-2">
                          {job.about || job.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-accent" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-accent" />
                            {job.type}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Briefcase className="w-4 h-4 text-accent" />
                            {job.experience}
                          </div>
                        </div>
                      </div>
                      
                      <div className="md:text-right shrink-0">
                        <Button className="btn-gradient rounded-full w-full md:w-auto group-hover:scale-105 transition-transform">
                          Apply Now <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}

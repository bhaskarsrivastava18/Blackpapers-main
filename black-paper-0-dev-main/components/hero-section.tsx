import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Users, Award } from "lucide-react";
import { openContactModal } from "./contact-modal";
import Link from "next/link";
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-25">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover"
          src="/assets/vedios/Home_Page_Image.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-slate-950/40 dark:bg-black/60 mesh-gradient opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto mt-[44px]">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-accent/50 rounded-full text-white font-medium text-sm mb-8">
            {/* <Shield className="w-4 h-4 mr-2" /> */}
            CA/ CS/ Advocate Services
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Your Trusted Partner for
            <span className="block text-gradient">Financial Excellence</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            BlackPapers offers end-to-end financial and compliance services.
            From company registration to tax advisory, we simplify complex
            regulatory processes to help your business grow with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              onClick={openContactModal}
              className="btn-gradient text-white font-semibold px-8 py-4 text-lg 
             transition-all duration-300 ease-in-out"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Link href="/services">
            <Button
              size="lg"
              variant="outline"   
              className="border-primary-foreground text-primary-foreground 
             hover:bg-primary-foreground hover:text-primary 
             px-8 py-4 text-lg bg-transparent
             transition-all duration-300 ease-in-out"
            >
              Explore Services
            </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-8">
            <div className="flex flex-col items-center text-foreground dark:text-primary-foreground/90">
              <Users className="w-8 h-8 text-accent mb-2" />
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm">Happy Clients</div>
            </div>
            <div className="flex flex-col items-center text-foreground dark:text-primary-foreground/90">
              <Award className="w-8 h-8 text-accent mb-2" />
              <div className="text-2xl font-bold">10+</div>
              <div className="text-sm">Years Experience</div>
            </div>
            <div className="flex flex-col items-center text-foreground dark:text-primary-foreground/90">
              <Shield className="w-8 h-8 text-accent mb-2" />
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm">Compliance Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

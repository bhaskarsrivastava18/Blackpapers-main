import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail, Link as LinkIcon } from "lucide-react"
import Link from "next/link"
import { openContactModal } from "./contact-modal";
export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 premium-gradient opacity-90 dark:opacity-40"></div>
      <div className="absolute inset-0 dark:mesh-gradient opacity-30"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Elevate Your Business with <span className="underline decoration-white/30 underline-offset-8">BlackPapers</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Join hundreds of visionary clients who trust us for elite financial and compliance strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              onClick={openContactModal} 
              className="bg-white text-primary hover:bg-slate-100 font-bold px-10 py-6 text-xl rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Get Free Consultation
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-10 py-6 text-xl rounded-2xl bg-transparent font-bold transition-all duration-300"
              >
                View Our Services
              </Button>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 justify-center items-center text-white font-medium">
            <div className="flex items-center group cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg">+91 82998 24396</span>
            </div>
            <div className="flex items-center group cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg">connect@blackpapers.in</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { CheckCircle, FileText, Users, Zap } from "lucide-react"

const steps = [
  {
    icon: FileText,
    title: "Consultation",
    description: "We understand your business needs and provide expert guidance on the best approach",
  },
  {
    icon: Users,
    title: "Documentation",
    description: "Our team handles all paperwork and documentation with precision and care",
  },
  {
    icon: Zap,
    title: "Processing",
    description: "We expedite your applications through our established network and expertise",
  },
  {
    icon: CheckCircle,
    title: "Completion",
    description: "Receive your certificates and ongoing support for continued compliance",
  },
]

export default function WorkingProcess() {
  return (
    <section className="py-8 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-gradient">Working Process</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A streamlined approach that ensures efficiency, accuracy, and complete satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <div key={index} className="relative text-center group">
                {/* Step Number */}
                <div className="flex items-center justify-center w-20 h-20 bg-background border-4 border-primary/20 rounded-3xl mx-auto mb-4 relative z-10 shadow-xl group-hover:border-primary transition-all duration-500 group-hover:-translate-y-2 glow-purple">
                  <span className="text-3xl font-black text-primary">{index + 1}</span>
                </div>

                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-1/2 w-full h-[2px] bg-gradient-to-r from-primary/30 to-transparent transform translate-x-10 z-0"></div>
                )}

                {/* Content Card */}
                <div className="premium-card p-6 rounded-2xl group-hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mx-auto mb-2 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

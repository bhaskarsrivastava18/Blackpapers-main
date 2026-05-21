import { Card, CardContent } from "@/components/ui/card"
import { Shield, Clock, Award, Users, Headphones, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "100% Compliance",
    description: "We ensure complete adherence to all regulatory requirements and legal standards",
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description: "Fast processing times without compromising on quality or accuracy",
  },
  {
    icon: Award,
    title: "Expert Team",
    description: "Qualified Chartered Accountants with years of industry experience",
  },
  {
    icon: Users,
    title: "500+ Happy Clients",
    description: "Trusted by businesses across India for reliable financial services",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your queries and concerns",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    description: "Strategic advice to help your business scale and succeed",
  },
]

export default function WhyBlackPapers() {
  return (
    <section className="pt-24 pb-12 bg-background relative overflow-hidden">
      <div className="absolute inset-0 dark:mesh-gradient opacity-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Why Choose <span className="text-gradient">BlackPapers?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium">
            We combine deep domain knowledge with a client-first approach to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card key={index} className="premium-card p-2 group hover:-translate-y-2 transition-all duration-500">
                <CardContent className="p-8 text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 glow-purple">
                    <IconComponent className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

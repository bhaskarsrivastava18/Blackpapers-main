import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, FileText, Calculator, Shield, Users, Briefcase, ArrowRight } from "lucide-react"
import { openContactModal } from "./contact-modal";

const services = [
  {
    icon: Building2,
    title: "Company Registration",
    description: "Complete business setup and registration services with expert guidance",
    price: "Starting ₹5,999",
    href: "/services/company-registration",
  },
  {
    icon: FileText,
    title: "Trademark Filing",
    description: "Protect your brand with comprehensive trademark registration",
    price: "Starting ₹3,999",
    href: "/services/trademark-filing",
  },
  {
    icon: Calculator,
    title: "Tax Advisory",
    description: "Expert tax planning and advisory services for optimal savings",
    price: "Starting ₹2,999",
    href: "/services/tax-advisory",
  },
  {
    icon: Shield,
    title: "Audit Services",
    description: "Comprehensive audit and assurance services for compliance",
    price: "Starting ₹15,999",
    href: "/services/audit-services",
  },
  {
    icon: Users,
    title: "Annual Compliances",
    description: "Stay compliant with all annual filing requirements",
    price: "Starting ₹4,999",
    href: "/services/annual-compliances",
  },
  {
    icon: Briefcase,
    title: "GST Services",
    description: "Complete GST registration and ongoing compliance support",
    price: "Starting ₹1,999",
    href: "/services/gst-services",
  },
]

export default function ServicesTeaser() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-gradient">Expert Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive financial and compliance solutions tailored for your business success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={index}
                className="premium-card card-shadow group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 glow-purple">
                    <IconComponent className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed text-base">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-white hover:bg-primary border border-primary/20 rounded-xl transition-all duration-300"
                      onClick={openContactModal}
                    >
                      Get Best Price
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground hover:text-foreground group-hover:translate-x-1 transition-all duration-300"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="btn-gradient text-white font-semibold px-8">
            View All Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}

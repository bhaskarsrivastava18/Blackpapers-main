// services.ts
import { Rocket, Database, Cloud, Shield, Search, TrendingUp, HardDrive } from "lucide-react"
import { ReactElement } from "react"

// Service type declaration
export interface Service {
  id: string
  icon: ReactElement
  title: string
  description: string
  priceINR: number
  priceUSD: number
  period: "month" | "project" | "setup"
  features: string[]
  popular: boolean
}

// Services data
const services: Service[] = [
  {
    id: "it-consulting",
    icon: <Rocket className="h-8 w-8" />,
    title: "IT Consulting",
    description: "Strategic technology consulting for digital transformation and business growth",
    priceINR: 15000,
    priceUSD: 250,
    period: "month",
    features: [
      "Digital Strategy Planning",
      "Technology Architecture",
      "Process Optimization",
      "Risk Assessment",
      "Compliance Guidance",
    ],
    popular: false,
  },
  {
    id: "software-development",
    icon: <Database className="h-8 w-8" />,
    title: "Custom Software Development",
    description: "Tailored software solutions built with cutting-edge technologies",
    priceINR: 75000,
    priceUSD: 1000,
    period: "project",
    features: ["Web Applications", "Mobile Apps", "Enterprise Software", "API Development", "Database Design"],
    popular: true,
  },
  {
    id: "cloud-infrastructure",
    icon: <Cloud className="h-8 w-8" />,
    title: "Cloud Infrastructure",
    description: "Scalable cloud solutions and seamless migration services",
    priceINR: 50000,
    priceUSD: 800,
    period: "setup",
    features: [
      "AWS/Azure Setup",
      "Cloud Migration",
      "Performance Optimization",
      "Auto-scaling Configuration",
      "Backup Solutions",
    ],
    popular: false,
  },
  {
    id: "cybersecurity",
    icon: <Shield className="h-8 w-8" />,
    title: "Cybersecurity Solutions",
    description: "Comprehensive security for your digital assets and infrastructure",
    priceINR: 40000,
    priceUSD: 700,
    period: "month",
    features: [
      "Security Audits",
      "Threat Protection",
      "Compliance Management",
      "Incident Response",
      "Security Training",
    ],
    popular: false,
  },
  {
    id: "seo-services",
    icon: <Search className="h-8 w-8" />,
    title: "SEO Services",
    description: "Boost your online visibility and drive organic traffic growth",
    priceINR: 12000,
    priceUSD: 200,
    period: "month",
    features: [
      "Keyword Research",
      "On-page Optimization",
      "Link Building",
      "Content Strategy",
      "Analytics Reporting",
    ],
    popular: true,
  },
  {
    id: "digital-marketing",
    icon: <TrendingUp className="h-8 w-8" />,
    title: "Digital Marketing",
    description: "Complete digital marketing solutions for exponential growth",
    priceINR: 20000,
    priceUSD: 350,
    period: "month",
    features: ["Social Media Marketing", "PPC Campaigns", "Content Marketing", "Email Marketing", "Brand Strategy"],
    popular: false,
  },
  {
    id: "hardware-support",
    icon: <HardDrive className="h-8 w-8" />,
    title: "Hardware Support",
    description: "Complete hardware setup and maintenance services",
    priceINR: 40000,
    priceUSD: 700,
    period: "setup",
    features: [
      "Server Setup",
      "Network Configuration",
      "Hardware Maintenance",
      "Troubleshooting",
      "Upgrade Services",
    ],
    popular: false,
  },
]

export default services

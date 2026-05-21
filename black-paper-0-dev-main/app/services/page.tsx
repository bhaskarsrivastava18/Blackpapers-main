"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Search,
  Building2,
  FileText,
  Calculator,
  Shield,
  Users,
  Briefcase,
  ArrowRight,
  Clock,
  Star,
} from "lucide-react"
import Link from "next/link"
import serviceNames from "@/extracted_services.json"

const serviceCategories = [
  {
    title: "Registrations & Renewals",
    description: "Complete business setup and registration services",
    services: [
      {
        title: "Company Registration",
        description: "Private Limited, LLP, Partnership, and Sole Proprietorship registration",
        price: "Starting ₹5,999",
        duration: "7-15 days",
        rating: 4.9,
        slug: "company-registration",
        icon: Building2,
      },
      {
        title: "Trademark Filing",
        description: "Brand protection through trademark registration and renewal",
        price: "Starting ₹3,999",
        duration: "12-18 months",
        rating: 4.8,
        slug: "trademark-filing",
        icon: FileText,
      },
      {
        title: "FSSAI Registration",
        description: "Food business license and registration services",
        price: "Starting ₹2,999",
        duration: "15-30 days",
        rating: 4.7,
        slug: "fssai-registration",
        icon: Shield,
      },
    ],
  },
  {
    title: "Compliances & Tax Services",
    description: "Ongoing compliance and tax advisory services",
    services: [
      {
        title: "Annual Compliances",
        description: "ROC filings, annual returns, and statutory compliances",
        price: "Starting ₹4,999",
        duration: "Ongoing",
        rating: 4.9,
        slug: "annual-compliances",
        icon: Users,
      },
      {
        title: "GST Services",
        description: "GST registration, returns filing, and compliance management",
        price: "Starting ₹1,999",
        duration: "Monthly",
        rating: 4.8,
        slug: "gst-services",
        icon: Calculator,
      },
      {
        title: "Income Tax Services",
        description: "Tax planning, return filing, and advisory services",
        price: "Starting ₹2,999",
        duration: "Annual",
        rating: 4.9,
        slug: "income-tax-services",
        icon: Briefcase,
      },
    ],
  },
]

const allServices = serviceCategories.flatMap((category) => category.services)

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const serviceGuides = Array.from(
  new Map(
    (serviceNames as string[]).map((title) => {
      const slug = slugify(title)
      return [slug, { title, slug }]
    }),
  ).values(),
).sort((a, b) => a.title.localeCompare(b.title))

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const normalizedSearch = searchTerm.trim().toLowerCase()

  const filteredServices = allServices.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(normalizedSearch) ||
      service.description.toLowerCase().includes(normalizedSearch)
    const matchesCategory =
      selectedCategory === "all" ||
      serviceCategories
        .find((cat) => cat.services.includes(service))
        ?.title.toLowerCase()
        .includes(selectedCategory.toLowerCase())
    return matchesSearch && matchesCategory
  })

  const filteredServiceGuides = serviceGuides.filter((guide) => {
    if (!normalizedSearch) return true
    return guide.title.toLowerCase().includes(normalizedSearch) || guide.slug.includes(normalizedSearch)
  })

  return (
    <main className="min-h-screen">  
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary via-secondary to-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Our <span className="text-accent">Expert Services</span>
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
            Comprehensive financial and compliance solutions tailored for your business success
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/90 border-white/20 text-foreground"
            />
          </div>
        </div>
      </section>

      {/* Categories Accordion */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Service Categories</h2>

          <Accordion type="single" collapsible className="max-w-4xl mx-auto">
            {serviceCategories.map((category, index) => (
              <AccordionItem key={index} value={`category-${index}`} className="border-border">
                <AccordionTrigger className="text-left hover:text-accent">
                  <div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{category.description}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                    {category.services.map((service, serviceIndex) => {
                      const IconComponent = service.icon
                      return (
                        <Card key={serviceIndex} className="card-shadow hover:border-accent/50 transition-all">
                          <CardContent className="p-4">
                            <div className="flex items-center mb-3">
                              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mr-3">
                                <IconComponent className="w-4 h-4 text-accent" />
                              </div>
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                                <span className="text-sm font-medium">{service.rating}</span>
                              </div>
                            </div>
                            <h4 className="font-semibold text-card-foreground mb-2">{service.title}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-semibold text-accent">{service.price}</span>
                              <Badge variant="outline" className="text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                {service.duration}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 md:mb-0">All Services</h2>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                All
              </Button>
              {serviceCategories.map((category, index) => (
                <Button
                  key={index}
                  variant={selectedCategory === category.title.toLowerCase() ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.title.toLowerCase())}
                >
                  {category.title.split(" ")[0]}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card key={index} className="card-shadow bg-card border-border hover:border-accent/50 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg">
                        <IconComponent className="w-6 h-6 text-accent" />
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                        <span className="text-sm font-medium">{service.rating}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-card-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-accent">{service.price}</span>
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {service.duration}
                      </Badge>
                    </div>

                    <Link href={`/services/${service.slug}`}>
                      <Button className="w-full btn-gradient text-white font-medium">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No featured services found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Completed Service Blogs */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-3">All Service Blogs</h2>
              <p className="text-muted-foreground">
                {filteredServiceGuides.length} of {serviceGuides.length} completed service blogs are available here.
              </p>
            </div>
            <Badge variant="outline" className="w-fit px-4 py-2 text-sm">
              {serviceGuides.length} completed
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredServiceGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/services/${guide.slug}`}
                className="group flex min-h-20 items-center justify-between gap-3 rounded-lg border border-border bg-card p-4 text-card-foreground transition-all hover:border-accent/60 hover:shadow-md"
              >
                <span className="text-sm font-semibold leading-snug">{guide.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            ))}
          </div>

          {filteredServiceGuides.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No service blogs found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

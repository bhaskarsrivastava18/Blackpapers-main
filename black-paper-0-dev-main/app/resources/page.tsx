import Navigation from "@/components/navigation"
import TopNavBar from "@/components/topNavBar"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, CheckCircle, BookOpen, Video } from "lucide-react"
import Link from "next/link"

const resources = [
  {
    category: "Forms & Templates",
    icon: FileText,
    items: [
      { name: "Company Registration Form", type: "PDF", size: "2.5 MB", downloads: "1.2K" },
      { name: "GST Registration Template", type: "DOC", size: "1.8 MB", downloads: "890" },
      { name: "Trademark Application Form", type: "PDF", size: "3.1 MB", downloads: "756" },
      { name: "Annual Compliance Checklist", type: "PDF", size: "1.2 MB", downloads: "2.1K" },
    ],
  },
  {
    category: "Calculators",
    icon: Calculator,
    items: [
      { name: "GST Calculator", type: "Online Tool", size: "-", downloads: "5.2K" },
      { name: "Income Tax Calculator", type: "Online Tool", size: "-", downloads: "3.8K" },
      { name: "TDS Calculator", type: "Online Tool", size: "-", downloads: "2.4K" },
      { name: "Professional Tax Calculator", type: "Online Tool", size: "-", downloads: "1.9K" },
    ],
  },
  {
    category: "Compliance Guides",
    icon: CheckCircle,
    items: [
      { name: "ROC Compliance Guide 2024", type: "PDF", size: "4.2 MB", downloads: "1.8K" },
      { name: "GST Compliance Manual", type: "PDF", size: "5.1 MB", downloads: "2.3K" },
      { name: "Labor Law Compliance", type: "PDF", size: "3.8 MB", downloads: "1.1K" },
      { name: "FEMA Compliance Guide", type: "PDF", size: "2.9 MB", downloads: "687" },
    ],
  },
  {
    category: "Educational Resources",
    icon: BookOpen,
    items: [
      { name: "CA Study Materials", type: "ZIP", size: "15.2 MB", downloads: "892" },
      { name: "Taxation Basics eBook", type: "PDF", size: "6.8 MB", downloads: "1.5K" },
      { name: "Business Law Handbook", type: "PDF", size: "8.1 MB", downloads: "743" },
      { name: "Accounting Standards Guide", type: "PDF", size: "4.5 MB", downloads: "1.2K" },
    ],
  },
  {
    category: "Video Tutorials",
    icon: Video,
    items: [
      { name: "Company Registration Process", type: "Video", size: "45 min", downloads: "3.2K" },
      { name: "GST Filing Tutorial", type: "Video", size: "32 min", downloads: "2.8K" },
      { name: "Trademark Registration Steps", type: "Video", size: "28 min", downloads: "1.9K" },
      { name: "Annual Return Filing", type: "Video", size: "38 min", downloads: "2.1K" },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <main className="min-h-screen">
      <TopNavBar/>
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4 mt-[44px]">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Free <span className="text-gradient">Resources</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Download forms, templates, guides, and tools to help your business stay compliant
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {resources.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="flex items-center space-x-3 mb-8">
                  <category.icon className="w-8 h-8 text-accent" />
                  <h2 className="text-3xl font-bold">{category.category}</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <Card key={itemIndex} className="card-shadow group">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">{item.type}</Badge>
                          <span className="text-sm text-muted-foreground">{item.downloads} downloads</span>
                        </div>
                        <CardTitle className="text-lg group-hover:text-accent transition-colors">{item.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {item.size !== "-" ? `Size: ${item.size}` : "Interactive Tool"}
                          </span>
                          <Button size="sm" className="btn-gradient">
                            <Download className="w-4 h-4 mr-2" />
                            {item.type === "Online Tool" ? "Use Tool" : "Download"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blogs Section link */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Read Our Compliance Blogs</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Stay updated with deep, actionable insights on Company Registration, GST, Taxation, and Startups.
            </p>
            <Link href="/blog">
              <Button size="lg" className="btn-gradient">
                <BookOpen className="w-5 h-5 mr-2" />
                Browse All Blogs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter to get the latest resources, updates, and compliance alerts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="btn-gradient">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

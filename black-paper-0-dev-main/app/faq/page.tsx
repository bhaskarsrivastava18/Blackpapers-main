
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
const faqCategories = [
  {
    category: "Company Registration",
    faqs: [
      {
        question: "What documents are required for company registration?",
        answer:
          "For company registration, you need PAN cards of all directors, Aadhaar cards, passport-size photographs, proof of registered office address, and a digital signature certificate (DSC) for at least one director.",
      },
      {
        question: "How long does company registration take?",
        answer:
          "Company registration typically takes 10-15 working days from the date of application submission, provided all documents are in order and there are no objections from the registrar.",
      },
      {
        question: "What is the minimum capital required for a private limited company?",
        answer:
          "There is no minimum capital requirement for a private limited company in India. You can start with as little as ₹1,000 as authorized capital.",
      },
    ],
  },
  {
    category: "GST & Tax Services",
    faqs: [
      {
        question: "Who needs to register for GST?",
        answer:
          "Businesses with an annual turnover exceeding ₹40 lakhs (₹20 lakhs for northeastern states) must register for GST. E-commerce operators and inter-state suppliers must register regardless of turnover.",
      },
      {
        question: "What are the GST return filing deadlines?",
        answer:
          "GSTR-1 is due by 11th of the following month, GSTR-3B by 20th of the following month, and annual return GSTR-9 by 31st December of the following financial year.",
      },
      {
        question: "Can I claim input tax credit on all purchases?",
        answer:
          "Input tax credit can be claimed on goods and services used for business purposes, except for certain blocked credits like motor vehicles for personal use, food and beverages, and membership of clubs.",
      },
    ],
  },
  {
    category: "Trademark Registration",
    faqs: [
      {
        question: "How long does trademark registration take?",
        answer:
          "Trademark registration typically takes 12-18 months, including examination, publication in the trademark journal, and registration certificate issuance.",
      },
      {
        question: "What can be registered as a trademark?",
        answer:
          "Words, logos, symbols, colors, sounds, and even smells can be registered as trademarks, provided they are distinctive and capable of distinguishing your goods or services.",
      },
      {
        question: "How long is a trademark valid?",
        answer:
          "A trademark registration is valid for 10 years from the date of registration and can be renewed indefinitely for successive 10-year periods.",
      },
    ],
  },
  {
    category: "Compliance & Audit",
    faqs: [
      {
        question: "What are the annual compliance requirements for a private limited company?",
        answer:
          "Annual compliances include filing annual returns (Form MGT-7), financial statements (Form AOC-4), conducting board meetings, maintaining statutory registers, and getting accounts audited if required.",
      },
      {
        question: "When is a statutory audit mandatory?",
        answer:
          "Statutory audit is mandatory for companies with annual turnover exceeding ₹1 crore or having paid-up capital exceeding ₹50 lakhs in the current or previous financial year.",
      },
      {
        question: "What happens if annual returns are filed late?",
        answer:
          "Late filing of annual returns attracts penalties ranging from ₹100 to ₹300 per day of delay, and the company may face prosecution or even striking off from the registrar.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4 mt-[44px]">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Find answers to common questions about our services and compliance requirements
            </p>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input placeholder="Search for answers..." className="pl-12 py-3 text-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} className="card-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary" className="text-sm">
                      {category.faqs.length} Questions
                    </Badge>
                    <CardTitle className="text-2xl">{category.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left hover:text-accent">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our expert team is here to help you with personalized answers to your specific needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-gradient px-8 py-3 rounded-lg text-white font-semibold hover:shadow-lg transition-all">
                Contact Our Experts
              </button>
              <button className="border border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent hover:text-white transition-all">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

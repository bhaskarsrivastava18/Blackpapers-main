"use client"
// import { useLanguage } from "@/components/ui/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  FileText,
  CreditCard,
  AlertTriangle,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  Truck,
  Target,
} from "lucide-react"

export default function PoliciesPage() {
  // const { language } = useLanguage();
  const language = 'en';
  const content = {
    en: {
      title: "Policies & Legal",
      subtitle: "Transparent Policies for Trusted Partnerships",
      intro:
        "At MICS (founded Feb 2024, Ghazipur, Delhi | Lucknow, India), we maintain the highest standards of transparency and compliance in all our operations.",
      privacyTitle: "Privacy Policy",
      shippingTitle: "Shipping Policy",
      refundTitle: "Return & Refund Policy",
      termsTitle: "Terms and Conditions",
      missionTitle: "Mission Statement",
    },
    hi: {
      title: "नीतियां और कानूनी",
      subtitle: "विश्वसनीय साझेदारी के लिए पारदर्शी नीतियां",
      intro:
        "MICS (फरवरी 2024 में स्थापित, गाजीपुर, उत्तर प्रदेश, भारत) में, हम अपने सभी कार्यों में पारदर्शिता और अनुपालन के उच्चतम मानकों को बनाए रखते हैं।",
      privacyTitle: "गोपनीयता नीति",
      shippingTitle: "शिपिंग नीति",
      refundTitle: "रिफंड नीति",
      termsTitle: "नियम और शर्तें",
      missionTitle: "मिशन स्टेटमेंट",
    },
  }

  const versionHistory = [
    {
      version: "v1.2",
      date: "December 2024",
      changes:
        "Updated DPDP Act 2023 compliance, Enhanced data protection measures, Added comprehensive policy content",
      status: "Current",
    },
    {
      version: "v1.1",
      date: "September 2024",
      changes: "Updated for Provir Application compliance, Added shipping and mission statement policies",
      status: "Previous",
    },
    {
      version: "v1.0",
      date: "February 2024",
      changes: "Initial policy framework established at company founding",
      status: "Archive",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Neural Network Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 neural-bg"></div>
      </div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 float-animation">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6">
                <Shield className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {content[language].title}
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8">{content[language].subtitle}</p>

            <div className="mb-8 p-6 rounded-lg bg-card/50 backdrop-blur-sm border holographic">
              <p className="text-lg text-balance">{content[language].intro}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  connect@blackpapers.in
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  +91 8299824396
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="privacy" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-5 mb-8 bg-card/50 backdrop-blur-sm">
              <TabsTrigger value="privacy" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Privacy
              </TabsTrigger>
              <TabsTrigger value="shipping" className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                Shipping
              </TabsTrigger>
              <TabsTrigger value="refund" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Refund
              </TabsTrigger>
              <TabsTrigger value="terms" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Terms
              </TabsTrigger>
              <TabsTrigger value="mission" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                Mission
              </TabsTrigger>
            </TabsList>

            {/* Privacy Policy */}
            <TabsContent value="privacy">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Shield className="h-6 w-6 text-primary" />
                    {content[language].privacyTitle}
                  </CardTitle>
                  <CardDescription>Last updated: December 2024 | Effective from: February 2024</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-sm mb-4">
                      Welcome to MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED. We value your privacy and are
                      committed to protecting your personal information. This Privacy Policy explains how we collect,
                      use, and share your information when you use our Provir Application and visit our website.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Information We Collect</h3>
                    <div className="space-y-3 text-sm">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="bg-muted/50 border-primary/20">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base text-primary">Personal Information</CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm">
                            <ul className="space-y-1">
                              <li>• Name, email address, phone number</li>
                              <li>• Business details and payment information</li>
                              <li>• User account credentials</li>
                              <li>• Communication preferences</li>
                            </ul>
                          </CardContent>
                        </Card>
                        <Card className="bg-muted/50 border-accent/20">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base text-accent">Non-Personal Information</CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm">
                            <ul className="space-y-1">
                              <li>• Browser type and version</li>
                              <li>• IP address and location data</li>
                              <li>• Pages visited and time spent</li>
                              <li>• Device and operating system info</li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">How We Use Your Information</h3>
                    <div className="space-y-2 text-sm">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                          <span>To process your orders and payments</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                          <span>To manage and support your use of the Provir Application</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                          <span>To communicate with you about your orders, products, and promotions</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                          <span>To improve our website and services</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                          <span>To comply with legal obligations</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Sharing Your Information</h3>
                    <div className="space-y-2 text-sm">
                      <p>We share your information only in the following circumstances:</p>
                      <ul className="space-y-1 ml-4">
                        <li>
                          • With service providers who assist with payment processing, digital KYC, and customer support
                        </li>
                        <li>• As required by law or to protect our rights</li>
                        <li>• With your explicit consent for specific purposes</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Security</h3>
                    <p className="text-sm">
                      We implement various security measures to protect your personal information, including encryption
                      and secure servers. However, no method of transmission over the internet is 100% secure.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Your Rights</h3>
                    <p className="text-sm">
                      You have the right to access, correct, or delete your personal information. Contact us at
                      connect@blackpapers.in, +91 8299824396 to exercise these rights.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Changes to This Policy</h3>
                    <p className="text-sm">
                      We may update this Privacy Policy from time to time. Changes will be posted on this page with an
                      updated revision date.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Shipping Policy */}
            <TabsContent value="shipping">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Truck className="h-6 w-6 text-primary" />
                    {content[language].shippingTitle}
                  </CardTitle>
                  <CardDescription>Digital services and product delivery information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Processing Time</h3>
                    <p className="text-sm">
                      Orders and services are processed within one business day. Processing times may vary during peak
                      seasons or for complex custom development projects.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Delivery Methods and Times</h3>
                    <div className="space-y-3">
                      <p className="text-sm">We offer various delivery methods for digital services:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="bg-muted/50 border-primary/20">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base text-primary">Standard Delivery</CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm">
                            <p>Within 24 hours estimated timeframe for most digital services and software access.</p>
                          </CardContent>
                        </Card>
                        <Card className="bg-muted/50 border-accent/20">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base text-accent">Expedited Delivery</CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm">
                            <p>1 week for custom development projects and complex integrations.</p>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Delivery Costs</h3>
                    <p className="text-sm">
                      Delivery costs for digital services are included in the service price. Any additional costs for
                      premium support or expedited delivery will be calculated at checkout.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Order Tracking</h3>
                    <p className="text-sm">
                      For physical products, once your order is shipped, you will receive a tracking number via email to
                      monitor your shipment. Digital services will be delivered via email with access credentials.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">International Delivery</h3>
                    <p className="text-sm">
                      We provide services and deliver products to select international destinations. Additional customs
                      fees and import taxes may apply, which are the responsibility of the customer.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Delays</h3>
                    <p className="text-sm">
                      We are not responsible for delivery delays caused by carriers, customs, or unforeseen
                      circumstances. We will notify customers of any significant delays and work to resolve issues
                      promptly.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Return & Refund Policy */}
            <TabsContent value="refund">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <CreditCard className="h-6 w-6 text-primary" />
                    {content[language].refundTitle}
                  </CardTitle>
                  <CardDescription>Fair and transparent refund guidelines</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Refund Policy</h3>
                    <p className="text-sm mb-3">
                      Refunds are dealt with on a case-by-case basis. Contact us at connect@blackpapers.in, +91
                      8299824396 with your order number and reason for the refund request. After approval, our finance
                      team will process your refund within 7 working days.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Non-Returnable Items</h3>
                    <div className="space-y-2 text-sm">
                      <p>Certain items are not eligible for return or refund:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            Personalized products and custom software
                          </li>
                          <li className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            Digital services after delivery
                          </li>
                          <li className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            Completed consultancy work
                          </li>
                        </ul>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            Used software licenses
                          </li>
                          <li className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            Ongoing service subscriptions
                          </li>
                          <li className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            Third-party integrations
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Exchanges</h3>
                    <p className="text-sm">
                      We offer exchanges only for defective or incorrect items. Contact us at connect@blackpapers.in,
                      +91 8299824396 to initiate an exchange.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">How to Initiate a Refund or Exchange</h3>
                    <div className="space-y-2 text-sm">
                      <ol className="space-y-2 ml-4">
                        <li>1. Contact our customer service at connect@blackpapers.in, +91 8299824396</li>
                        <li>2. Provide your order number and reason for the refund or exchange</li>
                        <li>3. We will provide instructions for proceeding with your request</li>
                        <li>4. Follow the provided instructions to complete the process</li>
                      </ol>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Terms and Conditions */}
            <TabsContent value="terms">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <FileText className="h-6 w-6 text-primary" />
                    {content[language].termsTitle}
                  </CardTitle>
                  <CardDescription>Governing the use of MICS services and products</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Introduction</h3>
                    <p className="text-sm">
                      These Terms and Conditions govern your use of our website and the Provir Application provided by
                      MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Acceptance of Terms</h3>
                    <p className="text-sm">
                      By accessing our website or using the Provir Application, you agree to be bound by these Terms and
                      Conditions.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Services and Pricing</h3>
                    <p className="text-sm mb-3">
                      All services and prices are subject to change without notice. We strive to ensure accuracy but are
                      not responsible for typographical errors.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Orders</h3>
                    <p className="text-sm">
                      We reserve the right to refuse or cancel any order for any reason, including availability, errors
                      in service or pricing information, or suspected fraud.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Payment</h3>
                    <p className="text-sm">
                      Payment must be made at the time of order. We accept various payment methods, including online
                      payments, UPI, and bank transfers.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Delivery</h3>
                    <p className="text-sm">
                      Delivery terms are outlined in our Shipping Policy. Digital services are typically delivered
                      within 24 hours.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Refunds and Exchanges</h3>
                    <p className="text-sm">Refund and exchange terms are outlined in our Return & Refund Policy.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Intellectual Property</h3>
                    <p className="text-sm">
                      All content on our website and within the Provir Application, including text, graphics, and logos,
                      is the property of MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED and is protected by
                      intellectual property laws.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Limitation of Liability</h3>
                    <p className="text-sm">
                      MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED is not liable for any direct, indirect,
                      incidental, or consequential damages arising from your use of our website, services, or products.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Governing Law</h3>
                    <p className="text-sm">
                      These Terms and Conditions are governed by the laws of Delhi | Lucknow/Bharat (India).
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Changes to Terms</h3>
                    <p className="text-sm">
                      We may update these Terms and Conditions from time to time. Changes will be posted on this page
                      with an updated revision date.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Contact Information</h3>
                    <p className="text-sm">
                      For any questions regarding these terms, contact us at connect@blackpapers.in, +91 8299824396.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mission Statement */}
            <TabsContent value="mission">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Target className="h-6 w-6 text-primary" />
                    {content[language].missionTitle}
                  </CardTitle>
                  <CardDescription>Our commitment to technological advancement and positive impact</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="mb-8 p-8 rounded-lg bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20">
                      <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Our Mission
                      </h3>
                      <p className="text-lg leading-relaxed">
                        By accomplishing these goals, MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED aims to be at
                        the forefront of technological advancements, creating a positive impact on businesses and
                        communities worldwide in the realm of Security, Compliance, and Optimization.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                      <CardHeader className="text-center">
                        <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                        <CardTitle className="text-primary">Security</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-center">
                          Implementing robust cybersecurity measures and data protection protocols to safeguard business
                          operations and customer information.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                      <CardHeader className="text-center">
                        <CheckCircle className="h-12 w-12 text-accent mx-auto mb-4" />
                        <CardTitle className="text-accent">Compliance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-center">
                          Ensuring adherence to regulatory standards including RBI guidelines, GST regulations, and
                          international compliance frameworks.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                      <CardHeader className="text-center">
                        <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                        <CardTitle className="text-primary">Optimization</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-center">
                          Streamlining business processes through innovative IT solutions, automation, and performance
                          enhancement strategies.
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-8 p-6 rounded-lg bg-muted/50 border">
                    <h4 className="text-lg font-semibold mb-4 text-primary">Our Commitment</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                        <span>
                          Delivering cutting-edge IT consulting and software solutions that drive business growth
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                        <span>Maintaining the highest standards of data security and regulatory compliance</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                        <span>Fostering innovation through continuous learning and technological advancement</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                        <span>Creating positive impact in communities through responsible business practices</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Version History */}
      <section className="py-20 bg-muted/30 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Policy Version History
              </h2>
              <p className="text-muted-foreground">Track changes and updates to our policies</p>
            </div>

            <div className="space-y-4">
              {versionHistory.map((version, index) => (
                <Card
                  key={index}
                  className={`bg-card/80 backdrop-blur-sm ${
                    version.status === "Current" ? "border-accent/50" : "border-border"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Badge variant={version.status === "Current" ? "default" : "secondary"}>
                          {version.version}
                        </Badge>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {version.date}
                        </div>
                      </div>
                      <Badge variant={version.status === "Current" ? "default" : "outline"}>{version.status}</Badge>
                    </div>
                    <p className="text-sm">{version.changes}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

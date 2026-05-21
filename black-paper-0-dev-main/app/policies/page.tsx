"use client";
// import { useLanguage } from "@/components/ui/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
} from "lucide-react";
import { policiesContent } from "@/data/policies";

export default function PoliciesPage() {
  // const { language } = useLanguage();
   const language = 'en';
  const content = policiesContent[language]; // Use the English content for now

  // Helper function to replace placeholders with actual values
  const replacePlaceholders = (text: string) => {
    return text
      .replace("{{email}}", content.contact.email)
      .replace("{{phone}}", content.contact.phone);
  };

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

            <h1 className="text-4xl md:text-6xl h-25 pt-5 justify-center font-bold mb-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {content.title}
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              {content.subtitle}
            </p>

            <div className="mb-8 p-6 rounded-lg bg-card/50 backdrop-blur-sm border holographic">
              <p className="text-lg text-balance">{content.intro}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {content.contact.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {content.contact.phone}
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
            <TabsList
              className="grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 
             mb-8 h-[70px] lg:h-[35px] 
             rounded-lg overflow-hidden 
             bg-card/50 backdrop-blur-sm 
             border border-primary/20"
            >
              <TabsTrigger
                value="privacy"
                className="flex items-center gap-2 hover:bg-primary/10 data-[state=active]:border-primary"
              >
                <Shield className="h-4 w-4" />
                {content.tabs.privacy.label}
              </TabsTrigger>
              <TabsTrigger
                value="shipping"
                className="flex items-center gap-2  hover:bg-primary/10 data-[state=active]:border-primary"
              >
                <Truck className="h-4 w-4" />
                {content.tabs.shipping.label}
              </TabsTrigger>
              <TabsTrigger
                value="refund"
                className="flex items-center gap-2 hover:bg-primary/10 data-[state=active]:border-primary"
              >
                <CreditCard className="h-4 w-4" />
                {content.tabs.refund.label}
              </TabsTrigger>
              <TabsTrigger
                value="terms"
                className="flex items-center gap-2 hover:bg-primary/10 data-[state=active]:border-primary"
              >
                <FileText className="h-4 w-4" />
                {content.tabs.terms.label}
              </TabsTrigger>
              <TabsTrigger
                value="mission"
                className="flex items-center gap-2 hover:bg-primary/10 data-[state=active]:border-primary"
              >
                <Target className="h-4 w-4" />
                {content.tabs.mission.label}
              </TabsTrigger>
            </TabsList>

            {/* Privacy Policy */}
            <TabsContent value="privacy">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Shield className="h-6 w-6 text-primary" />
                    {content.tabs.privacy.title}
                  </CardTitle>
                  <CardDescription>
                    Last updated: {content.tabs.privacy.lastUpdated} | Effective
                    from: {content.tabs.privacy.effectiveFrom}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-sm mb-4">
                      {content.tabs.privacy.welcome}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.privacy.sections.informationWeCollect.title}
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="bg-muted/50 border-primary/20">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base text-primary">
                              {
                                content.tabs.privacy.sections
                                  .informationWeCollect.personalInfo.title
                              }
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm">
                            <ul className="space-y-1">
                              {content.tabs.privacy.sections.informationWeCollect.personalInfo.items.map(
                                (item, index) => (
                                  <li key={index}>• {item}</li>
                                ),
                              )}
                            </ul>
                          </CardContent>
                        </Card>
                        <Card className="bg-muted/50 border-accent/20">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base text-accent">
                              {
                                content.tabs.privacy.sections
                                  .informationWeCollect.nonPersonalInfo.title
                              }
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm">
                            <ul className="space-y-1">
                              {content.tabs.privacy.sections.informationWeCollect.nonPersonalInfo.items.map(
                                (item, index) => (
                                  <li key={index}>• {item}</li>
                                ),
                              )}
                            </ul>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.privacy.sections.howWeUseInfo.title}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <ul className="space-y-2">
                        {content.tabs.privacy.sections.howWeUseInfo.items.map(
                          (item, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.privacy.sections.sharingInfo.title}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        {content.tabs.privacy.sections.sharingInfo.description}
                      </p>
                      <ul className="space-y-1 ml-4">
                        {content.tabs.privacy.sections.sharingInfo.items.map(
                          (item, index) => (
                            <li key={index}>• {item}</li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.privacy.sections.security.title}
                    </h3>
                    <p className="text-sm">
                      {content.tabs.privacy.sections.security.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.privacy.sections.yourRights.title}
                    </h3>
                    <p className="text-sm">
                      {replacePlaceholders(
                        content.tabs.privacy.sections.yourRights.description,
                      )}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.privacy.sections.policyChanges.title}
                    </h3>
                    <p className="text-sm">
                      {content.tabs.privacy.sections.policyChanges.description}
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
                    {content.tabs.shipping.title}
                  </CardTitle>
                  <CardDescription>
                    {content.tabs.shipping.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.shipping.sections.processingTime.title}
                    </h3>
                    <p className="text-sm">
                      {
                        content.tabs.shipping.sections.processingTime
                          .description
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.shipping.sections.deliveryMethods.title}
                    </h3>
                    <div className="space-y-3">
                      <p className="text-sm">
                        {
                          content.tabs.shipping.sections.deliveryMethods
                            .description
                        }
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {content.tabs.shipping.sections.deliveryMethods.methods.map(
                          (method, index) => (
                            <Card
                              key={index}
                              className="bg-muted/50 border-primary/20"
                            >
                              <CardHeader className="pb-3">
                                <CardTitle className="text-base text-primary">
                                  {method.name}
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="text-sm">
                                <p>{method.description}</p>
                              </CardContent>
                            </Card>
                          ),
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.shipping.sections.deliveryCosts.title}
                    </h3>
                    <p className="text-sm">
                      {content.tabs.shipping.sections.deliveryCosts.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.shipping.sections.orderTracking.title}
                    </h3>
                    <p className="text-sm">
                      {content.tabs.shipping.sections.orderTracking.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {
                        content.tabs.shipping.sections.internationalDelivery
                          .title
                      }
                    </h3>
                    <p className="text-sm">
                      {
                        content.tabs.shipping.sections.internationalDelivery
                          .description
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.shipping.sections.delays.title}
                    </h3>
                    <p className="text-sm">
                      {content.tabs.shipping.sections.delays.description}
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
                    {content.tabs.refund.title}
                  </CardTitle>
                  <CardDescription>
                    {content.tabs.refund.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.refund.sections.refundPolicy.title}
                    </h3>
                    <p className="text-sm mb-3">
                      {replacePlaceholders(
                        content.tabs.refund.sections.refundPolicy.content,
                      )}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.refund.sections.nonReturnable.title}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        {content.tabs.refund.sections.nonReturnable.titleTag}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <ul className="space-y-2 text-sm">
                          {content.tabs.refund.sections.nonReturnable.items
                            .slice(0, 3)
                            .map((item, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <AlertTriangle className="h-4 w-4 text-destructive" />
                                {item}
                              </li>
                            ))}
                        </ul>
                        <ul className="space-y-2 text-sm">
                          {content.tabs.refund.sections.nonReturnable.items
                            .slice(3)
                            .map((item, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <AlertTriangle className="h-4 w-4 text-destructive" />
                                {item}
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.refund.sections.exchanges.title}
                    </h3>
                    <p className="text-sm">
                      {replacePlaceholders(
                        content.tabs.refund.sections.exchanges.content,
                      )}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {content.tabs.refund.sections.howToInitiate.title}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <ol className="space-y-2 ml-4">
                        {content.tabs.refund.sections.howToInitiate.steps.map(
                          (step, index) => (
                            <li key={index}>
                              {index + 1}. {replacePlaceholders(step)}
                            </li>
                          ),
                        )}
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
                    {content.tabs.terms.title}
                  </CardTitle>
                  <CardDescription>
                    {content.tabs.terms.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {Object.entries(content.tabs.terms.sections).map(
                    ([key, section]) => (
                      <div key={key}>
                        <h3 className="text-lg font-semibold mb-3 text-primary">
                          {section.title}
                        </h3>
                        <p className="text-sm">
                          {replacePlaceholders(section.content)}
                        </p>
                      </div>
                    ),
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mission Statement */}
            <TabsContent value="mission">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Target className="h-6 w-6 text-primary" />
                    {content.tabs.mission.title}
                  </CardTitle>
                  <CardDescription>
                    {content.tabs.mission.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="mb-8 p-8 rounded-lg bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20">
                      <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {content.tabs.mission.sections.ourMission.title}
                      </h3>
                      <p className="text-lg leading-relaxed">
                        {content.tabs.mission.sections.ourMission.content}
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
                          Implementing robust cybersecurity measures and data
                          protection protocols to safeguard business operations
                          and customer information.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                      <CardHeader className="text-center">
                        <CheckCircle className="h-12 w-12 text-accent mx-auto mb-4" />
                        <CardTitle className="text-accent">
                          Compliance
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-center">
                          Ensuring adherence to regulatory standards including
                          RBI guidelines, GST regulations, and international
                          compliance frameworks.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                      <CardHeader className="text-center">
                        <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                        <CardTitle className="text-primary">
                          Optimization
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-center">
                          Streamlining business processes through innovative IT
                          solutions, automation, and performance enhancement
                          strategies.
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-8 p-6 rounded-lg bg-muted/50 border">
                    <h4 className="text-lg font-semibold mb-4 text-primary">
                      {content.tabs.mission.sections.commitment.title}
                    </h4>
                    <div className="space-y-3 text-sm">
                      {content.tabs.mission.sections.commitment.items.map(
                        (item, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ),
                      )}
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
              <h2 className="text-3xl font-bold h-15 pt-5 justify-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {content.versionHistoryTitle}
              </h2>
              <p className="text-muted-foreground">
                {content.versionHistoryDescription}
              </p>
            </div>

            <div className="space-y-4">
              {content.versionHistory.map((version, index) => (
                <Card
                  key={index}
                  className={`bg-card/80 backdrop-blur-sm ${
                    version.statusType === 0
                      ? "border-accent/50"
                      : "border-border"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            version.statusType === 0 ? "default" : "secondary"
                          }
                        >
                          {version.version}
                        </Badge>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {version.date}
                        </div>
                      </div>
                      <Badge
                        variant={
                          version.statusType === 0 ? "default" : "secondary"
                        }
                      >
                        {version.status}
                      </Badge>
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
  );
}

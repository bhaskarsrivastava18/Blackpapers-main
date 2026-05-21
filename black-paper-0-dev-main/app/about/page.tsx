"use client";

import CTASection from "@/components/cta-section";
import WhyChooseSection from "@/components/services_ui/whyChooseSection";
import Testimonials from "@/components/testimonials";
import { Card, CardContent } from "@/components/ui/card";
import FoundersSection from "@/components/ui/foundersSection";
import {
  Users,
  Award,
  Target,
  Heart,
  TrendingUp,
  Shield,
  Zap,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function AboutPage() {
  const [showAllParagraphs1, setShowAllParagraphs1] = useState(false);
  const [showAllParagraphs2, setShowAllParagraphs2] = useState(false);
  const [showAllParagraphs3, setShowAllParagraphs3] = useState(false);

  const ourTeam = [
    {
      image: "/ourTeam1.jpg",
      title: "Shwetank Diwedi",
      description: "Chief Technical Officer",
      // bio: "Visionary leader driving innovation in education technology"
    },
    {
      image: "/ourTeam2.jpg",
      title: "Deepansh Raj",
      description: "Advisor (IIT Madras)",
      // bio: "Strategic business architect transforming educational partnerships"
    },
    {
      image: "/ourTeam3.jpg",
      title: "CA Sahil Bansal",
      description: "Advisor (CA)",
      // bio: "Strategic business architect transforming educational partnerships",
    },
    {
      image: "/ourTeam4.jpg",
      title: "Swati Hansda",
      description: "Data Analyst (IIT Madras)",
      // bio: "Strategic business architect transforming educational partnerships",
    },
  ];

  return (
    <main className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="pt-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-8">
          {/* Left Content */}
          <div className="max-w-3xl text-center">
            {" "}
            {/* Added text-center for centering */}
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              About{" "}
              <span className="text-gradient bg-gradient-to-r from-white to-white/80 bg-clip-text">
                BlackPapers
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90 leading-relaxed">
              A Unit of Tributaries Unicorn LLP
            </p>
            {/* Feature badges */}
            <div className="flex flex-wrap gap-4 justify-center pb-8">
              {" "}
              {/* Added justify-center to center the badges */}
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Shield className="w-5 h-5" />
                <span>100% Compliant</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Award className="w-5 h-5" />
                <span>ISO Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>5000+ Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-muted/30 border border-accent/20 p-8 rounded-lg">
            <p className="text-base leading-relaxed mb-6 text-foreground">
              <span className="font-semibold">
                BlackPapers (A Unit of Tributaries Unicron LLP)
              </span>{" "}
              is a hybrid legal-tech marketplace for Startups, MSMEs, and NGOs.
              Our expert Sarthies handle compliance, taxation, legal,
              accounting, registrations, and finance end to end so founders can
              move faster with fewer headaches.
              {/* <div/> */}
              <br />
              <br />
              We pair transparent, startup-friendly pricing with a seamless
              digital workflow on{" "}
              <span className="font-semibold">blackpapers.in</span>. Track
              progress, skip paperwork chaos, and get reliable, on-time
              execution without hidden costs or jargon.
              <br />
              <br />
              {/* <div/> */}
              Beyond compliance, we help you build a stronger brand and digital
              presence with clear, execution-ready roadmaps. From setup to
              scale, our outcome-focused team keeps you compliant, confident,
              and free to focus on growth.
            </p>

            {/* Bottom Navigation */}
          </div>
        </div>
      </section>

      {/* Why Startups & SMEs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Use 12-column grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Image Column (≈30%) */}
              <div className="lg:col-span-3 relative">
                <div className="relative z-10">
                  <Image
                    src="whyStartups.svg"
                    alt="Why Startups"
                    width={600}
                    height={600}
                    className="rounded-2xl shadow-2xl w-full h-auto object-contain"
                  />
                </div>

                {/* Gradient Effects */}
                <div className="absolute -z-10 -left-20 top-0 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl"></div>
                <div className="absolute -z-10 -right-20 bottom-0 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl"></div>
              </div>

              {/* Text Column (≈70%) */}
              <div className="lg:col-span-9">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center lg:text-left">
                  Why <span className="text-gradient">Startups</span> &{" "}
                  <span className="text-gradient">SMEs</span>?
                </h2>

                <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
                  <CardContent className="p-8">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      Young startups often face challenges in managing their
                      finances and navigating compliance hurdles,{" "}
                      <span className="text-accent font-semibold">
                        leading to wrong decisions and draining funds.
                      </span>{" "}
                      Many can’t afford top-tier consultancies — that’s where{" "}
                      <span className="text-accent font-semibold">
                        BlackPapers
                      </span>{" "}
                      steps in, offering{" "}
                      <span className="text-accent font-semibold">
                        complete solutions and expert consulting
                      </span>{" "}
                      at an affordable cost. Our unique product,{" "}
                      <span className="text-accent font-bold">Virtual CFO</span>
                      , is a game-changer helping startups grow with a bang!
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-9">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center lg:text-left">
                  Vision
                </h2>
                <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
                  <CardContent className="p-8">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      Our vision is to create an ecosystem and structure where
                      every emerging or young business, including MSMEs,
                      Startups, and NGOs, can{" "}
                      <span className="text-accent font-semibold">
                        access top-tier professional services at an affordable
                        cost.
                      </span>{" "}
                      We achieve this by proper utilization of technology, which
                      reducing human interaction to a minimum costs and also
                      eliminating errors, and delivering services with positive
                      impact.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-3 relative">
                <div className="relative z-10">
                  <Image
                    src="vision.svg"
                    alt="Vision"
                    width={600}
                    height={600}
                    className="rounded-2xl shadow-2xl animate-pulse"
                  />
                </div>
                {/* Gradient Effects */}
                <div className="absolute -z-10 -right-20 top-0 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl"></div>
                <div className="absolute -z-10 -left-20 bottom-0 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why NGOs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-9">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center lg:text-left">
                  Why <span className="text-gradient">NGOs</span>?
                </h2>
                <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
                  <CardContent className="p-8">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      Several surveys have yielded results indicating that
                      Indian NGOs are facing challenges in carrying out their
                      work. These challenges include difficulties in{" "}
                      <span className="text-accent font-semibold">
                        raising funds, poor governance, the absence of strategic
                        planning, poor networking,
                      </span>{" "}
                      and{" "}
                      <span className="text-accent font-semibold">
                        inadequate communication.
                      </span>{" "}
                      We are striving to assist them in their revival efforts.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-3 relative">
                <div className="relative z-10">
                  <Image
                    src="whyNGOs.svg"
                    alt="Why NGOs"
                    width={600}
                    height={600}
                    className="rounded-2xl shadow-2xl"
                  />
                </div>
                {/* Gradient Effects */}
                <div className="absolute -z-10 -right-20 top-0 w-72 h-72 bg-green-500/30 rounded-full blur-3xl"></div>
                <div className="absolute -z-10 -left-20 bottom-0 w-72 h-72 bg-emerald-500/30 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-3 relative">
                <div className="relative z-10">
                  <Image
                    src="mission.svg"
                    alt="Mission"
                    width={600}
                    height={600}
                    className="rounded-2xl shadow-2xl animate-pulse"
                  />
                </div>
                {/* Gradient Effects */}
                <div className="absolute -z-10 -left-20 top-0 w-72 h-72 bg-orange-500/30 rounded-full blur-3xl"></div>
                <div className="absolute -z-10 -right-20 bottom-0 w-72 h-72 bg-red-500/30 rounded-full blur-3xl"></div>
              </div>

              <div className="lg:col-span-9">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center lg:text-left">
                  Mission
                </h2>
                <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-l-4 border-accent">
                  <CardContent className="p-8">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      Our mission is to{" "}
                      <span className="text-accent font-semibold">
                        streamline business development and cultivate the
                        entrepreneurial mindset
                      </span>{" "}
                      to achieve the{" "}
                      <span className="text-accent font-semibold">
                        growth and goals of the organization
                      </span>{" "}
                      and also help to enhance your business in each and every
                      aspect, which is not limited to your compliances, allowing
                      you to{" "}
                      <span className="text-accent font-semibold">
                        focus on your other core activities
                      </span>{" "}
                      more effectively.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl text-white md:text-5xl font-bold text-center mb-12">
              What We <span className="text-gradient">Offer </span>?
            </h2>
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="WhatWeOffer.svg"
                  alt="What we Offer"
                  width={1200}
                  height={800}
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </div>
              {/* Gradient Effects */}
              <div className="absolute -z-10 -left-20 top-1/2 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -right-20 top-1/2 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 justify-center mb-12">
            {/* <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-white" />
            </div> */}
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Business  <span className="text-gradient">Modal</span> 
            </h2>
          </div>

          <div className="relative">
              <div className="relative z-10">
                <Image
                  src="business_modal.jpeg"
                  alt=" Business Modal"
                  width={1200}
                  height={800}
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </div>
              {/* Gradient Effects */}
              <div className="absolute -z-10 -left-20 top-1/2 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -right-20 top-1/2 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
            </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Meet Our <span className="text-gradient">Founders</span>
          </h2>

          {/* Founder 1 - Vishvendra Tripathi */}
          <div className="max-w-7xl mx-auto mb-16">
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-t-4 border-accent overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className="relative p-8">
                    <div className="relative z-10">
                      <Image
                        src="founder1.jpg"
                        alt="Vishvendra Tripathi"
                        width={500}
                        height={500}
                        className="rounded-2xl shadow-2xl"
                      />
                    </div>
                    {/* Gradient Effects */}
                    <div className="absolute -z-10 -left-20 top-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute -z-10 -right-20 bottom-0 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
                  </div>

                  <div className="p-8">
                    <div className="mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        Vishvendra Tripathi
                      </h3>
                      <p className="text-lg text-accent font-semibold">
                        (CEO & Co-Founder)
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        Vishvendra is the guy behind building a brand of various
                        businesses BlackPapers, Chai Batta, and NGO Monk. This
                        led him to discover his passion for entrepreneurship,
                        branding, and designing. With his newfound interest,
                        Vishvendra started consulting for his cousins, friends,
                        and brothers' businesses. He built a strong portfolio in
                        the area of brand building, which allowed him to move
                        towards providing freelancing services.
                      </p>

                      {showAllParagraphs1 && (
                        <>
                          <p className="text-muted-foreground leading-relaxed">
                            Throughout his career, Vishvendra always had the
                            vision to promote young entrepreneurship in India.
                            He has worked at Bajal Capital, a CA Firm in
                            Gurgaon, Artech INC., and other businesses. In
                            addition to his consulting work, he also owns a
                            startup called "ChaiBatta," which currently operates
                            locally in his hometown.
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            His journey is a testament to the fact that one can
                            always explore new avenues and pursue their passion,
                            no matter how different it is from their core
                            profession. His commitment to promoting
                            entrepreneurship and building strong brands has made
                            a positive impact on many businesses in India.
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            His story is an inspiration for anyone looking to
                            explore new areas and passions. His dedication to
                            promoting young entrepreneurship in India is
                            laudable, and his experiences in finance, taxation,
                            and audits have provided a strong foundation for his
                            current pursuits in entrepreneurship, branding, and
                            design.
                          </p>
                        </>
                      )}

                      <button
                        onClick={() =>
                          setShowAllParagraphs1(!showAllParagraphs1)
                        }
                        className="flex items-center gap-2 text-accent font-semibold hover:underline transition-all"
                      >
                        {showAllParagraphs1 ? (
                          <>
                            Read Less <ChevronUp className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            Read More <ChevronDown className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Founder 2 - Rituraj Shukla */}
          <div className="max-w-7xl mx-auto">
            <Card className="card-shadow bg-gradient-to-br from-card to-muted/30 border-t-4 border-accent overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className="p-8 order-2 lg:order-1">
                    <div className="mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        Rituraj Shukla
                      </h3>
                      <p className="text-lg text-accent font-semibold">
                        (CBO & Co-Founder)
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        Rituraj, known as the "King of All Seasons," is an
                        experienced entrepreneur and savvy strategist. His
                        journey began as a dedicated participant in an Affiliate
                        Program within a leading company. Excelling in his role,
                        he developed a keen interest in sales, which led him
                        into the realm of marketing.
                      </p>

                      {showAllParagraphs3 && (
                        <>
                          <p className="text-muted-foreground leading-relaxed">
                            In 2017, Rituraj ventured into the marketing field,
                            working with various agencies both as an employee
                            and a freelancer. Along the way, he noticed a
                            significant gap in the market. Many agencies offered
                            marketing services but lacked a deep understanding
                            of business fundamentals, focusing solely on product
                            promotion and sales.
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            Motivated to address this gap, Rituraj founded
                            BlackPapers—a pioneering initiative dedicated to
                            authentic Business Management Consultancy. As
                            BlackPapers' Chief Business Officer, he leads with
                            determination, understanding both customer needs and
                            team dynamics. Rituraj's commitment to holistic
                            business growth, beyond mere sales, defines his
                            approach.
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            Through adept management of sales, branding,
                            marketing, growth strategies, and customer
                            relations, Rituraj elevates BlackPapers to a leading
                            Business Management Consulting firm, not only in
                            Delhi but across India. His blend of youthful energy
                            and seasoned experience guides BlackPapers in
                            achieving 360-degree turnaround successes for
                            clients.
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            Confident and authoritative, Rituraj embodies
                            entrepreneurial leadership, propelling BlackPapers
                            to the forefront of the consulting industry.
                          </p>
                        </>
                      )}

                      <button
                        onClick={() =>
                          setShowAllParagraphs3(!showAllParagraphs3)
                        }
                        className="flex items-center gap-2 text-accent font-semibold hover:underline transition-all"
                      >
                        {showAllParagraphs3 ? (
                          <>
                            Read Less <ChevronUp className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            Read More <ChevronDown className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="relative p-8 order-1 lg:order-2">
                    <div className="relative z-10">
                      <Image
                        src="founder2.jpg"
                        alt="Rituraj Shukla"
                        width={500}
                        height={500}
                        className="rounded-2xl shadow-2xl"
                      />
                    </div>
                    {/* Gradient Effects */}
                    <div className="absolute -z-10 -right-20 top-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute -z-10 -left-20 bottom-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Sarthies Section */}
      <FoundersSection 
      images={ourTeam}
      ourTeam={true}/>

      {/* Media Coverage */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            What <span className="text-gradient">Media</span> Says About Us?
          </h2>

          <div className="max-w-5xl mx-auto">
            <a
              href="https://www.hindustantimes.com/brand-stories/top-10-ceos-share-their-vision-for-success-101710415625526.html"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-accent/50 transition-all duration-300 group-hover:scale-[1.02]">
                <Image
                  src="mediaCoverage.svg"
                  alt="Media Coverage"
                  width={1200}
                  height={600}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                  <p className="text-white font-semibold text-lg">
                    Click to read full article →
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      {/* <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 justify-center mb-12">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Impact</h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { number: "5000+", label: "Happy Clients", icon: Users, color: "from-blue-500 to-cyan-500" },
                { number: "10+", label: "Years Experience", icon: Clock, color: "from-purple-500 to-pink-500" },
                { number: "50+", label: "Expert Team", icon: Award, color: "from-green-500 to-emerald-500" },
                { number: "99%", label: "Success Rate", icon: TrendingUp, color: "from-orange-500 to-red-500" },
              ].map((stat, index) => (
                <Card key={index} className="card-shadow border-border hover:border-accent transition-all hover:-translate-y-2 group">
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">{stat.number}</div>
                    <div className="text-lg text-muted-foreground font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, TrendingUp, Users, Clock, Award } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"; // ✅ your existing carousel component
import VideoMarquee from "./VideoMarquee";

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    company: "Tech Innovations Pvt Ltd",
    role: "Founder & CEO",
    content:
      "BlackPapers made our company registration process seamless. Their expertise and guidance helped us navigate complex compliance requirements effortlessly.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    company: "Creative Solutions",
    role: "Managing Director",
    content:
      "Outstanding service for trademark filing. The team was professional, responsive, and delivered results faster than expected. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amit Patel",
    company: "Manufacturing Co.",
    role: "Finance Head",
    content:
      "Their tax advisory services have saved us significant costs. The strategic planning and compliance support have been invaluable for our growth.",
    rating: 5,
  },
  // add more testimonials if needed to test autoplay
];

const stats = [
  {
    number: "500+",
    label: "Satisfied Clients",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
  },
  {
    number: "10+",
    label: "Years Experience",
    icon: Clock,
    color: "from-purple-500 to-pink-500",
  },
  {
    number: "1000+",
    label: "Projects Completed",
    icon: Award,
    color: "from-green-500 to-emerald-500",
  },
  {
    number: "100%",
    label: "Success Rate",
    icon: TrendingUp,
    color: "from-orange-500 to-red-500",
  },
];

const video = [
  {
    id: "diIyrK2enfc",
    title: "",
    url: "https://youtube.com/shorts/IJ-0vUA0HQg",
    captionLink: "",
  },
  {
    id: "n7w5W6HYU_0",
    title: "",
    url: "https://www.youtube.com/shorts/hEZUFDgSc4Q",
    captionLink: "",
  },
  {
    id: "hDpderWMPrA",
    title: "",
    url: "https://youtube.com/shorts/hDpderWMPrA?feature=share",
    captionLink: "",
  },
  {
    id: "a084u3dpDd8",
    title: "",
    url: "https://youtube.com/shorts/a084u3dpDd8?feature=share",
    captionLink: "",
  },
  // {
  //   id: "h4q_oKgbNaY",
  //   title: "",
  //   url: "https://youtube.com/shorts/h4q_oKgbNaY",
  //   captionLink: "",
  // },
  // {
  //   id: "9hxPyHoHMls",
  //   title: "",
  //   url: "https://www.youtube.com/shorts/9hxPyHoHMls",
  //   captionLink: "",
  // },
  // {
  //   id: "Nbsala1MVJ4",
  //   title: "",
  //   url: "https://www.youtube.com/shorts/Nbsala1MVJ4",
  //   captionLink: "",
  // },
];

export default function Testimonials() {
  return (
    <section className="pt-12 pb-20 bg-muted/30">
      {/* Stats */}
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="flex items-center gap-3 justify-center mb-12">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Our Impact
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="premium-card border-white/5 hover:border-primary transition-all duration-500 hover:-translate-y-3 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-xl`}
                  >
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl md:text-5xl font-black text-primary mb-3 group-hover:scale-110 transition-transform">
                    {stat.number}
                  </div>
                  <div className="text-lg text-muted-foreground font-bold tracking-tight">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center my-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          What Our <span className="text-gradient">Clients Say</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Don't just take our word for it — hear from businesses who trust
          BlackPapers
        </p>
      </div>

      {/* Carousel */}
      {/* <div className="relative overflow-visible px-4 sm:px-6 lg:px-8">
        <Carousel
          className="relative overflow-visible"
          itemsCount={testimonials.length}
          autoPlayIfMoreThan={4}
          autoDelay={3000}
          pauseOnHover
          opts={{ align: "start" }}
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((t, index) => (
              <CarouselItem
                key={index}
                className="pl-4 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <Card className="card-shadow bg-card border-border h-full">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-center mb-4">
                      <Quote className="w-8 h-8 text-accent/30 mr-2" />
                      <div className="flex">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed italic">
                      “{t.content}”
                    </p>
                    <div className="mt-auto border-t border-border pt-4">
                      <div className="font-semibold text-card-foreground">
                        {t.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {t.role}
                      </div>
                      <div className="text-sm text-accent font-medium">
                        {t.company}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="-left-6 md:-left-8 top-1/2 -translate-y-1/2 z-20 pointer-events-auto shadow-lg bg-background border border-border hover:bg-accent hover:text-white" />
          <CarouselNext className="-right-6 md:-right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-auto shadow-lg bg-background border border-border hover:bg-accent hover:text-white" />
        </Carousel>
      </div> */}
      <VideoMarquee videos={video} isTestimonail={true} />
    </section>
  );
}

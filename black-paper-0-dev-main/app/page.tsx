import HeroSection from "@/components/hero-section";
import ServicesTeaser from "@/components/services-teaser";
import WorkingProcess from "@/components/working-process";
import WhyBlackPapers from "@/components/why-blackpapers";
import Testimonials from "@/components/testimonials";
import CTASection from "@/components/cta-section";
import VideoMarquee from "@/components/VideoMarquee";
import ContactForm from "@/components/contactForm";
import SetCookies from "@/components/setcookies";

export default function HomePage() {

  return (
    <main className="min-h-screen pt-32">
      <HeroSection />
      <VideoMarquee />
      <ServicesTeaser />
      <WorkingProcess />
      <WhyBlackPapers />
      <Testimonials />
      {/* <ContactForm/> */}
      <CTASection />
      <SetCookies/>
    </main>
  );
}
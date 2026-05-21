"use client";

import Link from "next/link";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  Youtube,
  ArrowUp,
} from "lucide-react";
import { Button } from "./ui/button";

const footerSections = [
  {
    title: "Services",
    links: [
      { label: "Company Registration", href: "/services/company-registration" },
      { label: "Trademark Filing", href: "/services/trademark-filing" },
      { label: "Tax Advisory", href: "/services/tax-advisory" },
      { label: "Audit Services", href: "/services/audit-services" },
      { label: "Annual Compliances", href: "/services/annual-compliances" },
      { label: "GST Services", href: "/services/gst-services" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "Income Tax", href: "#" },
      { label: "Goods & Services Tax", href: "#" },
      { label: "NGO Darpan", href: "#" },
      { label: "MCA Portal", href: "#" },
      { label: "Get Grants Alert", href: "#" },
      { label: "eAnudaan", href: "#" },
      { label: "MarkedEDGE", href: "#" },
      { label: "Sahil Krishan & Associates", href: "#" },
    ],
  },
  {
    title: "Tools & Calculations",
    links: [
      { label: "80G Calculator", href: "#" },
      { label: "Compliance Calculator", href: "#" },
      { label: "Invoice Generator", href: "#" },
      { label: "Task Management", href: "#" },
      { label: "Ebooks", href: "#" },
      { label: "Newsletters", href: "#" },
      { label: "and many more!!", href: "#" },
    ],
  },
  {
    title: "Contact us",
    links: [
      { label: "Partner us", href: "/contact" },
      { label: "Job Postings", href: "/careers" },
      { label: "ESS Portal", href: "#" },
      { label: "Press Release", href: "#" },
      { label: "News Articles", href: "#" },
      { label: "Featured in", href: "#" },
      { label: "Blogs", href: "/blog" },
      { label: "Videos", href: "#" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Refund Policy", href: "/refunds" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Submit your Grievance", href: "/grievance" },
      { label: "Free Consulting", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Confidentiality", href: "#" },
    ],
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/theblackpapers",
    icon: Facebook,
  },
  {
    name: "Twitter",
    href: "https://x.com/BlackPapers_in",
    icon: Twitter,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/87978757/admin/dashboard/",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/theblackpapers/",
    icon: Instagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@theblackpapers",
    icon: Youtube, // agar tu `lucide-react` use kar raha hai to `Youtube` icon bhi import karna hoga
  },
];

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-[#080a10] text-primary-foreground dark:border-t dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-x-6 gap-y-10 lg:gap-x-4 xl:gap-x-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 space-y-6 lg:pr-4">
            {/* About text */}
            <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-xl">
              Hybrid Legal-Tech Marketplace for Startups & MSME to manage
              their Compliances, Taxation, Legal, Accounting & Financial
              Needs.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col space-y-3">
              <div className="flex items-center text-primary-foreground/90">
                <div className="p-2 bg-white/10 rounded-full mr-3 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">+91 82998 24396</span>
              </div>
              <div className="flex items-center text-primary-foreground/90">
                <div className="p-2 bg-white/10 rounded-full mr-3 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">connect@blackpapers.in</span>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://razorpay.me/@blackpapers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button size="sm" className="btn-gradient text-white font-medium text-xs w-full">
                    Make Payment
                  </Button>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button size="sm" className="btn-gradient text-white font-medium text-xs w-full">
                    Our Partner
                  </Button>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-lg h-40 w-full">
              <iframe
                title="BlackPapers Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2888.9563885151783!2d77.26829607168884!3d28.537178907385094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56d34e5ffa9%3A0x7edf79db2b28f0c9!2sBlackPapers.in%20(A%20Unit%20of%20Tributaries%20Unicorn%20LLP)!5e1!3m2!1sen!2sin!4v1766079033091!5m2!1sen!2sin"
                className="w-full h-full rounded-lg"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="relative lg:pl-4 xl:pl-6">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden lg:block"></div>
              <h3 className="text-base font-bold text-white mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/80 hover:translate-x-1 inline-block hover:text-accent transition-colors underline-hover leading-tight"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-2 sm:mt-3 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left">
            <p className="text-sm sm:text-base text-primary-foreground/60 mt-1">
              © {new Date().getFullYear()} - Tributaries Unicorn LLP. All rights
              reserved.
            </p>
            <p className="text-sm sm:text-base text-primary-foreground/60 mt-1">
              <a
                href="https://mics.asia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                Developed by MANDAR (MICS)
              </a>
            </p>
          </div>

          <div className="flex space-x-6 mt- md:mt-0">
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  <link.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* Back to Top */}
        {/* <button
          onClick={scrollToTop}
          className="fixed bottom-6 sm:bottom-8 right-6 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 
    bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500
    rounded-full flex items-center justify-center shadow-lg transition-all duration-300
    hover:scale-110 active:scale-90 hover:shadow-xl z-[100]"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </button> */}

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/8299824396"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 sm:bottom-6 left-6 sm:left-8 w-10 h-10 sm:w-12 sm:h-12 
    bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg 
    transition-all duration-300 hover:scale-110 active:scale-90 hover:shadow-xl z-[100]"
          aria-label="Chat on WhatsApp"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.231 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.964-.941 1.162-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}

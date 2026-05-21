"use client";

import { openContactModal } from "../contact-modal";

interface ServiceHeroProps {
  title: string;
  author?: string;
  lastUpdated?: string;
  servicesCount?: string;
  rating?: string;
  readers?: string;
}

export default function ServiceHeroSection({
  title,
  author,
  lastUpdated,
  servicesCount,
  rating,
  readers,
}: ServiceHeroProps) {
  return (
    <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Left Content */}
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            {title}
          </h1>
          <p className="text-sm text-primary-foreground/70 mb-6">
            Written by: {author} | Edited By: Editor | Updated On: {lastUpdated}{" "}
            | {servicesCount} Services done | {rating} Google Reviews |{" "}
            {readers} Readers
          </p>
        </div>

        {/* Right Button */}
        <div className="hidden md:flex flex-col items-center justify-center">
          <button
            onClick={openContactModal}
            className="flex items-center justify-center rounded-md btn-gradient text-white font-medium transition-all duration-200 p-2"
          >
            Schedule a call
            <span className="ml-2 text-[16px] font-bold">&rsaquo;</span>
          </button>
          <p className="text-xs text-primary-foreground/60 mt-2 italic">
            Click to talk with our team
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";
import React, { useState, useEffect, useRef } from "react";

type Founder = {
  image: string;
  title: string;
  description: string;
  bio?: string;
};

type FoundersSectionProps = {
  images: Founder[];
  ourTeam?: boolean;
  autoScrollInterval?: number;
};

export default function FoundersSection({
  images,
  ourTeam = false,
  autoScrollInterval = 2000,
}: FoundersSectionProps) {
  const [centerIndex, setCenterIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll effect
  useEffect(() => {
    if (isHovered || images.length <= 1) return;

    const interval = setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % images.length);
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [images.length, autoScrollInterval, isHovered]);

  const getVisibleCards = () => {
    const visible = [];
    const totalCards = images.length;

    // Show 5 cards at a time (2 left, center, 2 right)
    for (let i = -2; i <= 2; i++) {
      const index = (centerIndex + i + totalCards) % totalCards;
      visible.push({ founder: images[index], actualIndex: index, position: i });
    }

    return visible;
  };

  const getCardStyle = (position: number) => {
    const absPosition = Math.abs(position);

    let scale = 1;
    let opacity = 1;
    let zIndex = 0;
    let translateX = position * 340; // Card width + gap

    if (absPosition === 0) {
      // Center card - largest
      scale = 1.2;
      opacity = 1;
      zIndex = 10;
    } else if (absPosition === 1) {
      // Adjacent cards - medium
      scale = 0.85;
      opacity = 0.7;
      zIndex = 5;
    } else {
      // Far cards - smallest
      scale = 0.7;
      opacity = 0.4;
      zIndex = 1;
    }

    return {
      transform: `translateX(${translateX}px) scale(${scale})`,
      opacity,
      zIndex,
      transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
    };
  };

  const handlePrevious = () => {
    setCenterIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCenterIndex((prev) => (prev + 1) % images.length);
  };

  const visibleCards = getVisibleCards();
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        {ourTeam ? (
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            Our <span className="text-gradient">Teams</span>
          </h2>
        ) : (
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            Our <span className="text-gradient">Sarthies</span>
          </h2>
        )}

        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="relative max-w-7xl mx-auto h-[600px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Cards Container - Centered with overflow hidden */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div className="relative w-80 h-full">
              {visibleCards.map(({ founder, actualIndex, position }) => {
                const isCentered = position === 0;

                return (
                  <div
                    key={actualIndex}
                    style={getCardStyle(position)}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 cursor-pointer"
                    onClick={() => setCenterIndex(actualIndex)}
                  >
                    <div
                      className={`card-shadow border border-border hover:border-accent transition-all overflow-hidden rounded-lg ${
                        isCentered ? "border-accent" : ""
                      }`}
                    >
                      <div className="p-0 relative">
                        <div className="relative overflow-hidden aspect-[3/4]">
                          <img
                            src={founder.image}
                            alt={founder.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                          />

                          {/* Overlay - Always visible on center card, hover for others */}
                          <div
                            className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-all duration-300 flex flex-col justify-end p-6 ${
                              isCentered
                                ? "opacity-100"
                                : "opacity-0 hover:opacity-100"
                            }`}
                          >
                            {/* Role Badge */}
                            <div
                              className="mb-3 transform transition-all duration-300"
                              style={{
                                transform: isCentered
                                  ? "translateY(0)"
                                  : "translateY(1rem)",
                                opacity: isCentered ? 1 : 0,
                              }}
                            >
                              <span className="inline-block px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-accent text-xs font-medium">
                                {founder.description}
                              </span>
                            </div>

                            {/* Name */}
                            <h3
                              className="text-white font-bold text-xl md:text-2xl mb-2 transform transition-all duration-300 delay-75"
                              style={{
                                transform: isCentered
                                  ? "translateY(0)"
                                  : "translateY(1rem)",
                                opacity: isCentered ? 1 : 0,
                              }}
                            >
                              {founder.title}
                            </h3>

                            {/* Bio */}
                            <p
                              className="text-white/90 text-xs leading-relaxed transform transition-all duration-300 delay-100"
                              style={{
                                transform: isCentered
                                  ? "translateY(0)"
                                  : "translateY(1rem)",
                                opacity: isCentered ? 1 : 0,
                              }}
                            >
                              {founder.bio}
                            </p>

                            {/* Decorative Line */}
                            <div
                              className="mt-3 h-1 bg-gradient-to-r from-accent to-transparent rounded-full transition-all duration-500 delay-150"
                              style={{
                                width: isCentered ? "4rem" : "0",
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent/20 border border-accent/30 backdrop-blur-sm flex items-center justify-center hover:bg-accent/30 transition-all z-20"
            aria-label="Previous"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6 text-accent"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent/20 border border-accent/30 backdrop-blur-sm flex items-center justify-center hover:bg-accent/30 transition-all z-20"
            aria-label="Next"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6 text-accent"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center gap-2 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCenterIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === centerIndex
                    ? "w-8 bg-accent"
                    : "w-2 bg-border hover:bg-accent/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

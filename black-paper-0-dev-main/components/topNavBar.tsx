// components/TopPromoBar.tsx
"use client";
import { useState, useEffect } from "react";

import Link from "next/link";
import { BadgeCheck, Tag, ShieldCheck, UserRound } from "lucide-react";

const promos = [
  {
    label: "Free Lifetime Consultancy",
    // href: "/why-us#lifetime-consultancy",
    Icon: BadgeCheck,
  },
  { label: "Lowest Price Guarantee",
    //  href: "/why-us#lowest-price", 
     Icon: Tag },
  {
    label: "No Hidden Costs",
    // href: "/why-us#transparent-pricing",
    Icon: ShieldCheck,
  },
  {
    label: "Dedicated Manager",
    // href: "/why-us#dedicated-manager",
    Icon: UserRound,
  },
];

export default function TopNavBar() {
  const [isHidden, setIsHidden] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 100) {
      // 100px scroll threshold
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50
      bg-gradient-to-r from-accent via-primary to-accent
      backdrop-blur-sm shadow-lg shadow-accent/30
      transition-all duration-300 ease-in-out
      ${isHidden ? "transform -translate-y-full" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <div
          className="
          h-14 flex items-center gap-6
          overflow-x-auto whitespace-nowrap
          text-base md:text-lg font-bold text-white
        "
        >
          {promos.map(({ label, Icon }, i) => (
            <div key={label} className="flex items-center">
              <div
                // href={href}
                className="group inline-flex items-center gap-3 hover:text-yellow-200 transition-colors"
              >
                <span className="inline-flex items-center justify-center rounded-full ring-1 ring-white/20 bg-white/10 p-1.5">
                  <Icon className="w-5 h-5 md:w-6 md:h-6" />
                </span>
                <span className="underline-hover">{label}</span>
              </div>

              {/* separator (hide after last) */}
              {i < promos.length - 1 && (
                <span className="mx-6 h-5 w-px bg-white/20 hidden md:inline-block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

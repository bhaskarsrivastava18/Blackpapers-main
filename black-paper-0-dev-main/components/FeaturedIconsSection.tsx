"use client";
import Image from "next/image";
import internetIcon from "@/components/ui/icons/internet.png";
import padlockIcon from "@/components/ui/icons/padlock.png";
import pencilIcon from "@/components/ui/icons/pencil.png";
import placeholderIcon from "@/components/ui/icons/placeholder (1).png";

export default function FeaturedIconsSection() {
  return (
    <section>
      {/* Featured heading */}
      <div className="mt-10 flex justify-center">
        <div className="inline-block bg-gradient-to-r from-accent to-secondary text-white px-6 py-2 rounded-xl text-2xl font-bold shadow-md">
          Featured
        </div>
      </div>

      {/* Icons row */}
      <div className="mt-6 flex justify-center flex-wrap gap-4 sm:gap-6">
        <div className="bg-white/10 border border-white/20 rounded-2xl p-3 sm:p-4 inline-flex items-center justify-center min-w-[80px] sm:min-w-[96px]">
          <Image src={internetIcon} alt="Internet" width={48} height={48} className="drop-shadow-lg" />
        </div>
        <div className="bg-white/10 border border-white/20 rounded-2xl p-3 sm:p-4 inline-flex items-center justify-center min-w-[80px] sm:min-w-[96px]">
          <Image src={padlockIcon} alt="Padlock" width={48} height={48} className="drop-shadow-lg" />
        </div>
        <div className="bg-white/10 border border-white/20 rounded-2xl p-3 sm:p-4 inline-flex items-center justify-center min-w-[80px] sm:min-w-[96px]">
          <Image src={pencilIcon} alt="Pencil" width={48} height={48} className="drop-shadow-lg" />
        </div>
        <div className="bg-white/10 border border-white/20 rounded-2xl p-3 sm:p-4 inline-flex items-center justify-center min-w-[80px] sm:min-w-[96px]">
          <Image src={placeholderIcon} alt="Placeholder" width={48} height={48} className="drop-shadow-lg" />
        </div>
      </div>
    </section>
  );
}

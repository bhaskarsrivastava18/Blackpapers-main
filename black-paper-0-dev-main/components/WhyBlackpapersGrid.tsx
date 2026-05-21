"use client";

const featureData = [
  "Consulted 10K+ Clients",
  "PAN India Service",
  "Disputes Escalation Systems",
  "Transparent Pricing",
  "Community Support",
  "Time Deliveribility",
  "Lowest Price Guarantee",
  "Served 500+ Clients",
  "Confidential",
  "In-house Professionals",
  "Google Reviews",
  "1 Lakh Monthly Reach",
  "Complete Online Support",
  "24*7 Online Guidance"
];

export default function WhyBlackpapersGrid() {
  return (
    <section className="mt-12">
      <h2 className="text-center text-4xl font-bold text-foreground">
        Why <span className="text-accent">BlackPapers</span>?
      </h2>

      <div className="mt-6 flex justify-center">
        <div className="bg-gradient-to-br from-purple-50/80 to-purple-100/60 border border-purple-200/50 rounded-lg px-8 py-6 max-w-5xl w-full">
          <div className="grid gap-2 sm:gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {featureData.map((feature, index) => (
              <button
                key={index}
                className="bg-white border-2 border-purple-800 rounded-lg px-3 py-2 text-center text-sm font-medium text-purple-800 hover:bg-purple-50 hover:border-purple-900 hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                {feature}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

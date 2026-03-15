"use client";

// Products section with sidebar filters and dynamic card grid

import CardsGrid from "@/app/_components/cards/CardsGrid";

// Category filter options
const CATEGORIES = [
  "Birthday Special Decors",
  "Candlelight Dinners",
  "Birthday Cakes",
  "Birthday Surprises",
  "Couple Activities",
  "Birthday Special Decors",
  "Candlelight Dinners",
  "Birthday Cakes",
  "Birthday Surprises",
  "Couple Activities",
  "Birthday Special Decors",
  "Candlelight Dinners",
  "Birthday Cakes",
  "Birthday Surprises",
];

// Main products component
export default function ProductsSection() {
  return (
    <section className="pt-[70px] pb-12">
      <div className="mx-auto max-w-[1432px] px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Sidebar - Category filters (desktop only) */}
          <aside className="hidden lg:flex flex-col gap-4 w-64 shrink-0">
            {CATEGORIES.map((category, index) => (
              <CategoryButton
                key={index}
                label={category}
                isActive={category === "Birthday Surprises"}
              />
            ))}
            <MoreButton />
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1">
            {/* Header with sort dropdown */}
            <div className="flex justify-between pb-[24px]">
              <h4 className="text-[#1E1E1E] text-lg font-bold">
                Top professionals for Birthday Decorations
              </h4>
              <div className="flex items-center gap-2 border-[#DE3163] border rounded-[7px] px-3 py-1 cursor-pointer">
                <span className="text-[#DE3163] text-sm">Sort</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M5 8L10 13L15 8"
                    stroke="#DE3163"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            {/* Dynamic cards grid from API */}
            <CardsGrid />
          </div>
        </div>
      </div>
    </section>
  );
}

// Category filter button
function CategoryButton({
  label,
  isActive,
}: {
  label: string;
  isActive?: boolean;
}) {
  return (
    <button
      className={`rounded-lg border px-5 py-2 text-left text-base transition-colors ${isActive ? "border-[#8E44AD] bg-[#8E44AD] text-white" : "border-[#8E44AD] text-[#8E44AD] "}`}
    >
      {label}
    </button>
  );
}

// More categories button
function MoreButton() {
  return (
    <button className="rounded-lg border border-[#8E44AD] bg-[#8E44AD]/40 px-5 py-2 text-left text-base text-[#8E44AD] transition-colors hover:bg-[#8E44AD]/60">
      More +
    </button>
  );
}

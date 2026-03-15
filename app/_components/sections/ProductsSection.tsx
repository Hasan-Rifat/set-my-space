"use client";

// Products section with sidebar filters and product grid

import Image from "next/image";
import Link from "next/link";

// Product images
import image1 from "@/public/home/birthday-cards/1.svg";
import image2 from "@/public/home/birthday-cards/2.svg";
import image3 from "@/public/home/birthday-cards/3.svg";
import image4 from "@/public/home/birthday-cards/4.svg";
import image5 from "@/public/home/birthday-cards/5.svg";
import image6 from "@/public/home/birthday-cards/6.svg";
import avatar from "@/public/home/birthday-cards/person.svg";
import star from "@/public/home/birthday-cards/star.svg";
import distance from "@/public/home/birthday-cards/distance.svg";
import arrow from "@/public/home/birthday-cards/arrow.svg";
import favorite from "@/public/home/birthday-cards/favorite.svg";

// Product type with optional fields
interface Product {
  id: number;
  title: string;
  image: string;
  vendor: { name: string; avatar: string };
  rating: number;
  reviews: number;
  location: string;
  price: number;
  badges: string[];
  description?: string;
  variant?: "pink";
  hasFullImage?: boolean;
}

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

// Product data
const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Pastel and Gold Birthday Decor",
    image: image1,
    vendor: { name: "Suresh Sitharaman", avatar },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, BL",
    price: 1900,
    badges: ["Premium", "New Arrival"],
    hasFullImage: true,
  },
  {
    id: 2,
    title: "Minion Themed Birthday Decor",
    image: image2,
    vendor: { name: "Suresh Sitharaman", avatar },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, BL",
    price: 1900,
    badges: ["New Arrival"],
    variant: "pink",
  },
  {
    id: 3,
    title: "Black and Gold Birthday Decor",
    image: image3,
    vendor: { name: "Suresh Sitharaman", avatar },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, BL",
    price: 1900,
    badges: [],
  },
  {
    id: 4,
    title: "Flamingo Themed Birthday Decor",
    image: image4,
    vendor: { name: "Suresh Sitharaman", avatar },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, BL",
    price: 1900,
    badges: [],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...",
  },
  {
    id: 5,
    title: "Beer and Whiskey Themed Birthday Decor",
    image: image5,
    vendor: { name: "Suresh Sitharaman", avatar },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, BL",
    price: 1900,
    badges: [],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...",
  },
  {
    id: 6,
    title: "Moustache Themed Birthday Decor",
    image: image6,
    vendor: { name: "Suresh Sitharaman", avatar },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, BL",
    price: 1900,
    badges: ["Premium"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...",
  },
] as const;

// Icons registry
const ICONS = { star, distance, arrow, favorite } as const;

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
            {/* Responsive product grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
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

// Individual product card
function ProductCard({ product }: { product: (typeof PRODUCTS)[number] }) {
  const isCompact = !product.description;
  const imageHeight = isCompact ? "h-[340px]" : "h-[280px]";

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${product.variant === "pink" ? "bg-pink-100" : ""}`}
    >
      {/* Badges */}
      <div className="absolute left-4 top-4 z-10 flex gap-2">
        {product.badges.map((badge) => (
          <span
            key={badge}
            className="rounded-md bg-[#DE3163] px-4 py-2 text-xs font-bold uppercase text-white"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Favorite button */}
      <button className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF2F5]">
        <Image src={ICONS.favorite} alt="Favorite" width={40} height={40} />
      </button>

      {/* Product image */}
      <div className={`relative ${imageHeight} overflow-hidden`}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Price tag */}
      <div
        className={`absolute right-0 rounded-bl-lg bg-[#8E44AD] px-4 py-3 ${product.description ? "top-[47.9%]" : "top-[67%]"}`}
      >
        <span className="text-base font-semibold text-white">
          Rs. {product.price}
        </span>
      </div>

      {/* Card content */}
      <div className="p-5">
        <h3 className="mb-3 text-lg font-semibold text-gray-900 line-clamp-2 max-w-[230px]">
          {product.title}
        </h3>

        {/* Vendor */}
        <div className="mb-3 flex items-center gap-2">
          <Image
            src={product.vendor.avatar}
            alt={product.vendor.name}
            width={32}
            height={32}
            className="rounded-full border-2 border-gray-300"
          />
          <span className="text-sm text-gray-500">{product.vendor.name}</span>
        </div>

        {/* Rating + Location */}
        <div className="mb-4 flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Image src={ICONS.star} alt="Rating" width={16} height={16} />
            <span>{product.rating}</span>
            <span className="text-gray-400">({product.reviews})</span>
          </div>
          <div className="flex items-center gap-1">
            <Image src={ICONS.distance} alt="Location" width={16} height={16} />
            <span>{product.location}</span>
          </div>
        </div>
        <div className="mb-4 border-t border-gray-200" />

        {/* Description (if exists) */}
        {product.description && (
          <>
            <p className="mb-4 text-sm font-light text-gray-500 line-clamp-2">
              {product.description}
            </p>
          </>
        )}

        {/* Contact button */}
        <Link
          href="#"
          className={`block rounded-lg border-2 py-3 text-center text-sm  transition-colors ${product.id !== 1 ? "font-medium border-[#DE3163] text-[#DE3163] hover:bg-[#FFF2F5]" : "border-[#DE3163] bg-[#DE3163] text-white hover:bg-[#C1275A] font-bold"}`}
        >
          CONTACT NOW
        </Link>
      </div>
    </div>
  );
}

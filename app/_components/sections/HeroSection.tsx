"use client";

// Hero section with background, search bar, and category cards

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import LocationDropdowns from "../location/LocationDropdowns";

// Hero images
import bg from "@/public/home/hero/bg.svg";
import browseGallery from "@/public/home/hero/Browse-gallery.svg";
import findInspiration from "@/public/home/hero/Find-Inspiration.svg";
import hireProfessionals from "@/public/home/hero/Hire-Professionals.svg";
import search from "@/public/home/hero/search.svg";
import location from "@/public/home/hero/location.svg";
import arrow from "@/public/home/hero/arrow.svg";
import husbandParty from "@/public/home/hero/cards/1.svg";
import wifeParty from "@/public/home/hero/cards/2.svg";
import kidsParty from "@/public/home/hero/cards/3.svg";

// Image registry
const HERO_IMAGES = {
  background: bg,
  browseGallery,
  findInspiration,
  hireProfessionals,
  search,
  location,
  arrow,
  husbandParty,
  wifeParty,
  kidsParty,
} as const;

// Category cards with colored overlays
const CATEGORY_CARDS = [
  {
    title: "Husband's Birthday Party",
    image: HERO_IMAGES.husbandParty,
    gradient:
      "linear-gradient(0deg, rgba(52, 152, 219, 0.60) 0%, rgba(52, 152, 219, 0.60) 100%)",
  },
  {
    title: "Wife's Birthday Party",
    image: HERO_IMAGES.wifeParty,
    gradient:
      "linear-gradient(0deg, rgba(155, 89, 182, 0.50) 0%, rgba(155, 89, 182, 0.50) 100%)",
  },
  {
    title: "Kids's Birthday Party",
    image: HERO_IMAGES.kidsParty,
    gradient:
      "linear-gradient(0deg, rgba(22, 160, 133, 0.50) 0%, rgba(22, 160, 133, 0.50) 100%)",
  },
] as const;

// Main hero component
export default function HeroSection() {
  return (
    <div className="relative">
      <section className="relative min-h-[551px] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGES.background}
            alt="Birthday celebration"
            fill
            className="object-cover opacity-75"
            priority
          />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 pt-16 pb-52 lg:pt-24">
            {/* Headline */}
            <div className="max-w-2xl">
              <h1 className="text-4xl font-normal leading-tight text-neutral-900 lg:text-5xl mb-4">
                We set up your space to celebrate your
                <span className="font-semibold"> Birthday Party</span>
              </h1>
            </div>

            {/* Features & Search */}
            <div className="flex flex-col gap-5 max-w-xl">
              <div className="flex flex-wrap gap-4 sm:gap-6">
                <FeatureItem
                  icon={HERO_IMAGES.browseGallery}
                  label="Browse gallery"
                />
                <FeatureItem
                  icon={HERO_IMAGES.findInspiration}
                  label="Find Inspiration"
                />
                <FeatureItem
                  icon={HERO_IMAGES.hireProfessionals}
                  label="Hire Professionals"
                />
              </div>
              <SearchBar />
            </div>
          </div>
        </div>
      </section>
      <CategoryCards />
    </div>
  );
}

// 3 category cards that overlap the hero
function CategoryCards() {
  return (
    <div className="relative -mt-28 z-50 mx-auto max-w-[1432px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-8">
        {CATEGORY_CARDS.map((card) => (
          <CategoryCard
            key={card.title}
            title={card.title}
            image={card.image.src}
            gradient={card.gradient}
          />
        ))}
      </div>
    </div>
  );
}

// Icon + text for features
function FeatureItem({
  icon,
  label,
}: {
  icon: string | StaticImageData;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Image src={icon} alt="" width={20} height={20} aria-hidden="true" />
      <span className="text-base font-normal text-black">{label}</span>
    </div>
  );
}

// Search inputs + location dropdowns + button
function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<{
    country: { name: string } | null;
    state: { name: string } | null;
    city: { name: string } | null;
  } | null>(null);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (searchQuery) params.set("q", searchQuery);
    if (locationQuery) params.set("location", locationQuery);
    if (selectedLocation?.country)
      params.set("country", selectedLocation.country.name);
    if (selectedLocation?.state)
      params.set("state", selectedLocation.state.name);
    if (selectedLocation?.city) params.set("city", selectedLocation.city.name);

    const queryString = params.toString();
    window.location.href = `/search${queryString ? `?${queryString}` : ""}`;
  };

  return (
    <div>
      {/* Location Dropdowns - Country, State, City */}
      <div className="mb-3">
        <LocationDropdowns onLocationChange={setSelectedLocation} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row mb-5">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search Service, Professional etc."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-5 pr-12 text-sm text-gray-500 shadow-sm outline-none placeholder:text-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-400"
          />
          <Image
            src={HERO_IMAGES.search}
            alt=""
            width={19}
            height={19}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          />
        </div>
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Enter Location"
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-5 pr-12 text-sm text-gray-500 shadow-sm outline-none placeholder:text-gray-400 focus:border-rose-400 focus:ring-1 focus:ring-rose-400"
          />
          <Image
            src={HERO_IMAGES.location}
            alt=""
            width={19}
            height={19}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          />
        </div>
      </div>
      <button
        onClick={handleSearch}
        className="rounded-lg bg-rose-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-600 sm:whitespace-nowrap"
      >
        Search Professionals
      </button>
    </div>
  );
}

// Individual category card with gradient overlay
function CategoryCard({
  title,
  image,
  gradient,
}: {
  title: string;
  image: string;
  gradient: string;
}) {
  return (
    <Link
      href="#"
      className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-xl bg-cover bg-center px-8 py-12 transition-transform hover:scale-105 sm:px-10 sm:py-14"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div
        className="absolute inset-0 transition-opacity group-hover:opacity-90"
        style={{ background: gradient }}
      />
      <span className="relative z-10 text-xl font-bold text-white">
        {title}
      </span>
      <Image
        src={HERO_IMAGES.arrow}
        alt=""
        width={24}
        height={24}
        className="relative z-10 shrink-0"
      />
    </Link>
  );
}

"use client";

// Reusable card component with dynamic data

import Image from "next/image";
import Link from "next/link";
import { Card } from "../cards/types";

interface CardItemProps {
  card: Card;
}

// Individual card component
export default function CardItem({ card }: CardItemProps) {
  const isCompact = !card.description || card.description.length < 50;
  const imageHeight = isCompact ? "h-[340px]" : "h-[280px]";
  const isPink = card.variant === "pink";

  return (
    <div className={`relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${isPink ? "bg-pink-100" : ""}`}>
      {/* Badges */}
      {card.badges.length > 0 && (
        <div className="absolute left-4 top-4 z-10 flex gap-2">
          {card.badges.map((badge) => (
            <span key={badge} className="rounded-md bg-[#DE3163] px-4 py-2 text-xs font-bold uppercase text-white">
              {badge}
            </span>
          ))}
        </div>
      )}

      {/* Favorite button */}
      <button className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF2F5]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DE3163" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {/* Product image */}
      <div className={`relative ${imageHeight} overflow-hidden`}>
        <Image src={card.image} alt={card.title} fill className="object-cover" />
      </div>

      {/* Price tag */}
      <div className={`absolute right-0 rounded-bl-lg bg-[#8E44AD] px-4 py-3 ${card.description && card.description.length > 50 ? "top-[47.9%]" : "top-[67%]"}`}>
        <span className="text-base font-semibold text-white">Rs. {card.price}</span>
      </div>

      {/* Card content */}
      <div className="p-5">
        <h3 className="mb-3 text-lg font-semibold text-gray-900 line-clamp-2 max-w-[230px]">{card.title}</h3>

        {/* Vendor */}
        <div className="mb-3 flex items-center gap-2">
          <Image src={card.vendor.avatar} alt={card.vendor.name} width={32} height={32} className="rounded-full border-2 border-gray-300" />
          <span className="text-sm text-gray-500">{card.vendor.name}</span>
        </div>

        {/* Rating + Location */}
        <div className="mb-4 flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#DE3163">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>{card.rating}</span>
            <span className="text-gray-400">({card.reviews})</span>
          </div>
          <div className="flex items-center gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{card.location}</span>
          </div>
        </div>

        <div className="mb-4 border-t border-gray-200" />

        {/* Description (if exists) */}
        {card.description && card.description.length > 50 && (
          <p className="mb-4 text-sm font-light text-gray-500 line-clamp-2">{card.description}</p>
        )}

        {/* Contact button */}
        <Link
          href={`/card/${card.id}`}
          className={`block rounded-lg border-2 py-3 text-center text-sm font-medium transition-colors ${isPink ? "border-[#DE3163] text-[#DE3163] hover:bg-[#FFF2F5]" : "border-[#DE3163] bg-[#DE3163] text-white hover:bg-[#C1275A]"}`}
        >
          CONTACT NOW
        </Link>
      </div>
    </div>
  );
}

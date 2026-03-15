"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCards } from "../_components/cards/api";
import { Card } from "../_components/cards/types";
import Footer from "../_components/sections/Footer";

// Search params wrapper component
function SearchResults() {
  const searchParams = useSearchParams();
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);

  const query = searchParams.get("q") || "";
  const location = searchParams.get("location") || "";
  const country = searchParams.get("country") || "";
  const state = searchParams.get("state") || "";
  const city = searchParams.get("city") || "";

  useEffect(() => {
    async function fetchCards() {
      const allCards = await getCards();

      const filteredCards = allCards.filter((card: Card) => {
        const matchesQuery =
          !query ||
          card.title.toLowerCase().includes(query.toLowerCase()) ||
          card.vendor.name.toLowerCase().includes(query.toLowerCase()) ||
          card.location.toLowerCase().includes(query.toLowerCase());

        const matchesLocation =
          !location ||
          card.location.toLowerCase().includes(location.toLowerCase());

        const matchesCountry =
          !country ||
          card.location.toLowerCase().includes(country.toLowerCase());

        const matchesState =
          !state || card.location.toLowerCase().includes(state.toLowerCase());

        const matchesCity =
          !city || card.location.toLowerCase().includes(city.toLowerCase());

        return (
          matchesQuery &&
          matchesLocation &&
          matchesCountry &&
          matchesState &&
          matchesCity
        );
      });

      setCards(filteredCards);
      setLoading(false);
    }

    fetchCards();
  }, [query, location, country, state, city]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 h-24 animate-pulse rounded-lg bg-gray-200" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-xl bg-gray-200"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-rose-500">
              BirthdayApp
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {cards.length} results found
              </span>
              <Link
                href="/"
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Search Summary */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
          <div className="mt-2 flex flex-wrap gap-2 text-sm text-gray-600">
            {query && (
              <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-700">
                Query: {query}
              </span>
            )}
            {location && (
              <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">
                Location: {location}
              </span>
            )}
            {country && (
              <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
                Country: {country}
              </span>
            )}
            {state && (
              <span className="rounded-full bg-purple-100 px-3 py-1 text-purple-700">
                State: {state}
              </span>
            )}
            {city && (
              <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                City: {city}
              </span>
            )}
            {!query && !location && !country && !state && !city && (
              <span className="text-gray-500">Showing all professionals</span>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {cards.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <Link
                key={card.id}
                href={`/card/${card.id}`}
                className="group rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative mb-4 h-48 overflow-hidden rounded-lg">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  {card.badges?.map((badge) => (
                    <span
                      key={badge}
                      className="absolute left-2 top-2 rounded bg-rose-500 px-2 py-1 text-xs font-medium text-white"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {card.title}
                </h3>
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-8 w-8 overflow-hidden rounded-full bg-gray-200">
                    <Image
                      src={card.vendor.avatar}
                      alt={card.vendor.name}
                      width={32}
                      height={32}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-sm text-gray-600">
                    {card.vendor.name}
                  </span>
                </div>
                <div className="mb-2 flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm font-medium text-gray-900">
                    {card.rating}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({card.reviews} reviews)
                  </span>
                </div>
                <p className="mb-3 text-sm text-gray-500">{card.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-rose-500">
                    ${card.price}
                  </span>
                  <span className="text-sm text-rose-500 group-hover:underline">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-white p-8 text-center shadow-sm">
            <p className="mb-4 text-lg text-gray-600">
              No professionals found matching your search criteria.
            </p>
            <Link
              href="/"
              className="rounded-lg bg-rose-500 px-6 py-2 text-white hover:bg-rose-600"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

// Loading fallback
function SearchLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="h-24 animate-pulse rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}

// Main page component
export default function SearchPage() {
  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchResults />
    </Suspense>
  );
}

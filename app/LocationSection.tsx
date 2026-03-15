"use client";

// Client component wrapper for LocationDropdowns

import LocationDropdowns from "./_components/location/LocationDropdowns";

export default function LocationSection() {
  return (
    <section className="py-8 bg-white">
      <div className="mx-auto max-w-[1432px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-semibold mb-4">Select Location</h2>
        <div className="max-w-md">
          <LocationDropdowns onLocationChange={(loc) => console.log(loc)} />
        </div>
      </div>
    </section>
  );
}

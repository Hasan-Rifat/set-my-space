"use client";

// Single Country dropdown component

import { useState, useEffect } from "react";
import { Country } from "./types";
import { getCountries } from "./api";

interface CountryDropdownProps {
  onChange?: (country: Country | null) => void;
}

export default function CountryDropdown({ onChange }: CountryDropdownProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCountries() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCountries();
        setCountries(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        setLoading(false);
      }
    }
    loadCountries();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryUuid = e.target.value;
    const country = countries.find((c) => c.uuid === countryUuid) || null;
    setSelectedCountry(country);
    onChange?.(country);
  };

  return (
    <div className="relative">
      <select
        value={selectedCountry?.uuid || ""}
        onChange={handleChange}
        disabled={loading}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pr-10 text-sm text-gray-500 focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400 disabled:bg-gray-100"
      >
        <option value="">{loading ? "Loading..." : "Select Country"}</option>
        {countries &&
          countries.map((country) => (
            <option key={country.uuid} value={country.uuid}>
              {country.name}
            </option>
          ))}
      </select>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

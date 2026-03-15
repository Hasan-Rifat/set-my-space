"use client";

import { useState, useEffect } from "react";
import { Country, State, City } from "./types";
import { getCountries, getStatesByCountry, getCitiesByState } from "./api";

interface LocationDropdownsProps {
  onLocationChange?: (location: {
    country: Country | null;
    state: State | null;
    city: City | null;
  }) => void;
}

export default function LocationDropdowns({
  onLocationChange,
}: LocationDropdownsProps) {
  // Data states
  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);

  // Selected values
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  // Loading states
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  // Error states
  const [error, setError] = useState<string | null>(null);

  // Fetch countries on mount
  useEffect(() => {
    async function loadCountries() {
      console.log("Loading countries...");
      setLoadingCountries(true);
      setError(null);
      try {
        const data = await getCountries();
        console.log("Countries loaded:", data.length);
        setCountries(data);
      } catch (err) {
        console.error("Failed to load countries:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load countries",
        );
      } finally {
        setLoadingCountries(false);
      }
    }
    loadCountries();
  }, []);

  // Fetch states when country changes
  useEffect(() => {
    async function loadStates() {
      if (!selectedCountry) {
        setStates([]);
        return;
      }
      setLoadingStates(true);
      setError(null);
      try {
        const data = await getStatesByCountry(selectedCountry.name);
        setStates(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load states");
      } finally {
        setLoadingStates(false);
      }
    }
    loadStates();
  }, [selectedCountry]);

  // Fetch cities when state changes
  useEffect(() => {
    async function loadCities() {
      if (!selectedState) {
        setCities([]);
        return;
      }
      setLoadingCities(true);
      setError(null);
      try {
        console.log("Fetching cities for state:", selectedState.name);
        const data = await getCitiesByState(selectedState.name);
        console.log("Cities loaded:", data.length);
        setCities(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load cities");
      } finally {
        setLoadingCities(false);
      }
    }
    loadCities();
  }, [selectedState]);

  // Notify parent of changes
  useEffect(() => {
    onLocationChange?.({
      country: selectedCountry,
      state: selectedState,
      city: selectedCity,
    });
  }, [selectedCountry, selectedState, selectedCity, onLocationChange]);

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryUuid = e.target.value;
    const country = countries.find((c) => c.uuid === countryUuid) || null;
    setSelectedCountry(country);
    setSelectedState(null);
    setSelectedCity(null);
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stateUuid = e.target.value;
    const state = states.find((s) => s.uuid === stateUuid) || null;
    setSelectedState(state);
    setSelectedCity(null);
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cityUuid = e.target.value;
    const city = cities.find((c) => c.uuid === cityUuid) || null;
    setSelectedCity(city);
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Country Dropdown */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Country
        </label>
        <select
          value={selectedCountry?.uuid || ""}
          onChange={handleCountryChange}
          disabled={loadingCountries}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-[#DE3163] focus:outline-none focus:ring-1 focus:ring-[#DE3163] disabled:bg-gray-100"
        >
          <option value="">
            {loadingCountries ? "Loading..." : "Select Country"}
          </option>
          {countries?.map((country) => (
            <option key={country.uuid} value={country.uuid}>
              {country.emoji} {country.name}
            </option>
          ))}
        </select>
      </div>

      {/* State Dropdown */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          State
        </label>
        <select
          value={selectedState?.uuid || ""}
          onChange={handleStateChange}
          disabled={!selectedCountry || loadingStates}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-[#DE3163] focus:outline-none focus:ring-1 focus:ring-[#DE3163] disabled:bg-gray-100"
        >
          <option value="">
            {!selectedCountry
              ? "Select Country first"
              : loadingStates
                ? "Loading..."
                : "Select State"}
          </option>
          {states?.map((state) => (
            <option key={state.uuid} value={state.uuid}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      {/* City Dropdown */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          City
        </label>
        <select
          value={selectedCity?.uuid || ""}
          onChange={handleCityChange}
          disabled={!selectedState || loadingCities}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-[#DE3163] focus:outline-none focus:ring-1 focus:ring-[#DE3163] disabled:bg-gray-100"
        >
          <option value="">
            {!selectedState
              ? "Select State first"
              : loadingCities
                ? "Loading..."
                : "Select City"}
          </option>
          {cities?.map((city) => (
            <option key={city.uuid} value={city.uuid}>
              {city.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

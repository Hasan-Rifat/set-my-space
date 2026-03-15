import { Country, State, City, ApiResponse } from "./types";

// Use local API routes to bypass CORS
const LOCAL_API = "";

// Generic fetch wrapper with error handling
async function fetchApi<T>(endpoint: string): Promise<T> {
  const url = `${LOCAL_API}${endpoint}`;
  console.log("API Call:", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  console.log("API Response Status:", response.status);

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const result: ApiResponse<T> = await response.json();
  console.log("API Result:", result);

  if (!result.success) {
    throw new Error(result.message || "API request failed");
  }

  return result.results;
}

// Fetch all countries
export async function getCountries(): Promise<Country[]> {
  return fetchApi<Country[]>("/api/countries");
}

// Fetch states by country UUID
export async function getStatesByCountry(
  countryUuid: string,
): Promise<State[]> {
  return fetchApi<State[]>(`/api/states?country=${countryUuid}`);
}

// Fetch cities by state UUID
export async function getCitiesByState(stateUuid: string): Promise<City[]> {
  return fetchApi<City[]>(`/api/cities?state=${stateUuid}`);
}

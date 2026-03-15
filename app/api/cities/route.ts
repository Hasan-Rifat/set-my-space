import { NextResponse } from "next/server";

const BASE_URL = "https://api-dev.autoby24.ch/api/core";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state");

    console.log("Cities API called with state:", state);

    if (!state) {
      return NextResponse.json(
        { error: "State parameter required" },
        { status: 400 },
      );
    }

    const apiUrl = `${BASE_URL}/city?state=${encodeURIComponent(state)}&limit=all`;
    console.log("Fetching from external API:", apiUrl);

    const response = await fetch(apiUrl, {
      headers: {
        Accept: "application/json",
      },
    });

    console.log("External API response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("External API error:", errorText);
      return NextResponse.json(
        { error: `API error: ${response.status}`, details: errorText },
        { status: response.status },
      );
    }

    const data = await response.json();
    console.log("External API data:", data);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch cities:", error);
    return NextResponse.json(
      { error: "Failed to fetch cities", details: String(error) },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";

const BASE_URL = "https://api-dev.autoby24.ch/api/core";

export async function GET() {
  try {
    console.log("Fetching countries from:", `${BASE_URL}/country?limit=all`);

    const response = await fetch(`${BASE_URL}/country?limit=all`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    console.log("External API status:", response.status);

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

    // Return the full response with results
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch countries:", error);
    return NextResponse.json(
      { error: "Failed to fetch countries", details: String(error) },
      { status: 500 },
    );
  }
}

// Types for location APIs - matching actual API response structure

export interface Country {
  uuid: string;
  name: string;
  phone_code: string;
  currency: string;
  currency_symbol: string;
  emoji: string;
}

export interface State {
  uuid: string;
  name: string;
  country: string; // country UUID
}

export interface City {
  uuid: string;
  name: string;
  state_uuid: string;
}

// API response wrapper - matches actual API
export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  status: number;
  count: number;
  next: string | null;
  previous: string | null;
  results: T;
}

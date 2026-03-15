// Types for birthday decor cards
export interface Card {
  id: number;
  title: string;
  description: string;
  image: string;
  vendor: {
    name: string;
    avatar: string;
  };
  rating: number;
  reviews: number;
  location: string;
  price: number;
  badges: string[];
  variant?: "pink" | "default";
}

// Extended card details for dynamic page
export interface CardDetails extends Card {
  address: string;
  email: string;
  phone: string;
  fullDescription: string;
  services: string[];
  gallery: string[];
}

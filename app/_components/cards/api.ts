import { Card, CardDetails } from "./types";

// Mock data for birthday decor cards
const mockCards: CardDetails[] = [
  {
    id: 1,
    title: "Pastel and Gold Birthday Decor",
    description: "Elegant pastel-themed decoration with gold accents for a sophisticated birthday celebration.",
    image: "/home/birthday-cards/1.svg",
    vendor: {
      name: "Suresh Sitharaman",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.9,
    reviews: 256,
    location: "Indiranagar, Bangalore",
    price: 1900,
    badges: ["Premium", "New Arrival"],
    variant: "default",
    address: "123 Main Street, Indiranagar, Bangalore 560038",
    email: "suresh.decor@example.com",
    phone: "+91 98765 43210",
    fullDescription: "Transform your space with our exquisite Pastel and Gold Birthday Decor package. This elegant setup includes premium balloon arrangements, golden streamers, floral centerpieces, and ambient lighting. Perfect for milestone birthdays and special celebrations. Our professional team handles complete setup and teardown.",
    services: [
      "Balloon Decoration",
      "Floral Arrangements",
      "Table Setup",
      "Lighting Design",
      "Photo Booth Setup",
    ],
    gallery: [
      "/home/birthday-cards/1.svg",
      "/home/birthday-cards/2.svg",
      "/home/birthday-cards/3.svg",
    ],
  },
  {
    id: 2,
    title: "Minion Themed Birthday Decor",
    description: "Fun and colorful Minion-themed decoration perfect for kids' birthday parties.",
    image: "/home/birthday-cards/2.svg",
    vendor: {
      name: "Priya Decorators",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.8,
    reviews: 189,
    location: "Koramangala, Bangalore",
    price: 2500,
    badges: ["New Arrival"],
    variant: "pink",
    address: "456 Park Avenue, Koramangala, Bangalore 560034",
    email: "priya.minions@example.com",
    phone: "+91 98765 12345",
    fullDescription: "Make your little one's day special with our Minion-themed birthday decor! Features life-size Minion cutouts, yellow and blue balloon arrangements, themed tableware, and a special birthday banner. Includes Minion-themed party favors for up to 20 guests.",
    services: [
      "Themed Balloon Decoration",
      "Character Cutouts",
      "Party Favors",
      "Cake Table Setup",
      "Games Coordination",
    ],
    gallery: [
      "/home/birthday-cards/2.svg",
      "/home/birthday-cards/4.svg",
    ],
  },
  {
    id: 3,
    title: "Black and Gold Birthday Decor",
    description: "Sophisticated black and gold theme for elegant adult birthday celebrations.",
    image: "/home/birthday-cards/3.svg",
    vendor: {
      name: "Elegant Events",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.7,
    reviews: 312,
    location: "Whitefield, Bangalore",
    price: 3500,
    badges: [],
    variant: "default",
    address: "789 Tech Park, Whitefield, Bangalore 560066",
    email: "elegant.events@example.com",
    phone: "+91 98765 67890",
    fullDescription: "Elevate your birthday celebration with our premium Black and Gold decor theme. Perfect for milestone birthdays, this sophisticated setup includes premium black and gold balloon arrangements, elegant table centerpieces, LED lighting, and a stunning photo backdrop. Customizable for any venue size.",
    services: [
      "Premium Balloon Arrangement",
      "LED Lighting Setup",
      "Photo Backdrop",
      "Table Centerpieces",
      "Red Carpet Entry",
    ],
    gallery: [
      "/home/birthday-cards/3.svg",
      "/home/birthday-cards/5.svg",
    ],
  },
  {
    id: 4,
    title: "Flamingo Themed Birthday Decor",
    description: "Tropical flamingo theme with pink accents for a fun summer birthday party.",
    image: "/home/birthday-cards/4.svg",
    vendor: {
      name: "Tropical Vibes",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.9,
    reviews: 178,
    location: "HSR Layout, Bangalore",
    price: 2800,
    badges: [],
    variant: "pink",
    address: "321 Tropical Lane, HSR Layout, Bangalore 560102",
    email: "tropical.vibes@example.com",
    phone: "+91 98765 54321",
    fullDescription: "Bring the tropical paradise to your birthday party with our Flamingo-themed decor! Features pink flamingo balloons, tropical leaf arrangements, Hawaiian-style table settings, and a stunning tiki photo booth. Perfect for summer birthdays and poolside celebrations.",
    services: [
      "Flamingo Balloon Arrangement",
      "Tropical Leaf Decor",
      "Tiki Photo Booth",
      "Hawaiian Table Setup",
      "Poolside Lighting",
    ],
    gallery: [
      "/home/birthday-cards/4.svg",
      "/home/birthday-cards/6.svg",
    ],
  },
  {
    id: 5,
    title: "Beer and Whiskey Themed Birthday Decor",
    description: "Adult-themed decor perfect for milestone birthdays and men's celebrations.",
    image: "/home/birthday-cards/5.svg",
    vendor: {
      name: "Milestone Celebrations",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.6,
    reviews: 145,
    location: "Indiranagar, Bangalore",
    price: 3200,
    badges: [],
    variant: "pink",
    address: "555 Cheers Street, Indiranagar, Bangalore 560038",
    email: "milestone.celebrations@example.com",
    phone: "+91 98765 98765",
    fullDescription: "Celebrate in style with our Beer and Whiskey-themed birthday decor! Designed for adult celebrations, this package includes barrel-inspired centerpieces, vintage-style lighting, custom bottle labels, and a sophisticated lounge area setup. Perfect for 30th, 40th, and 50th birthday celebrations.",
    services: [
      "Barrel Centerpieces",
      "Vintage Lighting",
      "Custom Bottle Labels",
      "Lounge Area Setup",
      "Cigar Station Setup",
    ],
    gallery: [
      "/home/birthday-cards/5.svg",
      "/home/birthday-cards/1.svg",
    ],
  },
  {
    id: 6,
    title: "Moustache Themed Birthday Decor",
    description: "Gentleman-themed decor with moustache motifs for a sophisticated men's party.",
    image: "/home/birthday-cards/6.svg",
    vendor: {
      name: "Gentlemen's Choice",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.8,
    reviews: 203,
    location: "MG Road, Bangalore",
    price: 2600,
    badges: ["Premium"],
    variant: "pink",
    address: "999 Gentleman Row, MG Road, Bangalore 560001",
    email: "gentlemens.choice@example.com",
    phone: "+91 98765 11111",
    fullDescription: "Add a touch of class with our Moustache-themed birthday decor! Features elegant moustache motifs, bow tie accents, vintage photo props, and sophisticated black and white color scheme. Perfect for the modern gentleman celebrating his special day.",
    services: [
      "Moustache Photo Props",
      "Bow Tie Accents",
      "Vintage Photo Booth",
      "Gentleman's Cake Table",
      "Custom Party Favors",
    ],
    gallery: [
      "/home/birthday-cards/6.svg",
      "/home/birthday-cards/2.svg",
    ],
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Get all cards (for homepage)
export async function getCards(): Promise<Card[]> {
  await delay(500); // Simulate network delay
  return mockCards.map(({ address, email, phone, fullDescription, services, gallery, ...card }) => card);
}

// Get single card details (for dynamic page)
export async function getCardDetails(id: number): Promise<CardDetails | null> {
  await delay(300);
  const card = mockCards.find((c) => c.id === id);
  return card || null;
}

// Get related cards (for recommendations)
export async function getRelatedCards(currentId: number, limit: number = 3): Promise<Card[]> {
  await delay(300);
  const related = mockCards
    .filter((c) => c.id !== currentId)
    .slice(0, limit)
    .map(({ address, email, phone, fullDescription, services, gallery, ...card }) => card);
  return related;
}

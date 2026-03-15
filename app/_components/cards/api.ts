import { Card, CardDetails } from "./types";

// Mock data for birthday decor cards - UK Data
const mockCards: CardDetails[] = [
  {
    id: 1,
    title: "Pastel and Gold Birthday Decor",
    description:
      "Elegant pastel-themed decoration with gold accents for a sophisticated birthday celebration.",
    image: "/home/birthday-cards/1.svg",
    vendor: {
      name: "James Harrison",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.9,
    reviews: 256,
    location: "Chelsea, London",
    price: 190,
    badges: ["Premium", "New Arrival"],
    variant: "default",
    address: "12 King's Road, Chelsea, London SW3 4QP",
    email: "james.decor@example.com",
    phone: "+44 20 7123 4567",
    fullDescription:
      "Transform your space with our exquisite Pastel and Gold Birthday Decor package. This elegant setup includes premium balloon arrangements, golden streamers, floral centerpieces, and ambient lighting. Perfect for milestone birthdays and special celebrations. Our professional team handles complete setup and teardown.",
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
    description:
      "Fun and colorful Minion-themed decoration perfect for kids' birthday parties.",
    image: "/home/birthday-cards/2.svg",
    vendor: {
      name: "Emma Thompson",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.8,
    reviews: 189,
    location: "Kensington, London",
    price: 250,
    badges: ["New Arrival"],
    variant: "pink",
    address: "45 Kensington High Street, London W8 5SA",
    email: "emma.decor@example.com",
    phone: "+44 20 7225 6789",
    fullDescription:
      "Bring the fun of Despicable Me to your child's birthday party with our Minion-themed decor! Features yellow and blue balloon arrangements, Minion standees, themed tableware, and a special photo booth with Minion props. Guaranteed to delight young guests and create memorable photos.",
    services: [
      "Minion Balloon Arrangements",
      "Character Standees",
      "Themed Tableware",
      "Photo Booth with Props",
      "Party Game Setup",
    ],
    gallery: [
      "/home/birthday-cards/2.svg",
      "/home/birthday-cards/3.svg",
      "/home/birthday-cards/4.svg",
    ],
  },
  {
    id: 3,
    title: "Unicorn Themed Birthday Decor",
    description:
      "Magical unicorn-themed decoration with rainbow colors for a dreamy celebration.",
    image: "/home/birthday-cards/3.svg",
    vendor: {
      name: "Sophie Williams",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.7,
    reviews: 312,
    location: "Notting Hill, London",
    price: 220,
    badges: ["Trending"],
    variant: "pink",
    address: "78 Portobello Road, Notting Hill, London W11 2QB",
    email: "sophie.decor@example.com",
    phone: "+44 20 7243 8901",
    fullDescription:
      "Create a magical wonderland with our Unicorn-themed birthday decor! Features rainbow balloon arches, unicorn centerpieces, glitter table settings, and a mystical photo backdrop. Perfect for unicorn lovers of all ages. Includes unicorn horn headbands for all guests!",
    services: [
      "Rainbow Balloon Arch",
      "Unicorn Centerpieces",
      "Glitter Table Settings",
      "Mystical Photo Backdrop",
      "Unicorn Headbands",
    ],
    gallery: [
      "/home/birthday-cards/3.svg",
      "/home/birthday-cards/5.svg",
      "/home/birthday-cards/6.svg",
    ],
  },
  {
    id: 4,
    title: "Flamingo Themed Birthday Decor",
    description:
      "Tropical flamingo theme with pink accents for a fun summer birthday party.",
    image: "/home/birthday-cards/4.svg",
    vendor: {
      name: "Oliver Davies",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.9,
    reviews: 178,
    location: "Camden, London",
    price: 280,
    badges: [],
    variant: "pink",
    address: "34 Camden High Street, London NW1 0QT",
    email: "oliver.decor@example.com",
    phone: "+44 20 7482 3456",
    fullDescription:
      "Bring the tropical paradise to your birthday party with our Flamingo-themed decor! Features pink flamingo balloons, tropical leaf arrangements, Hawaiian-style table settings, and a stunning tiki photo booth. Perfect for summer birthdays and garden celebrations.",
    services: [
      "Flamingo Balloon Arrangement",
      "Tropical Leaf Decor",
      "Tiki Photo Booth",
      "Hawaiian Table Setup",
      "Garden Lighting",
    ],
    gallery: ["/home/birthday-cards/4.svg", "/home/birthday-cards/6.svg"],
  },
  {
    id: 5,
    title: "Beer and Whiskey Themed Birthday Decor",
    description:
      "Adult-themed decor perfect for milestone birthdays and men's celebrations.",
    image: "/home/birthday-cards/5.svg",
    vendor: {
      name: "William Brown",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.6,
    reviews: 145,
    location: "Shoreditch, London",
    price: 320,
    badges: [],
    variant: "pink",
    address: "56 Great Eastern Street, Shoreditch, London EC2A 3EP",
    email: "william.decor@example.com",
    phone: "+44 20 7729 1234",
    fullDescription:
      "Celebrate in style with our Beer and Whiskey-themed birthday decor! Designed for adult celebrations, this package includes barrel-inspired centerpieces, vintage-style lighting, custom bottle labels, and a sophisticated lounge area setup. Perfect for 30th, 40th, and 50th birthday celebrations.",
    services: [
      "Barrel Centerpieces",
      "Vintage Lighting",
      "Custom Bottle Labels",
      "Lounge Area Setup",
      "Whiskey Bar Station",
    ],
    gallery: ["/home/birthday-cards/5.svg", "/home/birthday-cards/1.svg"],
  },
  {
    id: 6,
    title: "Moustache Themed Birthday Decor",
    description:
      "Gentleman-themed decor with moustache motifs for a sophisticated men's party.",
    image: "/home/birthday-cards/6.svg",
    vendor: {
      name: "Henry Wilson",
      avatar: "/home/birthday-cards/person.svg",
    },
    rating: 4.8,
    reviews: 203,
    location: "Mayfair, London",
    price: 260,
    badges: ["Premium"],
    variant: "pink",
    address: "15 Bond Street, Mayfair, London W1S 1DE",
    email: "henry.decor@example.com",
    phone: "+44 20 7499 5678",
    fullDescription:
      "Add a touch of class with our Moustache-themed birthday decor! Features elegant moustache motifs, bow tie accents, vintage photo props, and sophisticated black and white color scheme. Perfect for the modern gentleman celebrating his special day.",
    services: [
      "Moustache Photo Props",
      "Bow Tie Accents",
      "Vintage Photo Booth",
      "Gentleman's Cake Table",
      "Custom Party Favors",
    ],
    gallery: ["/home/birthday-cards/6.svg", "/home/birthday-cards/2.svg"],
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Get all cards (for homepage)
export async function getCards(): Promise<Card[]> {
  await delay(500); // Simulate network delay
  return mockCards.map(
    ({ address, email, phone, fullDescription, services, gallery, ...card }) =>
      card,
  );
}

// Get single card details (for dynamic page)
export async function getCardDetails(id: number): Promise<CardDetails | null> {
  await delay(300);
  const card = mockCards.find((c) => c.id === id);
  return card || null;
}

// Get related cards (for recommendations)
export async function getRelatedCards(
  currentId: number,
  limit: number = 3,
): Promise<Card[]> {
  await delay(300);
  const related = mockCards
    .filter((c) => c.id !== currentId)
    .slice(0, limit)
    .map(
      ({
        address,
        email,
        phone,
        fullDescription,
        services,
        gallery,
        ...card
      }) => card,
    );
  return related;
}

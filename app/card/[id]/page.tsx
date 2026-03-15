import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getCardDetails, getRelatedCards } from "@/app/_components/cards/api";
import CardItem from "@/app/_components/cards/CardItem";

interface CardPageProps {
  params: Promise<{ id: string }>;
}

// Card detail page
export default async function CardPage({ params }: CardPageProps) {
  const { id } = await params;
  const cardId = parseInt(id, 10);

  if (isNaN(cardId)) {
    notFound();
  }

  const [card, relatedCards] = await Promise.all([
    getCardDetails(cardId),
    getRelatedCards(cardId, 3),
  ]);

  if (!card) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FFF2F5]">
      {/* Breadcrumb */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1432px] px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#DE3163]">Home</Link>
            <span>/</span>
            <span className="text-gray-900">{card.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1432px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={card.image} alt={card.title} fill className="object-cover" priority />
            </div>
            {card.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {card.gallery.slice(1, 4).map((img, idx) => (
                  <div key={idx} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image src={img} alt={`${card.title} ${idx + 2}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Card Details */}
          <div className="space-y-6">
            {/* Title & Badges */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{card.title}</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                {card.badges.map((badge) => (
                  <span key={badge} className="rounded-md bg-[#DE3163] px-3 py-1 text-xs font-bold uppercase text-white">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Vendor Info */}
            <div className="flex items-center gap-3 border-b border-gray-200 pb-6">
              <Image src={card.vendor.avatar} alt={card.vendor.name} width={48} height={48} className="rounded-full border-2 border-gray-300" />
              <div>
                <p className="font-medium text-gray-900">{card.vendor.name}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#DE3163">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span>{card.rating}</span>
                  <span>({card.reviews} reviews)</span>
                  <span className="text-gray-300">|</span>
                  <span>{card.location}</span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-lg bg-[#8E44AD] px-6 py-4">
              <span className="text-2xl font-bold text-white">Rs. {card.price}</span>
              <span className="ml-2 text-sm text-white/80">starting price</span>
            </div>

            {/* Full Description */}
            <p className="text-gray-600 leading-relaxed">{card.fullDescription}</p>

            {/* Services */}
            <div>
              <h3 className="mb-3 font-semibold text-gray-900">Services Included</h3>
              <ul className="space-y-2">
                {card.services.map((service, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DE3163" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="rounded-lg bg-gray-50 p-4">
              <h3 className="mb-3 font-semibold text-gray-900">Contact Information</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2 text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {card.address}
                </p>
                <p className="flex items-center gap-2 text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {card.email}
                </p>
                <p className="flex items-center gap-2 text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {card.phone}
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full rounded-lg bg-[#DE3163] py-4 text-center font-bold text-white transition-colors hover:bg-[#C1275A]">
              CONTACT NOW
            </button>
          </div>
        </div>

        {/* Related Cards */}
        {relatedCards.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-xl font-bold text-gray-900">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {relatedCards.map((relatedCard) => (
                <CardItem key={relatedCard.id} card={relatedCard} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

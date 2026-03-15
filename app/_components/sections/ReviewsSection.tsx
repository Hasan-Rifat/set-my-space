"use client";

// Reviews slider with pagination dots

import { useState } from "react";
import Image from "next/image";

// Review avatars
import avatar1 from "@/public/home/review/1.svg";
import avatar2 from "@/public/home/review/2.svg";

// 4 slides with 2 reviews each
const REVIEW_SLIDES = [
  [
    {
      id: 1,
      text: "Amet amet eget scelerisque tellus sit neque faucibus non eleifend...",
      author: "Judith Black",
      title: "CEO of Tuple",
      avatar: avatar1,
    },
    {
      id: 2,
      text: "Excepteur veniam labore ullamco eiusmod. Pariatur consequat proident...",
      author: "Joseph Rodriguez",
      title: "CEO of Reform",
      avatar: avatar2,
    },
  ],
  [
    {
      id: 3,
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit...",
      author: "Sarah Chen",
      title: "CEO of TechFlow",
      avatar: avatar1,
    },
    {
      id: 4,
      text: "Duis aute irure dolor in reprehenderit in voluptate velit...",
      author: "Michael Park",
      title: "CEO of StartupX",
      avatar: avatar2,
    },
  ],
  [
    {
      id: 5,
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem...",
      author: "Emma Wilson",
      title: "CEO of DesignCo",
      avatar: avatar1,
    },
    {
      id: 6,
      text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur...",
      author: "David Kim",
      title: "CEO of InnovateLab",
      avatar: avatar2,
    },
  ],
  [
    {
      id: 7,
      text: "At vero eos et accusamus et iusto odio dignissimos ducimus...",
      author: "Lisa Anderson",
      title: "CEO of GrowthHub",
      avatar: avatar1,
    },
    {
      id: 8,
      text: "Nam libero tempore cum soluta nobis est eligendi optio...",
      author: "James Miller",
      title: "CEO of ScaleUp",
      avatar: avatar2,
    },
  ],
] as const;

// Reviews section component
export default function ReviewsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentReviews = REVIEW_SLIDES[activeSlide];

  return (
    <section className="py-12 bg-gradient-to-b from-[#FFF2F5] to-[#F8E8F0]">
      <div className="mx-auto max-w-[1432px] px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <h2 className="text-center text-2xl font-semibold text-[#1E1E1E] mb-8">
          What Our Customers Are Saying
        </h2>

        {/* Reviews card */}
        <div className="relative rounded-[10px] border border-[#e6e6e6] bg-white shadow-[4px_4px_4px_0px_rgba(0,0,0,0.04)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[280px]">
            {currentReviews.map((review, index) => (
              <div
                key={review.id}
                className={`flex flex-col justify-between p-16 ${index === 0 ? "border-b md:border-b-0 md:border-r border-[#e6e6e6]" : ""}`}
              >
                <p className="text-base font-light leading-[25px] text-[#626262]">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <Image
                    src={review.avatar}
                    alt={review.author}
                    width={48}
                    height={48}
                    className="rounded-full border-2 border-[#dadada] object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#DE3163]">
                      {review.author}
                    </p>
                    <p className="text-sm font-normal text-[#626262]">
                      {review.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-6">
          {REVIEW_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${index === activeSlide ? "bg-[#DE3163]" : "bg-transparent border border-[#999] hover:border-[#DE3163]"}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

// Footer - Dark theme with logo, nav links and copyright

import Link from "next/link";

// Nav links data
const FOOTER_LINKS = [
  { label: "Help & Support", href: "#" },
  { label: "Signup As Partner", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Privacy Policy", href: "#" },
] as const;

// Company info
const COMPANY_INFO = {
  name: "SetMySpace",
  tagline: "A unit of UrbanBarrow Pvt. Ltd.",
  address: ["Whitefield, Bangalore", "Karnataka, India 560066"],
  copyright: "All Rights reserved 2022 setmyspace",
} as const;

// Footer component

export default function Footer() {
  return (
    <footer className="bg-[#1e1e1e]">
      <div className="mx-auto max-w-[1432px] px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Logo & Company Info */}
          <div className="lg:w-1/4">
            {/* SET in white, MySpace in pink */}
            <h3 className="text-xl mb-2">
              <span className="font-medium text-white">SET</span>
              <span className="font-bold text-[#DE3163]">MySpace</span>
            </h3>
            <p className="text-sm text-[#6c6c6c] leading-relaxed">
              {COMPANY_INFO.tagline}
              <br />
              {COMPANY_INFO.address[0]}
              <br />
              {COMPANY_INFO.address[1]}
            </p>
          </div>

          {/* Navigation Links & Copyright */}
          <nav
            className="flex flex-col items-center gap-1"
            aria-label="Footer navigation"
          >
            <ul className="flex flex-wrap items-center justify-center text-sm font-medium mt-2">
              {FOOTER_LINKS.map((link, index) => (
                <li
                  key={link.label}
                  className="flex items-center font-bold text-sm"
                >
                  <Link
                    href={link.href}
                    className="hover:text-[#DE3163] transition-colors px-1 text-white"
                  >
                    {link.label}
                  </Link>
                  {/* Pink separator between links */}
                  {index < FOOTER_LINKS.length - 1 && (
                    <span className="font-bold px-5 text-[#DE3163]">|</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#7f7f7f] font-light mt-7">
              {COMPANY_INFO.copyright}
            </p>
          </nav>
        </div>
      </div>
    </footer>
  );
}

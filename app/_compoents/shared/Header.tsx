"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

// ===============================
// Types & Constants
// ===============================
type NavLink = {
  label: string;
  href: string;
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Spaces", href: "/spaces" },
  { label: "Celebrations", href: "/celebrations" },
  { label: "Professionals", href: "/professionals" },
  { label: "Vendors", href: "/vendors" },
  { label: "Blog", href: "/blog" },
];

const ROUTES = {
  home: "/",
  login: "/login",
  becomeProfessional: "/become-a-professional",
} as const;

const ICONS = {
  professional: "/shared/header-professional.svg",
} as const;

// ===============================
// Component
// ===============================
export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavLinkClass = (href: string, isMobile = false) => {
    const isActive = pathname === href;
    const baseClasses = "text-sm transition-colors duration-200";
    const activeClasses = isActive
      ? "text-[#DE3163] font-medium"
      : "text-neutral-700 hover:text-black";
    const mobileClasses = isMobile ? " block py-2" : "";
    return `${baseClasses} ${activeClasses}${mobileClasses}`;
  };

  return (
    <header className="border-b border-gray-200 bg-white">
      {/* Main Header Row */}
      <div className="mx-auto flex h-[76px] max-w-[1432px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={ROUTES.home} className="flex items-center shrink-0">
          <span className="text-lg sm:text-xl font-medium uppercase text-neutral-900">
            Set
          </span>
          <span className="text-lg sm:text-xl font-semibold text-rose-500">
            MySpace
          </span>
        </Link>

        {/* Desktop Navigation - Hidden on tablet and mobile */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={getNavLinkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Become a Professional - Hidden on mobile */}
          <Link
            href={ROUTES.becomeProfessional}
            className="hidden md:flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-900 transition-colors hover:text-black"
          >
            <Image
              src={ICONS.professional}
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
            />
            <span className="hidden xl:inline font-bold">
              Become a Professional
            </span>
            <span className="xl:hidden">Pro</span>
          </Link>

          {/* Login Button */}
          <Link
            href={ROUTES.login}
            className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-3 sm:px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-black shrink-0 font-bold"
          >
            Login
          </Link>

          {/* Mobile/Tablet Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-700 hover:text-black transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Navigation Dropdown */}
      <div
        className={`lg:hidden border-t border-gray-100 bg-white overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 sm:px-6 lg:px-8 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={getNavLinkClass(link.href, true)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={ROUTES.becomeProfessional}
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-2 text-sm text-neutral-700 transition-colors hover:text-black md:hidden"
          >
            Become a Professional
          </Link>
        </nav>
      </div>
    </header>
  );
}

// ===============================
// Icons
// ===============================
function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

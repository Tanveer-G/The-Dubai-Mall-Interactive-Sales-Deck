"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep menuOpen in sync when MobileDrawer self-closes (ESC / scrim click)
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ open: boolean }>).detail;
      setMenuOpen(detail.open);
    };
    window.addEventListener("mobile-menu-state", handler);
    return () => window.removeEventListener("mobile-menu-state", handler);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    window.dispatchEvent(
      new CustomEvent("toggle-mobile-menu", { detail: { open: next } }),
    );
  };

  return (
    <header
      className={`site-nav${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
      id="siteNav"
      role="banner"
    >
      {/* ── Left section: Mobile logo (visible on mobile) + Desktop Contact (visible on md+) ── */}
      <div className="flex items-center">
        {/* Mobile logo: only visible on screens < md */}
        <div className="md:hidden">
          <a
            href="#hero"
            aria-label="The Dubai Mall — back to top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("hero");
            }}
          >
            <Image
              src="/images/mall-logo.png"
              alt="The Dubai Mall"
              width={120}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </a>
        </div>

        {/* Desktop contact link: only visible on md screens and up */}
        <div className="hidden md:flex items-center">
          <a
            href="#cta"
            className="nav-contact-link"
            aria-label="Contact us"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("cta");
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 8.75H8.75V12H7.25V8.75H4V7.25H7.25V4H8.75V7.25H12V8.75Z"
                fill="#D4AF37"
              />
            </svg>
            <span>Contact Us</span>
          </a>
        </div>
      </div>

      {/* ── Centre logo (SVG wordmark) – hidden on mobile ── */}
      <div
        className="nav-logo hidden md:flex"
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <a
          href="#hero"
          aria-label="The Dubai Mall — back to top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("hero");
          }}
        >
          <svg
            viewBox="0 0 240 46"
            xmlns="http://www.w3.org/2000/svg"
            style={{ height: 46, width: "auto", display: "block" }}
            aria-hidden="true"
          >
            <text
              x="120"
              y="22"
              textAnchor="middle"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontWeight="400"
              fontSize="12"
              letterSpacing="8"
              fill="#D4AF37"
              dominantBaseline="middle"
            >
              THE DUBAI MALL
            </text>
            <line
              x1="0"
              y1="33"
              x2="240"
              y2="33"
              stroke="#D4AF37"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
            <text
              x="120"
              y="43"
              textAnchor="middle"
              fontFamily="'Montserrat', 'Helvetica Neue', sans-serif"
              fontWeight="300"
              fontSize="7"
              letterSpacing="5"
              fill="rgba(255,255,255,0.45)"
              dominantBaseline="middle"
            >
              DOWNTOWN DUBAI
            </text>
          </svg>
        </a>
      </div>

      {/* ── Right section: Desktop icons (hidden on mobile) + Hamburger (always visible) ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          justifyContent: "flex-end",
        }}
      >
        {/* Envelope icon - hidden on mobile */}
        <button
          className="nav-icon-btn hidden md:inline-flex"
          aria-label="Leasing enquiry"
          onClick={() => scrollTo("cta")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <path d="M20 7H4a1 1 0 00-1 1v11a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1z" />
            <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
          </svg>
        </button>

        {/* User icon - hidden on mobile */}
        <button
          className="nav-icon-btn hidden md:inline-flex"
          aria-label="Fashion Avenue"
          onClick={() => scrollTo("luxury")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>

        {/* Search icon - hidden on mobile */}
        <button
          className="nav-icon-btn hidden md:inline-flex"
          aria-label="Explore retail"
          onClick={() => scrollTo("retail")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        {/* Hamburger menu button - always visible */}
        <button
          className={`group relative inline-flex items-center justify-center gap-2 
  bg-transparent border-0 cursor-pointer
  transition-all duration-500 ease-out
  ${menuOpen ? "text-[#D4AF37]" : "text-white hover:text-[#D4AF37]"}`}
          id="menuBtn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobileMenu"
          onClick={toggleMenu}
          type="button"
        >
          {/* Animated Icon */}
          <span className="relative w-6 h-6 flex items-center justify-center flex-shrink-0">
            {/* Top */}
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-current
      transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]
      ${menuOpen ? "rotate-45 translate-y-0" : "-translate-y-[6px] rotate-0"}`}
            />

            {/* Middle */}
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-current
      transition-all duration-300 ease-out
      ${menuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"}`}
            />

            {/* Bottom */}
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-current
      transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]
      ${menuOpen ? "-rotate-45 translate-y-0" : "translate-y-[6px] rotate-0"}`}
            />
          </span>

          {/* Centered Text */}
          <span className="relative w-14.5 h-6 flex items-center justify-center overflow-hidden">
            {/* MENU */}
            <span
              className={`absolute inset-0 flex items-center justify-center
      transition-all duration-400 ease-out
      ${
        menuOpen
          ? "opacity-0 translate-y-2 blur-[2px]"
          : "opacity-100 translate-y-0 blur-0"
      }`}
            >
              Menu
            </span>

            {/* CLOSE */}
            <span
              className={`absolute inset-0 flex items-center justify-center
      transition-all duration-400 ease-out
      ${
        menuOpen
          ? "opacity-100 translate-y-0 blur-0"
          : "opacity-0 -translate-y-2 blur-[2px]"
      }`}
            >
              Close
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}
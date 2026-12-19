import React, { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import MintLogo from "./MintLogo";
import { Link, useRouter } from "../lib/router";

const NAV_LINKS = [
  { label: "Overview", to: "/#overview" },
  { label: "Engine", to: "/#engine" },
  { label: "Plugins", to: "/#plugins" },
  { label: "Documents", to: "/docs" },
  { label: "Pricing", to: "/pricing" },
  { label: "Download", to: "/download" },
];

export default function Header({ onOpenPalette }) {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-[#F4F3EF] transition-colors ${
        scrolled ? "border-b border-[#E5E4DE]" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Emblem only (Mint by Syclient) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="Mint Home"
          title="Mint by Syclient"
          className="inline-flex items-center text-[#141413] hover:text-[#6E6D67] transition-colors shrink-0 py-1"
        >
          <MintLogo className="w-10 h-6" />
        </Link>

        {/* Center: Minimal nav links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.to === "/docs" && (path === "/docs" || path.startsWith("/docs/"))) ||
              (item.to === "/pricing" && path === "/pricing") ||
              (item.to === "/download" && path === "/download");
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`px-3 py-1.5 rounded-full text-[13px] transition-colors ${
                  isActive
                    ? "bg-[#ECEBE6] text-[#141413] font-medium"
                    : "text-[#6E6D67] hover:text-[#141413] hover:bg-[#ECEBE6]/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search Ctrl K + Download CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            className="mint-press hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ECEBE6] hover:bg-[#E4E2DB] border border-[#E5E4DE] text-[12.5px] text-[#6E6D67] hover:text-[#141413]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
            <kbd className="font-mono text-[10.5px] text-[#8C8B85] pl-0.5">Ctrl K</kbd>
          </button>

          <Link
            to="/download"
            className="mint-press inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[12.5px] font-medium"
          >
            Download Free
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden p-1.5 rounded-lg text-[#6E6D67] hover:text-[#141413] hover:bg-[#ECEBE6]"
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E4DE] bg-[#F4F3EF] px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-[13.5px] text-[#141413] hover:bg-[#ECEBE6]"
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPalette();
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13.5px] text-[#6E6D67] hover:bg-[#ECEBE6]"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="w-3.5 h-3.5" />
              <span>Quick Search</span>
            </span>
            <span className="font-mono text-[11px] text-[#8C8B85]">Ctrl K</span>
          </button>
        </div>
      )}
    </header>
  );
}

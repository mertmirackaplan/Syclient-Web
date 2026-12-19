import React from "react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E4DE] bg-[#F4F3EF] mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#6E6D67]">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" />
          <span className="font-medium text-[#141413]">{siteConfig.brand.name}</span>
          <span className="text-[#8C8B85]">by {siteConfig.brand.company}</span>
          <span className="text-[#8C8B85]">·</span>
          <span>{siteConfig.brand.tagline}</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1" aria-label="Footer navigation">
          <Link to="/docs" className="hover:text-[#141413] transition-colors">
            Documents
          </Link>
          <span className="text-[#C8C6BE]">·</span>
          <Link to="/privacy" className="hover:text-[#141413] transition-colors">
            Privacy
          </Link>
          <span className="text-[#C8C6BE]">·</span>
          <Link to="/terms" className="hover:text-[#141413] transition-colors">
            Terms
          </Link>
          <span className="text-[#C8C6BE]">·</span>
          <Link to="/refunds" className="hover:text-[#141413] transition-colors">
            Refunds
          </Link>
          <span className="text-[#C8C6BE]">·</span>
          <Link to="/download#requirements" className="hover:text-[#141413] transition-colors">
            System Requirements
          </Link>
        </nav>

        <div className="font-mono text-[11px] text-[#8C8B85] shrink-0">
          Built for Windows &amp; RTX · {siteConfig.brand.pythonVersion}
        </div>
      </div>
    </footer>
  );
}

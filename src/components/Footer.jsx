import React from "react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function Footer() {
  const portalUrl = siteConfig.pricing.customerPortalUrl?.trim();

  return (
    <footer className="border-t border-[#1F1F1F] bg-black mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#A1A1A1]">
        <nav className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1" aria-label="Footer navigation">
          <Link to="/docs" className="hover:text-white transition-colors">
            Documents
          </Link>
          <span className="text-[#404040]">·</span>
          <Link to="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <span className="text-[#404040]">·</span>
          <Link to="/terms" className="hover:text-white transition-colors">
            Terms
          </Link>
          <span className="text-[#404040]">·</span>
          <Link to="/refunds" className="hover:text-white transition-colors">
            Refunds
          </Link>
          <span className="text-[#404040]">·</span>
          <Link to="/download#requirements" className="hover:text-white transition-colors">
            System Requirements
          </Link>
          {portalUrl && (
            <>
              <span className="text-[#404040]">·</span>
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Manage Subscription
              </a>
            </>
          )}
        </nav>

        <a
          href={`mailto:${siteConfig.brand.supportEmail}`}
          className="font-mono text-[11px] text-[#A1A1A1] hover:text-white transition-colors shrink-0"
        >
          {siteConfig.brand.supportEmail}
        </a>
      </div>
    </footer>
  );
}

import React from "react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function Footer() {
  const portalUrl = siteConfig.pricing.customerPortalUrl?.trim();

  return (
    <footer className="border-t border-[#E5E4DE] bg-[#F4F3EF] mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#6E6D67]">
        <nav className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1" aria-label="Footer navigation">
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
          {portalUrl && (
            <>
              <span className="text-[#C8C6BE]">·</span>
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141413] transition-colors"
              >
                Manage Subscription
              </a>
            </>
          )}
        </nav>

        <a
          href={`mailto:${siteConfig.brand.supportEmail}`}
          className="font-mono text-[11px] text-[#6E6D67] hover:text-[#141413] transition-colors shrink-0"
        >
          {siteConfig.brand.supportEmail}
        </a>
      </div>
    </footer>
  );
}

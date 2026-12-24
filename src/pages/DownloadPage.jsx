import React from "react";
import DownloadSection from "../components/DownloadSection";
import CheckoutKeyCard from "../components/CheckoutKeyCard";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function DownloadPage() {
  return (
    <div className="space-y-6 animate-mint-fade-up">
      <div className="flex items-center gap-1.5 text-[12.5px] px-1">
        <Link to="/" className="text-[#A1A1A1] hover:text-white">
          Mint
        </Link>
        <span className="text-[#404040]">/</span>
        <span className="font-medium text-white">Download</span>
      </div>

      <CheckoutKeyCard />

      <DownloadSection headingAs="h1" />

      <div className="mint-sheet p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1C1C1C]">
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
              Release Notes &amp; Update Endpoint
            </div>
            <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-white">
              v{siteConfig.release.version} ({siteConfig.release.releasedAt})
            </h2>
          </div>
          <a
            href="/version.json"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11.5px] px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[#F5F5F5] hover:bg-[#1C1C1C]"
          >
            /version.json ↗
          </a>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[#A1A1A1]">
          {siteConfig.release.notes}
        </p>

        <div className="rounded-xl border border-[#222222] bg-[#111111] p-4 text-[12.5px] text-[#A1A1A1] leading-relaxed">
          The static update manifest at{" "}
          <code className="font-mono text-white">/version.json</code> exposes the current
          version, installer filename, size in MB, SHA-256 digest, and download URL so the desktop
          app can check for updates cleanly without tracking users.
        </div>
      </div>
    </div>
  );
}

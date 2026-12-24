import React from "react";
import PricingSection from "../components/PricingSection";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function PricingPage({ onSubscribePro }) {
  const licensingFaqs = siteConfig.faqs.filter(
    (f) =>
      f.q.toLowerCase().includes("license") ||
      f.q.toLowerCase().includes("cancel") ||
      f.q.toLowerCase().includes("free")
  );

  return (
    <div className="space-y-6 animate-mint-fade-up">
      <div className="flex items-center gap-1.5 text-[12.5px] px-1">
        <Link to="/" className="text-[#A1A1A1] hover:text-white">
          Mint
        </Link>
        <span className="text-[#404040]">/</span>
        <span className="font-medium text-white">Pricing</span>
      </div>

      <PricingSection onSubscribePro={onSubscribePro} headingAs="h1" />

      <div className="mint-sheet p-6 sm:p-10 space-y-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
          Licensing &amp; Billing FAQ
        </div>
        <div className="divide-y divide-[#1C1C1C]">
          {licensingFaqs.map((item) => (
            <div key={item.q} className="py-4 space-y-1.5">
              <div className="text-[14px] font-medium text-white">{item.q}</div>
              <p className="text-[13px] leading-relaxed text-[#A1A1A1] max-w-3xl">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

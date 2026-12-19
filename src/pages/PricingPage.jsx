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
        <Link to="/" className="text-[#6E6D67] hover:text-[#141413]">
          Mint
        </Link>
        <span className="text-[#C8C6BE]">/</span>
        <span className="font-medium text-[#141413]">Pricing</span>
      </div>

      <PricingSection onSubscribePro={onSubscribePro} headingAs="h1" />

      <div className="mint-sheet p-6 sm:p-10 space-y-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8B85]">
          Licensing &amp; Billing FAQ
        </div>
        <div className="divide-y divide-[#E8E7E1]">
          {licensingFaqs.map((item) => (
            <div key={item.q} className="py-4 space-y-1.5">
              <div className="text-[14px] font-medium text-[#141413]">{item.q}</div>
              <p className="text-[13px] leading-relaxed text-[#6E6D67] max-w-3xl">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

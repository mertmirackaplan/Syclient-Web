import React from "react";
import { Check, Download, Minus } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

const FREE_FEATURES = [
  "Mint desktop studio & PowerShell terminal",
  "VPU 2 Free engine (mint-mini, 2.0 GB cap)",
  "Batch size up to 1,024 tokens/batch",
  "Notebook import (.ipynb, .py) & preview",
  "Free plugins & Windows toast alerts",
];

const PRO_FEATURES = [
  "Full VPU 2 engine (MuonQ + NVRTC ~3x)",
  "WDDM Shield (<= 5.5 GiB) + Q-Checkpointing",
  "mint-350m & mint-1b presets",
  "Local dataset training & notebook generator",
  ".mint / .safetensors export & Pro plugins",
];

export default function PricingSection({ onSubscribePro, headingAs = "h2" }) {
  const Heading = headingAs;
  const { proMonthlyUsd, proAnnualUsd, licenseUsd } = siteConfig.pricing;

  return (
    <section id="pricing" className="scroll-mt-20 space-y-6">
      <div className="mint-sheet p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E8E7E1]">
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8B85]">
              Pricing
            </div>
            <Heading className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-[#141413] leading-tight">
              Start free. Upgrade when you scale past mini.
            </Heading>
          </div>
          <p className="text-[13px] text-[#6E6D67] max-w-xs">
            No cloud compute markups or credit meters. Choose monthly, annual, or a one-time license.
          </p>
        </div>

        {/* 4-column hairline cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Free */}
          <div className="rounded-2xl border border-[#E5E4DE] bg-[#F4F3EF]/40 p-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[#141413]">Free</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E5E4DE] text-[#6E6D67]">
                  Sandbox
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-semibold tracking-[-0.03em] text-[#141413]">$0</span>
                <span className="text-[12.5px] text-[#6E6D67]">/ forever</span>
              </div>
              <p className="text-[12.5px] text-[#6E6D67] leading-relaxed">
                Explore notebooks, inspect datasets, and run <span className="font-mono text-[#141413]">mint-mini</span> locally.
              </p>
              <ul className="space-y-2 pt-1 text-[12.5px] text-[#141413]">
                {FREE_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#6E6D67] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/download"
              className="mint-press w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#E5E4DE] bg-white hover:bg-[#ECEBE6] text-[12.5px] font-medium text-[#141413]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Free</span>
            </Link>
          </div>

          {/* Pro Monthly */}
          <div className="rounded-2xl border border-[#E5E4DE] bg-white p-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[#141413]">Monthly</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#F2F1EC] border border-[#E5E4DE] text-[#6E6D67]">
                  Pro
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-semibold tracking-[-0.03em] text-[#141413]">
                  ${proMonthlyUsd}
                </span>
                <span className="text-[12.5px] text-[#6E6D67]">{siteConfig.pricing.billingLabel}</span>
              </div>
              <p className="text-[12.5px] text-[#6E6D67] leading-relaxed">
                Flexible month-to-month access to the full VPU 2 Pro engine. Cancel anytime.
              </p>
              <ul className="space-y-2 pt-1 text-[12.5px] text-[#141413]">
                {PRO_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#141413] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSubscribePro("monthly")}
              className="mint-press w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#141413] bg-white hover:bg-[#F2F1EC] text-[#141413] text-[12.5px] font-medium"
            >
              Subscribe Monthly
            </button>
          </div>

          {/* Pro Annual */}
          <div className="rounded-2xl border border-[#141413] bg-white p-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[#141413]">Annual</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#141413] text-white">
                  Pro
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-semibold tracking-[-0.03em] text-[#141413]">
                  ${proAnnualUsd}
                </span>
                <span className="text-[12.5px] text-[#6E6D67]">
                  {siteConfig.pricing.annualBillingLabel}
                </span>
              </div>
              <p className="text-[12.5px] text-[#6E6D67] leading-relaxed">
                Full VPU 2 Pro billed yearly for continuous local training on your RTX GPU.
              </p>
              <ul className="space-y-2 pt-1 text-[12.5px] text-[#141413]">
                {PRO_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#141413] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSubscribePro("annual")}
              className="mint-press w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[12.5px] font-medium"
            >
              Subscribe Annual
            </button>
          </div>

          {/* License (One-Time) */}
          <div className="rounded-2xl border border-[#E5E4DE] bg-[#F4F3EF]/40 p-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[#141413]">License</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E5E4DE] text-[#141413]">
                  One-Time
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[32px] font-semibold tracking-[-0.03em] text-[#141413]">
                  ${licenseUsd}
                </span>
                <span className="text-[12.5px] text-[#6E6D67]">
                  {siteConfig.pricing.licenseBillingLabel}
                </span>
              </div>
              <p className="text-[12.5px] text-[#6E6D67] leading-relaxed">
                Pay once with no recurring renewal. Single-user perpetual license for VPU 2 Pro.
              </p>
              <ul className="space-y-2 pt-1 text-[12.5px] text-[#141413]">
                {PRO_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#141413] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSubscribePro("license")}
              className="mint-press w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#141413] bg-white hover:bg-[#ECEBE6] text-[#141413] text-[12.5px] font-medium"
            >
              Buy License
            </button>
          </div>
        </div>

        {/* Recurring billing & cancellation disclosure */}
        <div className="rounded-xl border border-[#E5E4DE] bg-[#F4F3EF]/45 px-4 py-3 text-[12.5px] leading-relaxed text-[#6E6D67] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            Monthly (${proMonthlyUsd}/mo) and Annual (${proAnnualUsd}/yr) are recurring subscriptions — cancel anytime before renewal.
            The License (${licenseUsd}) is a one-time purchase with no renewal.
          </span>
          <div className="flex items-center gap-3 shrink-0 font-mono text-[11.5px]">
            {siteConfig.pricing.customerPortalUrl?.trim() && (
              <a
                href={siteConfig.pricing.customerPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#141413] underline underline-offset-2 hover:text-[#6E6D67]"
              >
                Manage Subscription
              </a>
            )}
            <a
              href={`mailto:${siteConfig.brand.supportEmail}`}
              className="text-[#141413] hover:text-[#6E6D67]"
            >
              {siteConfig.brand.supportEmail}
            </a>
          </div>
        </div>

        {/* Compact comparison table */}
        <div className="pt-2 overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E8E7E1] text-[10.5px] uppercase tracking-[0.07em] text-[#8C8B85]">
                <th className="py-2.5 pr-4 font-semibold">Capability</th>
                <th className="py-2.5 px-4 font-semibold">VPU 2 Free</th>
                <th className="py-2.5 pl-4 font-semibold text-[#141413]">
                  VPU 2 Pro (Monthly / Annual / License)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E7E1]">
              {siteConfig.pricing.comparisonRows.map((row) => (
                <tr key={row.label}>
                  <td className="py-3 pr-4 font-medium text-[#141413] whitespace-nowrap">
                    {row.label}
                  </td>
                  <td className="py-3 px-4 text-[#6E6D67]">
                    {row.free === "—" ? <Minus className="w-3.5 h-3.5 text-[#8C8B85]" /> : row.free}
                  </td>
                  <td className="py-3 pl-4 font-medium text-[#141413]">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

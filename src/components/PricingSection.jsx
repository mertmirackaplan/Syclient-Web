import React from "react";
import { Check, Download, Minus } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function PricingSection({ onSubscribePro, headingAs = "h2" }) {
  const Heading = headingAs;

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
            No cloud compute markups or credit meters. Cancel anytime.
          </p>
        </div>

        {/* 2-column hairline cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Free */}
          <div className="rounded-2xl border border-[#E5E4DE] bg-[#F4F3EF]/40 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[#141413]">VPU 2 Free</span>
                <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-white border border-[#E5E4DE] text-[#6E6D67]">
                  Local Sandbox
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[36px] font-semibold tracking-[-0.03em] text-[#141413]">$0</span>
                <span className="text-[13px] text-[#6E6D67]">/ forever</span>
              </div>
              <p className="text-[13px] text-[#6E6D67] leading-relaxed">
                Everything you need to explore local notebooks, inspect datasets, and run the{" "}
                <span className="font-mono text-[#141413]">mint-mini</span> sandbox on Windows.
              </p>
              <ul className="space-y-2 pt-2 text-[13px] text-[#141413]">
                {[
                  "Full Mint desktop studio & PowerShell terminal",
                  "VPU 2 Free engine (mint-mini, 2.0 GB VRAM cap)",
                  "Batch size up to 1,024 tokens/batch",
                  "Notebook & code import (.ipynb, .py)",
                  "Dataset Inspector preview",
                  "Free plugins & native Windows toast alerts",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#6E6D67] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/download"
              className="mint-press w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#E5E4DE] bg-white hover:bg-[#ECEBE6] text-[13px] font-medium text-[#141413]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Free</span>
            </Link>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border border-[#141413] bg-white p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[#141413]">VPU 2 Pro</span>
                <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#141413] text-white">
                  Full Engine
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[36px] font-semibold tracking-[-0.03em] text-[#141413]">
                  ${siteConfig.pricing.proMonthlyUsd}
                </span>
                <span className="text-[13px] text-[#6E6D67]">{siteConfig.pricing.billingLabel}</span>
              </div>
              <p className="text-[13px] text-[#6E6D67] leading-relaxed">
                Unlock the full VPU 2 engine with unrestricted WDDM Shield headroom, larger presets,
                local dataset training, and weight export.
              </p>
              <ul className="space-y-2 pt-2 text-[13px] text-[#141413]">
                {[
                  "Full VPU 2 engine (MuonQ + NVRTC fused ~3x)",
                  "Unrestricted WDDM Shield (<= 5.5 GiB) + Q-Checkpointing",
                  "Larger presets: mint-350m, mint-1b",
                  "Local dataset training & notebook generator",
                  "Model weight export (.mint / .safetensors) & CSV/JSON logs",
                  "Pro plugins, Discord/Slack/HTTP webhooks & single-user key",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#141413] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onSubscribePro}
              className="mint-press w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[13px] font-medium"
            >
              <span>Subscribe to Pro</span>
            </button>
          </div>
        </div>

        {/* Compact comparison table */}
        <div className="pt-2 overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E8E7E1] text-[10.5px] uppercase tracking-[0.07em] text-[#8C8B85]">
                <th className="py-2.5 pr-4 font-semibold">Capability</th>
                <th className="py-2.5 px-4 font-semibold">VPU 2 Free</th>
                <th className="py-2.5 pl-4 font-semibold text-[#141413]">VPU 2 Pro</th>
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

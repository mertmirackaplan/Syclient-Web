import React, { useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  Copy,
  Cpu,
  Database,
  Download,
  Gauge,
  History,
  Layers,
  Lock,
  Puzzle,
  Shield,
  Terminal,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";
import DesktopPreview from "../components/DesktopPreview";
import PricingSection from "../components/PricingSection";
import DownloadSection from "../components/DownloadSection";
import Reveal from "../components/Reveal";

const CAP_ICONS = {
  cpu: Cpu,
  shield: Shield,
  terminal: Terminal,
  database: Database,
  puzzle: Puzzle,
  lock: Lock,
};

const PLUGIN_ICONS = {
  gauge: Gauge,
  layers: Layers,
  bell: Bell,
  history: History,
  "arrow-left-right": ArrowLeftRight,
};

function PluginTierPill({ tier }) {
  if (tier === "pro") {
    return (
      <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-white text-black font-medium uppercase tracking-wide">
        Pro
      </span>
    );
  }
  if (tier === "freemium") {
    return (
      <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#181818] text-[#F5F5F5] border border-[#262626] uppercase tracking-wide">
        Freemium
      </span>
    );
  }
  return (
    <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#111111] text-[#A1A1A1] border border-[#222222] uppercase tracking-wide">
      Free
    </span>
  );
}

export default function HomePage({ onOpenPalette, onSubscribePro }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.vpu2Snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Hero Sheet */}
      <section id="overview" className="scroll-mt-20 animate-mint-fade-up">
        <div className="mint-sheet overflow-hidden">
          <div className="p-6 sm:p-10 space-y-8">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.08] text-white">
                Train models locally — quietly on your own GPU.
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#A1A1A1] max-w-2xl">
                A native Windows desktop studio with its own VPU 2 engine, notebooks, datasets,
                plugins, and terminal — no cloud queues or driver chaos.
              </p>

              {/* Status pills echoing app */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[12px] text-[#F5F5F5]">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Windows 10/11</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[12px] text-[#A1A1A1]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                  <span>WDDM Shield Active</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#181818] border border-[#262626] text-[12px] font-medium text-white">
                  VPU 2 Free &amp; Pro
                </span>
              </div>

              {/* Primary & secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/download"
                  className="mint-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#E5E5E5] text-black text-[13.5px] font-medium"
                >
                  <Download className="w-4 h-4" />
                  <span>Download for Windows (.exe)</span>
                </Link>
                <Link
                  to="/pricing"
                  className="mint-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#262626] bg-[#111111] hover:bg-[#1C1C1C] text-[13.5px] font-medium text-[#F5F5F5]"
                >
                  <span>See VPU 2 Pro</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Interactive Desktop Window Preview */}
            <DesktopPreview onOpenPalette={onOpenPalette} />
          </div>
        </div>
      </section>

      {/* 2. Core Capabilities Index */}
      <Reveal>
        <section className="mint-sheet p-6 sm:p-10">
        <div className="pb-4 border-b border-[#1C1C1C] flex items-center justify-between gap-2">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
            Core Capabilities
          </div>
          <span className="font-mono text-[11px] text-[#737373]">Get Started</span>
        </div>

        <div className="divide-y divide-[#1C1C1C]">
          {siteConfig.capabilities.map((cap) => {
            const Icon = CAP_ICONS[cap.icon] || Cpu;
            return (
              <Link
                key={cap.id}
                to={cap.href}
                className="flex items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-xl hover:bg-[#141414] transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#111111] border border-[#222222] flex items-center justify-center text-[#A1A1A1] group-hover:bg-white group-hover:text-black group-hover:border-white transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-white leading-snug">
                      {cap.title}
                    </div>
                    <div className="text-[12.5px] text-[#A1A1A1] leading-snug truncate">
                      {cap.desc}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="hidden sm:inline font-mono text-[11px] text-[#737373]">
                    {cap.tag}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#737373] group-hover:text-white transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>
        </section>
      </Reveal>

      {/* 3. VPU 2 Architecture & Verified Benchmarks */}
      <Reveal>
        <section id="engine" className="scroll-mt-20">
        <div className="mint-sheet p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1C1C1C]">
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                Engine · {siteConfig.brand.engineName} ({siteConfig.brand.engineCodename})
              </div>
              <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-white leading-tight">
                Built for consumer RTX GPUs, measured honestly.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <div className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[#A1A1A1]">
                {siteConfig.benchmarks.hardwareLabel}
              </div>
              <Link
                to="/docs"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-white hover:text-[#A1A1A1] transition-colors"
              >
                <span>Read technical reports</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Highlight metric strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {siteConfig.benchmarks.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-xl border border-[#222222] bg-[#111111] p-4 space-y-1"
              >
                <div className="font-mono text-[20px] font-semibold tracking-[-0.02em] text-white">
                  {h.metric}
                </div>
                <div className="text-[12.5px] font-medium text-[#F5F5F5]">{h.label}</div>
                <div className="text-[11.5px] text-[#A1A1A1] leading-snug">{h.detail}</div>
              </div>
            ))}
          </div>

          {/* Standard vs Mint + VPU 2 hairline comparison */}
          <div className="space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
              Standard Training Workflows vs. Mint + VPU 2
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#1C1C1C] text-[10.5px] uppercase tracking-[0.07em] text-[#737373]">
                    <th className="py-2.5 pr-4 font-semibold">Area</th>
                    <th className="py-2.5 px-4 font-semibold">Standard Workflows</th>
                    <th className="py-2.5 pl-4 font-semibold text-white">Mint + VPU 2</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1C1C]">
                  {siteConfig.workflowComparison.map((row) => (
                    <tr key={row.aspect}>
                      <td className="py-3 pr-4 font-medium text-[#F5F5F5] whitespace-nowrap">
                        {row.aspect}
                      </td>
                      <td className="py-3 px-4 text-[#A1A1A1]">{row.standard}</td>
                      <td className="py-3 pl-4 font-medium text-white">{row.mint}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verified VPU 2 / MINT v1.0 Scorecard */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                Verified RTX 3060 8 GB Scorecard (VPU 2 / MINT v1.0)
              </div>
              <div className="font-mono text-[11px] text-[#737373]">
                {siteConfig.benchmarks.stackLabel}
              </div>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#222222]">
              <table className="w-full text-left border-collapse text-[12.5px]">
                <thead>
                  <tr className="bg-[#111111] border-b border-[#222222] text-[10.5px] uppercase tracking-[0.07em] text-[#A1A1A1]">
                    <th className="py-2.5 px-3.5 font-semibold">Pillar</th>
                    <th className="py-2.5 px-3.5 font-semibold">Workload</th>
                    <th className="py-2.5 px-3.5 font-semibold">MINT v1.0 / VPU 2</th>
                    <th className="py-2.5 px-3.5 font-semibold">Baseline Comparison</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1C1C]">
                  {siteConfig.benchmarks.scorecardRows.map((row) => (
                    <tr key={row.pillar} className="hover:bg-[#111111]">
                      <td className="py-2.5 px-3.5 font-semibold text-white whitespace-nowrap">
                        {row.pillar}
                      </td>
                      <td className="py-2.5 px-3.5 font-mono text-[11.5px] text-[#A1A1A1] whitespace-nowrap">
                        {row.workload}
                      </td>
                      <td className="py-2.5 px-3.5 font-mono text-[12px] text-[#F5F5F5] font-medium">
                        {row.metric}
                      </td>
                      <td className="py-2.5 px-3.5 text-[12px] text-[#A1A1A1]">
                        {row.baseline}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11.5px] text-[#737373] leading-relaxed">
              {siteConfig.benchmarks.sourceNote}
            </p>
          </div>

          {/* Notebook-style VPU 2 snippet card */}
          <div className="rounded-2xl border border-[#222222] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#111111] border-b border-[#222222] flex items-center justify-between gap-2">
              <div className="font-mono text-[11.5px] text-[#A1A1A1]">
                In [1]: VPU 2 (HYPERION) — WDDM Shield + MuonQ loop
              </div>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="mint-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#181818] border border-[#262626] hover:bg-[#222222] text-[11.5px] font-medium text-[#F5F5F5]"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#A1A1A1]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 sm:p-5 bg-[#050505] font-mono text-[12px] leading-relaxed text-[#F5F5F5] overflow-x-auto m-0">
              {siteConfig.vpu2Snippet}
            </pre>
          </div>
        </div>
        </section>
      </Reveal>

      {/* 4. Plugins Directory */}
      <Reveal>
        <section id="plugins" className="scroll-mt-20">
        <div className="mint-sheet p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1C1C1C]">
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                Plugins · {siteConfig.plugins.length} Built-in
              </div>
              <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-white leading-tight">
                Focused tooling, right inside the studio.
              </h2>
            </div>
            <div className="font-mono text-[11px] text-[#A1A1A1]">
              + Custom .zip loading (manifest.json)
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {siteConfig.plugins.map((plugin) => {
              const Icon = PLUGIN_ICONS[plugin.icon] || Puzzle;
              return (
                <div
                  key={plugin.id}
                  className="rounded-xl border border-[#222222] bg-[#111111] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#262626] flex items-center justify-center text-[#A1A1A1] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] font-semibold text-white leading-snug">
                          {plugin.name}
                        </div>
                        <div className="font-mono text-[10.5px] text-[#737373]">
                          {plugin.category} · v{plugin.version}
                        </div>
                      </div>
                    </div>
                    <PluginTierPill tier={plugin.tier} />
                  </div>
                  <p className="text-[12.5px] text-[#A1A1A1] leading-relaxed">
                    {plugin.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        </section>
      </Reveal>

      {/* 5. Pricing */}
      <Reveal>
        <PricingSection onSubscribePro={onSubscribePro} />
      </Reveal>

      {/* 6. Download */}
      <Reveal>
        <DownloadSection />
      </Reveal>

      {/* 7. FAQ Accordion */}
      <Reveal>
        <section id="faq" className="scroll-mt-20">
        <div className="mint-sheet p-6 sm:p-10 space-y-6">
          <div className="pb-4 border-b border-[#1C1C1C] space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
              FAQ
            </div>
            <h2 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.03em] text-white">
              Common questions
            </h2>
          </div>

          <div className="divide-y divide-[#1C1C1C]">
            {siteConfig.faqs.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? -1 : idx)}
                    aria-expanded={expanded}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[14px] font-medium text-[#F5F5F5]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#737373] shrink-0 transition-transform duration-150 ${
                        expanded ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p className="pb-4 text-[13.5px] leading-relaxed text-[#A1A1A1] max-w-3xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        </section>
      </Reveal>
    </div>
  );
}

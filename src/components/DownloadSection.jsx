import React, { useState } from "react";
import { Check, Copy, Download, ShieldCheck } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export default function DownloadSection({ headingAs = "h2" }) {
  const Heading = headingAs;
  const [copiedHash, setCopiedHash] = useState(false);
  const [pendingNotice, setPendingNotice] = useState(false);

  const hasDownloadUrl = Boolean(siteConfig.release.downloadUrl?.trim());

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.release.sha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadClick = () => {
    if (hasDownloadUrl) {
      const a = document.createElement("a");
      a.href = siteConfig.release.downloadUrl;
      a.download = siteConfig.release.installerName;
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else {
      setPendingNotice(true);
    }
  };

  return (
    <section id="download" className="scroll-mt-20">
      <div className="mint-sheet p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1C1C1C]">
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
              Download
            </div>
            <Heading className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] text-white leading-tight">
              Get Mint for Windows
            </Heading>
          </div>
          <div className="font-mono text-[11.5px] text-[#A1A1A1]">
            v{siteConfig.release.version} · Released {siteConfig.release.releasedAt}
          </div>
        </div>

        {/* Installer Card */}
        <div className="rounded-2xl border border-[#222222] bg-[#111111] p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[16px] font-semibold text-white">
                  {siteConfig.release.installerName}
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[#181818] border border-[#262626] text-[#A1A1A1]">
                  v{siteConfig.release.version}
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[#181818] border border-[#262626] text-[#A1A1A1]">
                  {siteConfig.release.sizeMb.toFixed(2)} MB
                </span>
              </div>
              <p className="text-[13px] text-[#A1A1A1]">
                Includes the Mint desktop studio, {siteConfig.brand.pythonVersion} runtime, VPU 2
                Free tier, and 5 built-in plugins.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadClick}
              className="mint-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#E5E5E5] text-black text-[13px] font-medium shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download .exe</span>
            </button>
          </div>

          {pendingNotice && !hasDownloadUrl && (
            <div className="rounded-xl border border-[#222222] bg-[#0A0A0A] px-4 py-3 text-[12.5px] text-[#A1A1A1]">
              The direct download mirror is being finalized. Contact{" "}
              <a
                href={`mailto:${siteConfig.brand.supportEmail}`}
                className="font-mono text-white underline underline-offset-2"
              >
                {siteConfig.brand.supportEmail}
              </a>{" "}
              for installer access.
            </div>
          )}

          {/* SHA-256 Checksum */}
          <div className="rounded-xl border border-[#222222] bg-[#0A0A0A] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#737373] mb-0.5">
                SHA-256 Checksum
              </div>
              <div className="font-mono text-[11.5px] text-[#F5F5F5] break-all">
                {siteConfig.release.sha256}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopySha}
              className="mint-press inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#262626] bg-[#141414] hover:bg-[#1E1E1E] text-[12px] font-medium text-[#F5F5F5] shrink-0"
            >
              {copiedHash ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#A1A1A1]" />
                  <span>Copy hash</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* System Requirements */}
        <div id="requirements" className="scroll-mt-24 space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
            System Requirements
          </div>
          <div className="divide-y divide-[#1C1C1C] border-t border-b border-[#1C1C1C]">
            {siteConfig.systemRequirements.map((req) => (
              <div
                key={req.label}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[13px]"
              >
                <span className="font-medium text-[#F5F5F5]">{req.label}</span>
                <span className="text-[#A1A1A1] sm:text-right">{req.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SmartScreen note */}
        <div className="rounded-xl border border-[#222222] bg-[#111111] p-4 flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#A1A1A1] shrink-0 mt-0.5" />
          <div className="space-y-1 text-[12.5px] leading-relaxed text-[#A1A1A1]">
            <div className="font-medium text-white">
              Windows SmartScreen notice for newly released binaries
            </div>
            <p>
              Because v{siteConfig.release.version} is a new independent release without an EV code-signing
              certificate yet, Windows SmartScreen may display an &ldquo;Unknown publisher&rdquo; prompt.
              Verify the installer matches the SHA-256 hash above before running:
            </p>
            <code className="block font-mono text-[11.5px] text-[#F5F5F5] bg-[#0A0A0A] border border-[#222222] rounded-lg px-3 py-1.5 mt-1.5 overflow-x-auto">
              Get-FileHash .\Mint_Setup.exe -Algorithm SHA256
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

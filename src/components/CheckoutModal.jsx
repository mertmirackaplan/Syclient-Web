import React, { useEffect, useState } from "react";
import { Check, Copy, Download, X } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

export default function CheckoutModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.brand.supportEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141413]/25"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="VPU 2 Pro checkout"
    >
      <div className="animate-mint-modal w-full max-w-md rounded-[18px] bg-white border border-[#E5E4DE] shadow-xl p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECEBE6] text-[11px] font-medium text-[#6E6D67] mb-2">
              VPU 2 Pro · ${siteConfig.pricing.proMonthlyUsd} / month
            </div>
            <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#141413]">
              Checkout opening soon
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-[#8C8B85] hover:text-[#141413] hover:bg-[#F2F1EC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[#6E6D67]">
          Pro subscriptions are managed through {siteConfig.pricing.merchantOfRecordName}. The
          checkout link isn&apos;t live yet — you can configure{" "}
          <code className="font-mono text-[12px] text-[#141413] bg-[#F2F1EC] px-1.5 py-0.5 rounded">
            pricing.checkoutUrl
          </code>{" "}
          in <code className="font-mono text-[12px] text-[#141413]">src/data/siteConfig.js</code>.
        </p>

        <div className="rounded-xl bg-[#F4F3EF] border border-[#E5E4DE] px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#8C8B85]">
              Questions / Early Access
            </div>
            <div className="font-mono text-[12.5px] text-[#141413] truncate">
              {siteConfig.brand.supportEmail}
            </div>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="mint-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E5E4DE] text-[12px] text-[#141413] hover:bg-[#ECEBE6] shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#3F7D58]" /> : <Copy className="w-3.5 h-3.5 text-[#6E6D67]" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="mint-press px-3.5 py-2 rounded-full border border-[#E5E4DE] bg-white hover:bg-[#F2F1EC] text-[13px] text-[#141413]"
          >
            Close
          </button>
          <Link
            to="/download"
            onClick={onClose}
            className="mint-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[13px] font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Try VPU 2 Free</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

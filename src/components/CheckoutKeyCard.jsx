import React, { useEffect, useState } from "react";
import { Check, Copy, KeyRound, Loader2 } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export function CheckoutKeyCard() {
  const [state, setState] = useState({ status: "idle", key: "", expiresAt: null });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const params = new URLSearchParams(window.location.search);
    const checkoutId = params.get("checkout_id");
    if (!checkoutId) return undefined;

    const workerUrl = (siteConfig.pricing.licenseWorkerUrl || "").replace(/\/+$/, "");
    let cancelled = false;
    let attempts = 0;
    let timeoutId = null;

    setState({ status: "loading", key: "", expiresAt: null });

    async function poll() {
      try {
        const res = await fetch(
          `${workerUrl}/api/checkout-key?checkout_id=${encodeURIComponent(checkoutId)}`
        );
        const data = await res.json();

        if (!cancelled && res.ok && !data.pending && data.license_key) {
          setState({
            status: "ready",
            key: data.license_key,
            expiresAt: data.expires_at,
          });
          return;
        }
      } catch {
        // Retry on transient network errors
      }

      attempts += 1;
      if (!cancelled && attempts < 15) {
        timeoutId = setTimeout(poll, 2000);
      } else if (!cancelled) {
        setState({ status: "timeout", key: "", expiresAt: null });
      }
    }

    poll();
    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  if (state.status === "idle") return null;

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(state.key);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className={`mint-sheet p-5 sm:p-6 ${
        state.status === "ready" ? "border-[#3F7D58]/40" : "border-[#E5E4DE]"
      }`}
    >
      {state.status === "loading" && (
        <div className="flex items-center gap-3 text-[13.5px] text-[#6E6D67]">
          <Loader2 className="w-4 h-4 text-[#141413] animate-spin shrink-0" />
          <span>
            Payment confirmed — preparing your <strong className="font-medium text-[#141413]">Mint Pro (VPU 2)</strong> license key...
          </span>
        </div>
      )}

      {state.status === "ready" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#3F7D58]/10 border border-[#3F7D58]/25 flex items-center justify-center text-[#3F7D58] shrink-0">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[#141413]">
                Your Mint Pro (VPU 2) License Key Is Ready
              </h2>
              <p className="text-[12px] text-[#6E6D67]">
                {state.expiresAt
                  ? `Renewal / Expires: ${new Date(state.expiresAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}`
                  : "One-time VPU 2 license (perpetual)"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E4DE] bg-[#F4F3EF]/60 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <code className="font-mono text-[14px] sm:text-[15px] font-semibold tracking-wider text-[#141413] break-all">
              {state.key}
            </code>
            <button
              type="button"
              onClick={copyKey}
              className="mint-press inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[12px] font-medium shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy key</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[12.5px] text-[#6E6D67] leading-relaxed">
            Open Mint, go to <strong className="font-medium text-[#141413]">Settings → License</strong>, paste your key, and click activate.
          </p>
        </div>
      )}

      {state.status === "timeout" && (
        <p className="text-[13px] text-[#6E6D67] leading-relaxed">
          Generating your license key is taking a little longer than expected. Refresh this page in a few seconds, or contact{" "}
          <a
            href={`mailto:${siteConfig.brand.supportEmail}`}
            className="font-mono text-[#141413] underline underline-offset-2"
          >
            {siteConfig.brand.supportEmail}
          </a>
          .
        </p>
      )}
    </div>
  );
}

export default CheckoutKeyCard;

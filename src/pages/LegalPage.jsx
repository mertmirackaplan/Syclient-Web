import React from "react";
import { siteConfig } from "../data/siteConfig";
import { Link } from "../lib/router";

const LEGAL_CONTENT = {
  privacy: {
    breadcrumb: "Privacy",
    title: "Privacy Policy",
    updated: "Last updated: December 19, 2026",
    sections: [
      {
        heading: "1. Local-first architecture",
        body: "Mint (by Syclient) is a local Windows desktop application. Your notebooks, Python source code, datasets, checkpoints, and run histories are processed and stored locally on your machine (including inside %LOCALAPPDATA%\\Mint\\). We do not upload your datasets, model weights, or notebook outputs to our servers.",
      },
      {
        heading: "2. Zero training on user data",
        body: "We never collect, inspect, resell, or train machine learning models on your notebooks, datasets, or generated artifacts.",
      },
      {
        heading: "3. License & payment information",
        body: `If you subscribe to VPU 2 Pro, billing and tax handling are processed by ${siteConfig.pricing.merchantOfRecordName}. We only receive the minimal license metadata required to validate your subscription key (such as key status, expiration, and activation binding against your local Machine Hardware ID). We do not store full credit card numbers.`,
      },
      {
        heading: "4. Optional plugins & webhooks",
        body: "If you enable optional integrations such as custom Discord, Slack, or HTTP webhooks in the Run Notifier plugin, notifications are sent directly from your machine to the endpoint you configure.",
      },
      {
        heading: "5. Contact",
        body: `For privacy questions or data deletion requests relating to billing records, contact us at ${siteConfig.brand.supportEmail}.`,
      },
    ],
  },
  terms: {
    breadcrumb: "Terms",
    title: "Terms of Service",
    updated: "Last updated: December 19, 2026",
    sections: [
      {
        heading: "1. License grant",
        body: "Mint (by Syclient) provides a free tier (VPU 2 Free) and an optional paid subscription tier (VPU 2 Pro). A VPU 2 Pro license grants a single-user, single-device, non-exclusive, non-transferable right to use the unlocked Pro features and engine on authorized hardware.",
      },
      {
        heading: "2. Plans, subscriptions & renewal",
        body: `VPU 2 Pro is available as a recurring Monthly subscription ($${siteConfig.pricing.proMonthlyUsd} USD/month), a recurring Annual subscription ($${siteConfig.pricing.proAnnualUsd} USD/year), or a one-time perpetual License ($${siteConfig.pricing.licenseUsd} USD, no renewal), plus applicable taxes calculated by our Merchant of Record. Recurring subscriptions renew automatically until cancelled before the end of the current billing period.`,
      },
      {
        heading: "3. Acceptable use & restrictions",
        body: "You may not redistribute, resell, sublicense, share paid license keys publicly, or reverse-engineer proprietary licensing or engine binaries except where expressly permitted by applicable law.",
      },
      {
        heading: "4. Outputs & user responsibility",
        body: "You retain full ownership of your datasets, notebooks, and model weights trained locally with Mint. You are responsible for complying with applicable laws and upstream model/dataset licenses.",
      },
      {
        heading: "5. Disclaimer of warranties",
        body: "Mint is provided 'as is' without warranty of any kind. Training throughput, thermal behavior, and VRAM usage vary depending on GPU model, drivers, and system configuration. To the maximum extent permitted by law, we are not liable for indirect or consequential damages.",
      },
    ],
  },
  refunds: {
    breadcrumb: "Refunds",
    title: "Refund Policy",
    updated: "Last updated: December 19, 2026",
    sections: [
      {
        heading: "1. Cancel anytime",
        body: "You can cancel your VPU 2 Pro subscription at any time before your next billing date via the billing link provided by your Merchant of Record receipt. After cancellation, you keep Pro access until the end of your current paid period, and then Mint reverts cleanly to VPU 2 Free.",
      },
      {
        heading: "2. Refund window",
        body: `If VPU 2 Pro does not work as expected on your supported Windows RTX system, you may request a refund within ${siteConfig.pricing.refundWindowDays} days of your initial purchase. Renewal charges are non-refundable once the billing period begins unless required by applicable consumer law.`,
      },
      {
        heading: "3. How to request a refund",
        body: `Email ${siteConfig.brand.supportEmail} from the email address used at checkout with your order ID and a brief note describing the issue. Refunds are issued back to the original payment method through the payment processor.`,
      },
      {
        heading: "4. Free tier evaluation",
        body: "Because VPU 2 Free is available indefinitely with no credit card required, we recommend installing and testing Mint on your hardware before upgrading to VPU 2 Pro.",
      },
    ],
  },
};

export default function LegalPage({ type }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;

  return (
    <div className="space-y-6 animate-mint-fade-up">
      <div className="flex items-center gap-1.5 text-[12.5px] px-1">
        <Link to="/" className="text-[#6E6D67] hover:text-[#141413]">
          Mint
        </Link>
        <span className="text-[#C8C6BE]">/</span>
        <span className="font-medium text-[#141413]">{doc.breadcrumb}</span>
      </div>

      <article className="mint-sheet p-6 sm:p-12 max-w-3xl mx-auto space-y-8">
        <header className="pb-6 border-b border-[#E8E7E1] space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8B85]">
            Legal · {siteConfig.brand.name} by {siteConfig.brand.company}
          </div>
          <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#141413] leading-tight">
            {doc.title}
          </h1>
          <p className="font-mono text-[11.5px] text-[#8C8B85]">{doc.updated}</p>
        </header>

        <div className="space-y-6">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-[#141413]">
                {sec.heading}
              </h2>
              <p className="text-[14px] leading-relaxed text-[#6E6D67]">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="pt-6 border-t border-[#E8E7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#6E6D67]">
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/privacy" className={type === "privacy" ? "font-medium text-[#141413]" : "hover:text-[#141413]"}>
              Privacy Policy
            </Link>
            <span className="text-[#C8C6BE]">·</span>
            <Link to="/terms" className={type === "terms" ? "font-medium text-[#141413]" : "hover:text-[#141413]"}>
              Terms of Service
            </Link>
            <span className="text-[#C8C6BE]">·</span>
            <Link to="/refunds" className={type === "refunds" ? "font-medium text-[#141413]" : "hover:text-[#141413]"}>
              Refund Policy
            </Link>
          </div>
          <a
            href={`mailto:${siteConfig.brand.supportEmail}`}
            className="font-mono text-[11.5px] text-[#6E6D67] hover:text-[#141413] transition-colors"
          >
            {siteConfig.brand.supportEmail}
          </a>
        </div>
      </article>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  CreditCard,
  Download,
  FileText,
  HelpCircle,
  Home,
  Puzzle,
  Search,
  Shield,
} from "lucide-react";
import { useRouter } from "../lib/router";
import { documents } from "../data/documents";

const BASE_ITEMS = [
  { group: "Pages", label: "Overview", desc: "Mint desktop studio & interactive preview", to: "/#overview", icon: Home },
  { group: "Pages", label: "VPU 2 Engine & Benchmarks", desc: "HYPERION architecture & verified RTX 3060 scorecard", to: "/#engine", icon: Cpu },
  { group: "Pages", label: "Plugins Directory", desc: "5 built-in tools & custom .zip plugins", to: "/#plugins", icon: Puzzle },
  { group: "Pages", label: "Documents", desc: "Technical reports, articles & setup guides", to: "/docs", icon: BookOpen },
  { group: "Pages", label: "Pricing", desc: "VPU 2 Free vs VPU 2 Pro comparison", to: "/pricing", icon: CreditCard },
  { group: "Pages", label: "Download", desc: "Mint_Setup.exe, SHA-256 checksum & requirements", to: "/download", icon: Download },
  { group: "Pages", label: "FAQ", desc: "Licensing, GPUs, privacy, and cancellations", to: "/#faq", icon: HelpCircle },
  { group: "Legal", label: "Privacy Policy", desc: "Local-first processing & zero data training", to: "/privacy", icon: Shield },
  { group: "Legal", label: "Terms of Service", desc: "License scope & monthly subscription terms", to: "/terms", icon: FileText },
  { group: "Legal", label: "Refund Policy", desc: "Cancellation anytime & refund policy", to: "/refunds", icon: FileText },
];

const ITEMS = [
  ...BASE_ITEMS,
  ...documents.map((doc) => ({
    group: "Docs",
    label: doc.title,
    desc: doc.summary,
    to: `/docs/${doc.slug}`,
    icon: BookOpen,
  })),
];

export default function CommandPalette({ open, onClose }) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        navigate(filtered[activeIndex].to);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, navigate, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/75 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
    >
      <div className="animate-mint-modal w-full max-w-lg rounded-[18px] bg-[#0A0A0A] border border-[#222222] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#1C1C1C]">
          <Search className="w-4 h-4 text-[#737373] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to engine, pricing, download, legal..."
            className="w-full bg-transparent text-[13.5px] text-[#F5F5F5] placeholder:text-[#737373] outline-none"
          />
          <kbd className="font-mono text-[10.5px] text-[#737373] bg-[#141414] border border-[#222222] rounded px-1.5 py-0.5 shrink-0">
            Esc
          </kbd>
        </div>

        <div data-lenis-prevent className="max-h-80 overflow-y-auto p-2 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center text-[13px] text-[#737373]">
              No matching pages or sections.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    navigate(item.to);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    selected ? "bg-[#181818] text-white" : "text-[#F5F5F5] hover:bg-[#141414]"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#A1A1A1] shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium leading-tight">
                        {item.label}
                      </span>
                      <span className="block text-[11.5px] text-[#A1A1A1] truncate">
                        {item.desc}
                      </span>
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[10px] text-[#737373] uppercase">
                      {item.group}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#737373]" />
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

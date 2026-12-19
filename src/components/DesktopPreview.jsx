import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Database,
  FolderInput,
  Hash,
  LayoutTemplate,
  Play,
  Plus,
  Search,
  Terminal,
} from "lucide-react";
import MintLogo from "./MintLogo";
import { siteConfig } from "../data/siteConfig";

const TABS = [
  { id: "home", label: "Home", breadcrumb: "Home" },
  { id: "notebook", label: "Notebook", breadcrumb: "vpu2_350m_qat.ipynb" },
  { id: "datasets", label: "Datasets", breadcrumb: "Datasets" },
  { id: "plugins", label: "Plugins", breadcrumb: "Plugins" },
  { id: "terminal", label: "Terminal", breadcrumb: "Terminal" },
];

const SIMULATED_STEPS = [
  "step= 1 | loss=8.3142 | tok/s=  412.6 | ms=620.4",
  "step= 2 | loss=7.9018 | tok/s=  498.1 | ms=513.9",
  "step= 3 | loss=7.4605 | tok/s=  516.4 | ms=495.7",
  "step= 4 | loss=7.0221 | tok/s=  521.9 | ms=490.5",
  "step= 5 | loss=6.6184 | tok/s=  528.3 | ms=484.6",
];

const SAMPLE_DATASET_ROWS = [
  { id: "001", role: "instruction", tokens: 124, preview: "Explain Q-Pack 1.60 ternary packing in..." },
  { id: "002", role: "instruction", tokens: 96, preview: "Configure WDDM Shield and MuonQ in..." },
  { id: "003", role: "completion", tokens: 218, preview: "WDDM Shield caps reserved VRAM below..." },
  { id: "004", role: "instruction", tokens: 84, preview: "Compare 1M-token streaming vs BF16 KV..." },
];

function TierBadge({ tier }) {
  if (tier === "pro") {
    return (
      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#141413] text-white uppercase tracking-wide">
        Pro
      </span>
    );
  }
  if (tier === "freemium") {
    return (
      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#ECEBE6] text-[#141413] border border-[#E5E4DE] uppercase tracking-wide">
        Freemium
      </span>
    );
  }
  return (
    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#F2F1EC] text-[#6E6D67] border border-[#E5E4DE] uppercase tracking-wide">
      Free
    </span>
  );
}

export default function DesktopPreview({ onOpenPalette }) {
  const [activeTab, setActiveTab] = useState("home");
  const [running, setRunning] = useState(false);
  const [outputLines, setOutputLines] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleRunCell = () => {
    if (running) return;
    setRunning(true);
    setOutputLines([]);
    timerRef.current = setTimeout(() => {
      setOutputLines(SIMULATED_STEPS);
      setRunning(false);
    }, 850);
  };

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <div className="rounded-[16px] border border-[#E5E4DE] bg-[#F4F3EF] overflow-hidden shadow-[0_1px_2px_rgba(20,20,19,0.03)]">
      {/* Mobile / compact tab strip */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto px-3 py-2 border-b border-[#E5E4DE] bg-[#F4F3EF]">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-1 rounded-full text-[12px] whitespace-nowrap transition-colors ${
              activeTab === t.id
                ? "bg-white text-[#141413] font-medium border border-[#E5E4DE]"
                : "text-[#6E6D67] hover:text-[#141413]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex min-h-[430px]">
        {/* Left Sidebar — matches Mint desktop LeftSidebar.jsx */}
        <aside className="hidden md:flex w-[224px] shrink-0 bg-[#F4F3EF] flex-col justify-between p-3 select-none border-r border-[#E5E4DE]">
          <div className="space-y-4">
            <div className="px-1 pt-0.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab("home")}
                className="inline-flex items-center gap-1.5 text-[#8C8B85] hover:text-[#141413] transition-colors"
                aria-label="Mint Home preview"
              >
                <MintLogo className="w-8 h-5" />
              </button>
              <span className="font-mono text-[10px] text-[#8C8B85]">v{siteConfig.release.version}</span>
            </div>

            <button
              type="button"
              onClick={onOpenPalette}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#ECEBE6] hover:bg-[#E4E2DB] border border-[#E5E4DE] text-[12px] text-[#6E6D67]"
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Search...</span>
              </span>
              <span className="font-mono text-[10px] text-[#8C8B85] shrink-0">Ctrl K</span>
            </button>

            <div className="space-y-1">
              <div className="flex items-center justify-between px-2 pb-0.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8C8B85]">
                  Recent
                </span>
                <Plus className="w-3 h-3 text-[#8C8B85]" />
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("notebook")}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${
                  activeTab === "notebook"
                    ? "bg-[#E6E4DD] text-[#141413]"
                    : "text-[#6E6D67] hover:bg-[#ECEBE6]"
                }`}
              >
                <div className="text-[12px] font-medium truncate text-[#141413]">
                  vpu2_350m_qat.ipynb
                </div>
                <div className="text-[10px] text-[#8C8B85]">Just now</div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("datasets")}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-[#6E6D67] hover:bg-[#ECEBE6] transition-colors"
              >
                <div className="text-[12px] truncate">dataset_prep.ipynb</div>
                <div className="text-[10px] text-[#8C8B85]">Yesterday</div>
              </button>
            </div>

            <div className="space-y-0.5">
              <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8C8B85]">
                Workspace
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("home")}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] transition-colors ${
                  activeTab === "home"
                    ? "bg-[#E6E4DD] text-[#141413] font-medium"
                    : "text-[#6E6D67] hover:bg-[#ECEBE6] hover:text-[#141413]"
                }`}
              >
                <Hash className="w-3.5 h-3.5 text-[#8C8B85]" />
                <span>templates</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("datasets")}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] transition-colors ${
                  activeTab === "datasets"
                    ? "bg-[#E6E4DD] text-[#141413] font-medium"
                    : "text-[#6E6D67] hover:bg-[#ECEBE6] hover:text-[#141413]"
                }`}
              >
                <Database className="w-3.5 h-3.5 text-[#8C8B85]" />
                <span>datasets</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("plugins")}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12px] transition-colors ${
                  activeTab === "plugins"
                    ? "bg-[#E6E4DD] text-[#141413] font-medium"
                    : "text-[#6E6D67] hover:bg-[#ECEBE6] hover:text-[#141413]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Hash className="w-3.5 h-3.5 text-[#8C8B85]" />
                  <span>plugins</span>
                </span>
                <span className="font-mono text-[10.5px] text-[#8C8B85]">(4)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("terminal")}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] transition-colors ${
                  activeTab === "terminal"
                    ? "bg-[#E6E4DD] text-[#141413] font-medium"
                    : "text-[#6E6D67] hover:bg-[#ECEBE6] hover:text-[#141413]"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-[#8C8B85]" />
                <span>terminal</span>
              </button>
            </div>
          </div>

          <div className="pt-2.5 mt-3 border-t border-[#E5E4DE] flex items-center gap-2 px-1">
            <span className="w-6 h-6 rounded-full bg-[#141413] text-white font-mono text-[10px] font-semibold flex items-center justify-center shrink-0">
              M
            </span>
            <span className="text-[12px] font-medium text-[#141413] truncate">VPU 2 Free</span>
          </div>
        </aside>

        {/* Right Framed White Canvas */}
        <div className="flex-1 min-w-0 bg-white flex flex-col">
          {/* Top breadcrumb bar */}
          <div className="h-11 px-4 border-b border-[#E8E7E1] flex items-center justify-between gap-3 select-none">
            <div className="flex items-center gap-1.5 text-[12px] min-w-0">
              <ChevronLeft className="w-3.5 h-3.5 text-[#8C8B85]" />
              <ChevronRight className="w-3.5 h-3.5 text-[#C8C6BE]" />
              <button
                type="button"
                onClick={() => setActiveTab("home")}
                className="ml-1 text-[#6E6D67] hover:text-[#141413]"
              >
                Mint
              </button>
              <span className="text-[#C8C6BE]">/</span>
              <span className="font-medium text-[#141413] truncate">{currentTab.breadcrumb}</span>
            </div>

            <div className="hidden sm:flex items-center gap-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] transition-colors ${
                    activeTab === t.id
                      ? "bg-[#F2F1EC] text-[#141413] font-medium"
                      : "text-[#8C8B85] hover:text-[#141413]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active preview content */}
          <div className="flex-1 p-5 sm:p-8 overflow-auto">
            {activeTab === "home" && (
              <div className="max-w-lg mx-auto py-2 animate-mint-fade-up">
                <div className="pb-5 border-b border-[#E8E7E1] space-y-2">
                  <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[#141413]">
                    Welcome to Mint
                  </h3>
                  <p className="text-[13px] text-[#6E6D67]">
                    Local model training, notebooks, datasets, and plugins — running quietly on{" "}
                    <span className="text-[#141413] font-medium">RTX 3060</span>.
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F4F3EF] border border-[#E5E4DE] text-[11px] text-[#141413]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3F7D58]" />
                      Idle
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F4F3EF] border border-[#E5E4DE] text-[11px] text-[#6E6D67]">
                      WDDM Shield Active
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E5E4DE] text-[11px] font-medium text-[#141413]">
                      VPU 2 Free
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-0.5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#8C8B85] px-2 pb-1.5">
                    Get Started
                  </div>
                  {[
                    { icon: Plus, title: "New notebook", desc: "Start with a clean Python cell and notes", tag: "Ctrl+N", tab: "notebook" },
                    { icon: FolderInput, title: "Inspect dataset", desc: "Open .jsonl, .txt, .csv, .json, or .parquet", tag: "Ctrl+O", tab: "datasets" },
                    { icon: LayoutTemplate, title: "Browse plugins", desc: "5 built-in tools + .zip custom plugins", tag: "(4)", tab: "plugins" },
                    { icon: Terminal, title: "Open terminal", desc: "PowerShell bound to Python 3.14.7", tag: "Ctrl+`", tab: "terminal" },
                  ].map((row) => {
                    const Icon = row.icon;
                    return (
                      <button
                        key={row.title}
                        type="button"
                        onClick={() => setActiveTab(row.tab)}
                        className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl hover:bg-[#F4F3EF]/80 transition-colors text-left group"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-[#F4F3EF] border border-[#E5E4DE] flex items-center justify-center text-[#6E6D67] group-hover:bg-[#141413] group-hover:text-white group-hover:border-[#141413] transition-colors shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-medium text-[#141413] leading-tight">
                              {row.title}
                            </span>
                            <span className="block text-[11.5px] text-[#6E6D67] truncate">
                              {row.desc}
                            </span>
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono text-[10.5px] text-[#8C8B85]">{row.tag}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#8C8B85] group-hover:text-[#141413]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "notebook" && (
              <div className="space-y-3 animate-mint-fade-up">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[11.5px] font-mono text-[#8C8B85]">In [1]: Python 3.14.7 · RTX 3060</div>
                  <button
                    type="button"
                    onClick={handleRunCell}
                    disabled={running}
                    className="mint-press inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[11.5px] font-medium disabled:opacity-50"
                  >
                    {running ? (
                      <img
                        src="/logo-loading-sweep-transparent.gif"
                        alt=""
                        className="w-4 h-3 object-contain invert"
                      />
                    ) : (
                      <Play className="w-3 h-3 fill-current" />
                    )}
                    <span>{running ? "Running..." : "Run cell"}</span>
                  </button>
                </div>

                <div className="rounded-xl border border-[#E5E4DE] bg-[#F4F3EF]/60 p-4 overflow-x-auto">
                  <pre className="font-mono text-[12px] leading-relaxed text-[#141413] m-0">
{`from vpu2 import configure_wddm_allocator, VPU2Config, VPU2Engine, MuonQOptimizer

configure_wddm_allocator()
engine = VPU2Engine(model, config=VPU2Config())
optimizer = MuonQOptimizer(model.parameters(), lr=3e-4)

# Interactive demo output (click Run cell)
for step in range(1, 6):
    loss = engine.step_loss(batch)`}
                  </pre>
                </div>

                <div className="rounded-xl border border-[#E5E4DE] bg-white px-4 py-3 min-h-[120px]">
                  {running ? (
                    <div className="flex items-center gap-2.5 text-[12px] text-[#6E6D67] py-4">
                      <img
                        src="/logo-loading-sweep-transparent.gif"
                        alt="Running simulation"
                        className="w-10 h-6 object-contain"
                      />
                      <span>Executing cell preview (simulated output)...</span>
                    </div>
                  ) : outputLines.length > 0 ? (
                    <pre className="font-mono text-[11.5px] leading-relaxed text-[#141413] m-0">
                      {outputLines.join("\n")}
                    </pre>
                  ) : (
                    <div className="text-[12px] text-[#8C8B85] py-4">
                      Click <span className="font-medium text-[#141413]">Run cell</span> to preview a sample VPU 2 log stream (illustrative UI demo, not a live GPU run).
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "datasets" && (
              <div className="space-y-4 animate-mint-fade-up">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8E7E1]">
                  <div>
                    <div className="text-[14px] font-semibold text-[#141413]">corpus_clean.jsonl</div>
                    <div className="text-[11.5px] text-[#6E6D67]">
                      In-memory Dataset Inspector preview · 4 sample rows shown
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-[#F2F1EC] border border-[#E5E4DE] text-[#141413]">
                      JSONL
                    </span>
                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-[#F2F1EC] border border-[#E5E4DE] text-[#6E6D67]">
                      WDDM OK
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-[#E5E4DE]">
                  <table className="w-full text-left border-collapse text-[12px]">
                    <thead>
                      <tr className="bg-[#F4F3EF] border-b border-[#E5E4DE] text-[10.5px] uppercase tracking-wider text-[#6E6D67]">
                        <th className="py-2 px-3 font-semibold">ID</th>
                        <th className="py-2 px-3 font-semibold">Field</th>
                        <th className="py-2 px-3 font-semibold">Tokens</th>
                        <th className="py-2 px-3 font-semibold">Preview</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8E7E1]">
                      {SAMPLE_DATASET_ROWS.map((row) => (
                        <tr key={row.id} className="hover:bg-[#F4F3EF]/50">
                          <td className="py-2 px-3 font-mono text-[#8C8B85]">{row.id}</td>
                          <td className="py-2 px-3 font-mono text-[#141413]">{row.role}</td>
                          <td className="py-2 px-3 font-mono text-[#6E6D67]">{row.tokens}</td>
                          <td className="py-2 px-3 text-[#6E6D67] truncate max-w-[240px]">
                            {row.preview}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[#6E6D67]">
                    <span>Estimated WDDM VRAM budget (illustrative)</span>
                    <span className="font-mono text-[#141413]">2.8 GB / 5.5 GB ceiling</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#ECEBE6] overflow-hidden">
                    <div className="h-full w-[51%] rounded-full bg-[#141413]" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "plugins" && (
              <div className="space-y-2 animate-mint-fade-up">
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E7E1]">
                  <span className="text-[13.5px] font-semibold text-[#141413]">
                    Built-in Plugins ({siteConfig.plugins.length})
                  </span>
                  <span className="font-mono text-[10.5px] text-[#8C8B85]">manifest.json</span>
                </div>
                <div className="divide-y divide-[#E8E7E1]">
                  {siteConfig.plugins.map((plugin) => (
                    <div key={plugin.id} className="py-2.5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-medium text-[#141413]">
                            {plugin.name}
                          </span>
                          <span className="font-mono text-[10px] text-[#8C8B85]">
                            v{plugin.version}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-[#6E6D67] leading-snug mt-0.5">
                          {plugin.description}
                        </p>
                      </div>
                      <TierBadge tier={plugin.tier} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "terminal" && (
              <div className="rounded-xl border border-[#E5E4DE] bg-[#F4F3EF]/60 p-4 font-mono text-[12px] leading-relaxed text-[#141413] animate-mint-fade-up overflow-x-auto">
                <div className="text-[#8C8B85] mb-2">Windows PowerShell — bound to Mint runtime</div>
                <pre className="m-0">
{`PS C:\\Mint\\workspace> python --version
Python 3.14.7

PS C:\\Mint\\workspace> python -c "import torch, vpu2; print(torch.cuda.get_device_name(0))"
NVIDIA GeForce RTX 3060

PS C:\\Mint\\workspace> python -m mint.cli info
Engine       : VPU 2 (HYPERION)
WDDM Ceiling : 5500 MB (8192 MB physical)
Runtime      : Zero-MSVC NVRTC + Vulkan 1.3 BDA`}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

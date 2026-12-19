/**
 * Centralized Mint website configuration (single source of truth).
 * Update the launch constants below once before deploying — vite.config.js
 * automatically reads SITE_URL, version, and proMonthlyUsd to populate
 * index.html meta/OG/JSON-LD tags, robots.txt, and sitemap.xml.
 * Override SITE_URL at build time with the VITE_SITE_URL environment variable.
 *
 * Structured cleanly so a future Turkish (tr) locale dictionary can sit alongside `en`.
 */

export const SITE_URL = (
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  "https://syclientlabs.com"
).replace(/\/+$/, "");

export const CHECKOUT_URLS = {
  monthly: "https://buy.polar.sh/polar_cl_LhIfvz5KHWU6n2hwucHhDkepXBL8lW4BpEy3p2KZNG8",
  annual: "https://buy.polar.sh/polar_cl_QbGMy5ouAmA9o1PWka7MEYtsrA1iFPR7aUnli4K2N3Z",
  license: "https://buy.polar.sh/polar_cl_0Rt3uUARgNxMPXqAJX9c9bqttiyGlnrgRQy5j3xyG0h",
};

export const CUSTOMER_PORTAL_URL = "https://polar.sh/syclient-labs/portal";

// TODO: Host Mint_Setup.exe on Cloudflare R2 / GitHub Releases / CDN and paste the HTTPS URL here
export const DOWNLOAD_URL = "";

export const SUPPORT_EMAIL = "support@syclientlabs.com";

export const LICENSE_WORKER_URL = "https://mint-license-worker.kaplanmirac-mert.workers.dev";

// Updated automatically by: python scripts/sync_release_meta.py
export const SHA256 = "347C235E635946BD8A5E6AD2CDDF3CC2ACCB09DABA13B2CF0C5CDD52465E21CF";

export const siteConfig = {
  brand: {
    name: "Mint",
    company: "Syclient",
    studio: "Syclient",
    tagline: "Local AI Training Studio",
    pythonVersion: "Python 3.14.7",
    engineName: "VPU 2",
    engineCodename: "HYPERION",
    domain: SITE_URL,
    supportEmail: SUPPORT_EMAIL,
  },

  release: {
    version: "1.0.0",
    installerName: "Mint_Setup.exe",
    sizeMb: 274.75,
    sha256: SHA256,
    downloadUrl: DOWNLOAD_URL,
    releasedAt: "2026-12-19",
    notes:
      "Initial v1.0 release with VPU 2 (HYPERION) engine, WDDM Shield, local notebooks, Dataset Inspector, integrated PowerShell terminal, and 5 built-in plugins.",
  },

  pricing: {
    proMonthlyUsd: 9,
    billingLabel: "/ month",
    proAnnualUsd: 49,
    annualBillingLabel: "/ year",
    licenseUsd: 70,
    licenseBillingLabel: "one-time",
    checkoutUrls: CHECKOUT_URLS,
    customerPortalUrl: CUSTOMER_PORTAL_URL,
    // TODO: Adjust refund window (days) to match your store policy
    refundWindowDays: 14,
    merchantOfRecordName: "Polar",
    licenseWorkerUrl: LICENSE_WORKER_URL,
    comparisonRows: [
      {
        label: "Engine & Kernels",
        free: "Standard AdamW & CE",
        pro: "MuonQ + NVRTC Fused (~3x)",
      },
      {
        label: "VRAM & WDDM Shield",
        free: "2.0 GB Cap",
        pro: "Full WDDM Shield (<= 5.5 GiB) + Q-Checkpointing",
      },
      {
        label: "Model Presets",
        free: "mint-mini",
        pro: "mint-350m / mint-1b",
      },
      {
        label: "Max Batch Size",
        free: "1,024 tokens/batch",
        pro: "Unrestricted",
      },
      {
        label: "Local Datasets",
        free: "Dataset Inspector preview",
        pro: "Full local training + notebook generator (.jsonl, .txt, .csv, .json, .parquet)",
      },
      {
        label: "Export",
        free: ".ipynb / .py notebooks",
        pro: ".mint / .safetensors weights + JSON/CSV telemetry",
      },
      {
        label: "Plugins",
        free: "Free & Freemium plugins",
        pro: "All built-in Pro plugins + webhooks + .zip custom plugins",
      },
    ],
  },

  capabilities: [
    {
      id: "engine",
      icon: "cpu",
      title: "VPU 2 Compute Engine",
      desc: "HYPERION memory engine with MuonQ, Q-Checkpointing, and fused NVRTC kernels for consumer NVIDIA RTX GPUs",
      tag: "VPU 2",
      href: "/#engine",
    },
    {
      id: "wddm",
      icon: "shield",
      title: "WDDM Memory Shielding",
      desc: "Predictable <= 5.5 GiB VRAM bounds so Windows 10/11 stays responsive during runs",
      tag: "5,500 MB",
      href: "/#engine",
    },
    {
      id: "notebooks",
      icon: "terminal",
      title: "Local Notebooks & Terminal",
      desc: "Clean Python cell workspace with integrated PowerShell bound to Mint's runtime",
      tag: "Python 3.14.7",
      href: "/#overview",
    },
    {
      id: "datasets",
      icon: "database",
      title: "Dataset Inspector",
      desc: "In-memory preview, schema detection, token counts, and VRAM estimates before training",
      tag: ".jsonl / .parquet",
      href: "/#plugins",
    },
    {
      id: "plugins",
      icon: "puzzle",
      title: "Extensible Plugin Hub",
      desc: "5 built-in tools plus custom .zip plugin loading with declarative manifest.json",
      tag: "5 built-in",
      href: "/#plugins",
    },
    {
      id: "offline",
      icon: "lock",
      title: "Offline-First & Private",
      desc: "Notebooks, datasets, checkpoints, and telemetry remain strictly local on your machine",
      tag: "100% local",
      href: "/privacy",
    },
  ],

  workflowComparison: [
    {
      aspect: "Environment setup",
      standard: "Manual Conda/venv juggling, CUDA mismatch errors, Visual Studio build tools",
      mint: "Zero-MSVC standalone installer with bundled Python 3.14.7 & NVRTC runtime",
    },
    {
      aspect: "Windows GPU stability",
      standard: "Unbounded PyTorch allocations stall DWM/Windows UI or trigger OOM crashes",
      mint: "WDDM Shield enforces a predictable <= 5.5 GiB ceiling on 8 GB RTX GPUs",
    },
    {
      aspect: "1B+ model memory",
      standard: "FP32-Master AdamW requires ~22,731 MB VRAM for 1.32B parameters",
      mint: "mint-1b fits inside 8 GB VRAM (1,195.79 MB peak @ T=512, 1,448.92 MB @ T=1024)",
    },
    {
      aspect: "Long-context state",
      standard: "Dense BF16 KV cache grows linearly (24–56 GB at 1M tokens)",
      mint: "1,048,576 tokens live at 80.08 MB alloc / 327.96 MB peak with 0.00 MB drift",
    },
    {
      aspect: "Workspace tooling",
      standard: "Separate browser Jupyter tab, CLI scripts, and ad-hoc CSV logs",
      mint: "Unified desktop studio with notebooks, Dataset Inspector, plugins, and PowerShell",
    },
  ],

  benchmarks: {
    hardwareLabel: "NVIDIA GeForce RTX 3060 (8 GB, SM 8.6)",
    stackLabel: "Zero-MSVC NVRTC · Vulkan 1.3 BDA · WDDM Shield <= 5.5 GiB",
    sourceNote:
      "Verified directly from RTX 3060 8 GB technical report telemetry (docs/paper/REPORT.md). Results vary by GPU SKU, driver, and thermal headroom.",
    highlights: [
      {
        metric: "1,219.27 GB/s",
        label: "Q-Pack 1.60 NVRTC",
        detail: "6.59x vs cuBLAS BF16 on 8192x8192, B=1 (0.1101 ms)",
      },
      {
        metric: "80.08 MB",
        label: "1M-token streaming alloc",
        detail: "327.96 MB peak VRAM, 0.00 MB drift vs 24–56 GB BF16 KV",
      },
      {
        metric: "1,195.79 MB",
        label: "1.32B zero-offload train",
        detail: "mint-1b at T=512 vs ~22,731 MB FP32-Master AdamW",
      },
      {
        metric: "356.3 tok/s",
        label: "1-launch MegaKernel (350M)",
        detail: "2.807 ms/tok, 206.8 tok/s on 1.3B, 1 host launch",
      },
    ],
    scorecardRows: [
      {
        pillar: "Q-Pack 1.60 NVRTC",
        workload: "8192x8192, B=1",
        metric: "1,219.27 GB/s (0.1101 ms)",
        baseline: "6.59x vs cuBLAS BF16 (184.95 GB/s)",
      },
      {
        pillar: "Zero-CUDA Vulkan 1.3",
        workload: "4096x11008, B=1",
        metric: "589.92 GB/s (0.1529 ms)",
        baseline: "2.94x vs cuBLAS BF16, 19.80x vs CPU",
      },
      {
        pillar: "1M-Context Streaming",
        workload: "1,048,576 tokens",
        metric: "80.08 MB alloc / 327.96 MB peak",
        baseline: "0.00 MB drift vs 24–56 GB BF16 KV",
      },
      {
        pillar: "Zero-Offload 1.32B Train",
        workload: "mint-1b, T=512",
        metric: "1,195.79 MB peak (1,448.92 MB @ T=1024)",
        baseline: "Fits 8 GB vs ~22,731 MB FP32 AdamW",
      },
      {
        pillar: "ECO Low-LR Rescue",
        workload: "INT8 block feedback",
        metric: "97.63% loss drop (MINT ECO-INT8)",
        baseline: "18.81% (Naive INT8 RTN)",
      },
      {
        pillar: "1-Launch MegaKernel",
        workload: "24L-350M / 24L-1.3B",
        metric: "356.3 tok/s / 206.8 tok/s",
        baseline: "15.51x / 8.45x vs Dense BF16",
      },
    ],
  },

  vpu2Snippet: `import torch
from vpu2 import (
    configure_wddm_allocator,
    VPU2Config,
    VPU2Engine,
    MuonQOptimizer,
)

# 1. Enforce Windows WDDM VRAM shield (<= 5.5 GiB ceiling)
configure_wddm_allocator()

# 2. Initialize VPU 2 (HYPERION) engine on your model
cfg = VPU2Config()
engine = VPU2Engine(model, config=cfg)

# 3. Train with compact MuonQ optimizer
optimizer = MuonQOptimizer(model.parameters(), lr=3e-4)

for step in range(1, 21):
    x = torch.randint(0, vocab_size, (2, 128), device="cuda")
    optimizer.zero_grad(set_to_none=True)
    loss = engine.step_loss(x)
    loss.backward()
    optimizer.step()
    print(f"step={step:2d} | loss={loss.item():.4f}")`,

  // Extracted directly from mint_server/plugins/*/manifest.json
  plugins: [
    {
      id: "gpu-benchmark",
      name: "GPU Benchmark & Share Card",
      version: "1.0.0",
      category: "Performance",
      tier: "free",
      defaultEnabled: true,
      icon: "gauge",
      description:
        "Runs a fast deterministic VPU 2 micro-benchmark on your active GPU and renders a downloadable Mint share card.",
      tags: ["benchmark", "gpu", "vpu2", "share"],
    },
    {
      id: "tensor-profiler",
      name: "Live Tensor & VRAM Profiler",
      version: "1.0.0",
      category: "Diagnostics",
      tier: "free",
      defaultEnabled: true,
      icon: "layers",
      description:
        "Inspects live PyTorch tensors and nn.Modules inside the active Jupyter kernel and clears unused CUDA cache on demand.",
      tags: ["vram", "tensors", "cuda"],
    },
    {
      id: "run-notifier",
      name: "Run Notifier & Webhooks",
      version: "1.0.0",
      category: "Automation",
      tier: "freemium",
      defaultEnabled: true,
      icon: "bell",
      description:
        "Sends native Windows toast alerts (Free) and custom Discord/Slack/HTTP webhooks (Pro) on run completion, target loss, or error.",
      tags: ["alerts", "toast", "webhook"],
    },
    {
      id: "run-tracker",
      name: "Run History & Checkpoints",
      version: "1.0.0",
      category: "Experiments",
      tier: "freemium",
      defaultEnabled: true,
      icon: "history",
      description:
        "Tracks completed training runs in %LOCALAPPDATA%\\Mint\\ with sortable metrics, side-by-side comparison, and Pro JSON/CSV export.",
      tags: ["runs", "history", "compare"],
    },
    {
      id: "data-converter",
      name: "Dataset Converter & Cleaner",
      version: "1.0.0",
      category: "Data",
      tier: "pro",
      defaultEnabled: false,
      icon: "arrow-left-right",
      description:
        "Converts local datasets between CSV, JSON, JSONL, TXT, and Parquet with deduplication, empty-row pruning, and column renaming.",
      tags: ["dataset", "parquet", "jsonl"],
    },
  ],

  systemRequirements: [
    { label: "Operating System", value: "Windows 10 / 11 (64-bit)" },
    { label: "GPU", value: "NVIDIA RTX GPU (CUDA-capable; 8 GB VRAM recommended for 350M–1B)" },
    { label: "Runtime", value: "Python 3.14.7 & PyTorch CUDA bundled inside Mint" },
    { label: "Disk Space", value: "~275 MB installer (~2.5 GB+ recommended with models & datasets)" },
    { label: "Compiler Tools", value: "None required (Zero-MSVC NVRTC runtime)" },
  ],

  faqs: [
    {
      q: "Do my notebooks or datasets ever leave my PC?",
      a: "No. Mint runs completely locally on your Windows machine. Notebooks, datasets, checkpoints, and run histories stay inside your local workspace and %LOCALAPPDATA%\\Mint\\. There is no cloud training queue and we never train on your data.",
    },
    {
      q: "What GPUs are supported?",
      a: "Mint is designed and verified on consumer NVIDIA RTX GPUs with CUDA support (benchmarked extensively on an RTX 3060 8 GB SM 8.6 under Windows 11 WDDM). A CPU fallback is available for notebook editing and lightweight checks.",
    },
    {
      q: "How does the monthly VPU 2 Pro license key work?",
      a: "When you subscribe to VPU 2 Pro, you receive a single-user license key. Paste it inside Mint under Settings & License alongside your Machine Hardware ID (HWID) to unlock the full VPU 2 Pro engine, larger presets, local dataset training, weight export, and Pro plugins.",
    },
    {
      q: "Can I cancel my Pro subscription anytime?",
      a: "Yes. You can cancel your subscription at any time through your billing portal link before the next renewal date. You will keep Pro access through the end of your current billing period, and after that Mint simply reverts cleanly to VPU 2 Free.",
    },
    {
      q: "How is Mint different from CLI fine-tuning scripts?",
      a: "CLI scripts leave you managing Python environments, CUDA toolkits, OOM crashes, and separate log viewers. Mint packages a quiet desktop studio, WDDM VRAM shielding, live notebook execution, Dataset Inspector, plugin tooling, and an integrated PowerShell terminal bound to the same runtime.",
    },
    {
      q: "What happens if I stay on VPU 2 Free?",
      a: "VPU 2 Free is free forever with no time limit. You get the full desktop studio, notebook and code import (.ipynb, .py), Dataset Inspector preview, PowerShell terminal, free plugins, native Windows toast alerts, and the mint-mini sandbox with a 2.0 GB VRAM cap.",
    },
  ],
};

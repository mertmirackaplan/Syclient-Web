/**
 * Mint Documents Hub — Articles, Technical Reports, and Guides.
 *
 * How to publish a new article:
 * 1. Append an object to `documents` below with a unique `slug`.
 * 2. Add `/docs/<slug>` to ROUTES in `vite.config.js` so sitemap.xml includes it.
 * 3. Run `npm run build`.
 */

export const DOCUMENT_CATEGORIES = ["All", "Research", "Architecture", "Guide"];

export const documents = [
  {
    slug: "mint-v1-rtx3060-technical-report",
    title: "Syclient MINT v1.0 — Executive Technical Report (RTX 3060 8 GB)",
    category: "Research",
    date: "2026-12-19",
    readTime: "6 min read",
    summary:
      "Verified hardware telemetry for Q-Pack 1.60 NVRTC, Zero-CUDA Vulkan 1.3 BDA, 1M-token streaming, and zero-offload 1.32B training inside 8 GB VRAM.",
    tags: ["rtx-3060", "benchmarks", "vpu2", "nvrtc", "vulkan"],
    sections: [
      {
        heading: "Hardware & Evaluation Scope",
        paragraphs: [
          "All headline figures below were recorded directly on a single consumer NVIDIA GeForce RTX 3060 (SM 8.6, 8.0 GB VRAM, 1.50 MB L2 cache, Vulkan 1.4.351) running Windows with WDDM memory shielding.",
          "Zero Visual Studio (MSVC) compiler tools were required: CUDA C kernels are compiled in memory via NVRTC and SPIR-V 1.5 compute shaders are emitted directly in pure Python.",
        ],
      },
      {
        heading: "Headline Verified Metrics",
        bullets: [
          "Q-Pack 1.60 NVRTC (8192x8192, B=1): 1,219.27 GB/s BF16-equivalent effective bandwidth (0.1101 ms) — 6.59x vs cuBLAS BF16 (184.95 GB/s).",
          "Zero-CUDA Vulkan 1.3 BDA (4096x11008, B=1): 589.92 GB/s (0.1529 ms) — 2.94x vs cuBLAS BF16 and 19.80x vs CPU.",
          "1M-Context Streaming (1,048,576 tokens): 80.08 MB allocated / 327.96 MB peak VRAM with 0.00 MB drift (60.0 °C peak, 93.0 W mean) vs 24–56 GB BF16 KV cache.",
          "Zero-Offload 1.319B Training (mint-1b): 1,195.79 MB peak at T=512 (1,448.92 MB at T=1024) vs ~22,731 MB FP32-Master AdamW.",
          "ECO Low-LR Rescue: 97.63% loss drop (MINT ECO-INT8) vs 18.81% (Naive INT8 RTN).",
          "Single-Launch MegaKernel Decode: 356.3 tok/s (24L-350M, 2.807 ms) and 206.8 tok/s (24L-1.3B, 4.836 ms), 1 host launch per token.",
        ],
      },
      {
        heading: "Reproducibility & Notes",
        paragraphs: [
          "Absolute throughput and VRAM headroom depend on GPU SKU, NVIDIA driver version, ambient thermals, and concurrent Windows desktop applications. Source telemetry is maintained in the repository technical report (docs/paper/REPORT.md).",
        ],
      },
    ],
  },
  {
    slug: "vpu2-hyperion-architecture",
    title: "VPU 2 (HYPERION): WDDM Memory Shielding, MuonQ & Q-Checkpointing",
    category: "Architecture",
    date: "2026-12-19",
    readTime: "5 min read",
    summary:
      "Inside the ultra-compact memory engine powering Mint v1.0: keeping 8 GB consumer GPUs stable under Windows WDDM without offloading to CPU RAM.",
    tags: ["vpu2", "hyperion", "wddm", "muonq", "qckpt"],
    sections: [
      {
        heading: "Why Windows WDDM Breaks Naive Training Loops",
        paragraphs: [
          "On Windows 10 and 11, the GPU is shared with Desktop Window Manager (DWM), browsers, and display compositing. Unbounded PyTorch allocations push VRAM past physical capacity, triggering silent paging to system RAM or driver resets.",
          "VPU 2 (HYPERION) addresses this directly through WDDM Shield: a configurable allocator policy, a static scratch workspace, and a watchdog that keeps reserved memory under a predictable <= 5.5 GiB ceiling on 8 GB cards.",
        ],
      },
      {
        heading: "Core Modules in VPU 2",
        bullets: [
          "wddm_shield.py — WDDM allocator configuration, StaticScratchWorkspace, VPU2FusedLinearCrossEntropy, and WDDMWatchdog.",
          "muonq.py — Compact MuonQOptimizer and Factored8BitAdamW with 4-bit streaming accumulation.",
          "qckpt.py — INT8 activation compression (INT8ActivationCompressor) and selective sublayer recomputation for RMSNorm and SwiGLU FFN.",
          "int8_linear.py & sparse_24.py — INT8 linear training layers and optional 2:4 structured sparsity controllers.",
          "cuda_graphs.py & rewy_delta.py — Per-layer CUDA Graph capture and ReWY chunkwise DeltaNet scans.",
        ],
      },
      {
        heading: "Minimal Python Entrypoint",
        code: `from vpu2 import configure_wddm_allocator, VPU2Config, VPU2Engine, MuonQOptimizer

configure_wddm_allocator()
engine = VPU2Engine(model, config=VPU2Config())
optimizer = MuonQOptimizer(model.parameters(), lr=3e-4)`,
      },
    ],
  },
  {
    slug: "getting-started-mint-windows",
    title: "Getting Started with Mint on Windows & RTX",
    category: "Guide",
    date: "2026-12-19",
    readTime: "4 min read",
    summary:
      "Install Mint_Setup.exe, verify the SHA-256 checksum, inspect your first local dataset, and run a notebook cell inside Mint's bundled Python 3.14.7 runtime.",
    tags: ["setup", "windows", "sha256", "quickstart"],
    sections: [
      {
        heading: "1. Download & Verify the Installer",
        paragraphs: [
          "Grab Mint_Setup.exe from the Download page. Because v1.0 is a newly released independent binary, Windows SmartScreen may display an Unknown publisher prompt. Confirm the file digest in PowerShell before running:",
        ],
        code: `Get-FileHash .\\Mint_Setup.exe -Algorithm SHA256`,
      },
      {
        heading: "2. Launch Your First Local Notebook",
        paragraphs: [
          "Mint bundles Python 3.14.7, PyTorch CUDA, and the VPU 2 Free runtime out of the box—no Conda environments or MSVC build tools required. Press Ctrl+N to create a notebook, or Ctrl+O to import an existing .ipynb or .py file.",
        ],
        bullets: [
          "Use Ctrl+K anywhere in the studio to jump between notebooks, templates, datasets, and plugins.",
          "Open the integrated PowerShell terminal with Ctrl+` to inspect packages bound to Mint's runtime.",
          "Preview .jsonl, .txt, .csv, .json, and .parquet files in-memory with Dataset Inspector before allocating VRAM.",
        ],
      },
      {
        heading: "3. Upgrading to VPU 2 Pro",
        paragraphs: [
          "VPU 2 Free stays free forever with the mint-mini sandbox and a 2.0 GB VRAM cap. When you are ready for mint-350m / mint-1b presets, unrestricted WDDM headroom, local dataset training, weight export, and Pro plugins, open Settings & License inside Mint and activate your single-user key alongside your Machine Hardware ID (HWID).",
        ],
      },
    ],
  },
];

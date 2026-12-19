import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { RouterProvider, useRouter } from "./lib/router";
import { siteConfig } from "./data/siteConfig";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import CheckoutModal from "./components/CheckoutModal";
import HomePage from "./pages/HomePage";
import PricingPage from "./pages/PricingPage";
import DownloadPage from "./pages/DownloadPage";
import LegalPage from "./pages/LegalPage";
import DocumentsPage from "./pages/DocumentsPage";

function AppShell() {
  const { path } = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    window.__mintLenis = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__mintLenis === lenis) {
        delete window.__mintLenis;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paletteOpen || checkoutOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paletteOpen, checkoutOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSubscribePro = useCallback((plan = "monthly") => {
    const urls = siteConfig.pricing.checkoutUrls || {};
    const url = (urls[plan] || urls.monthly || "").trim();
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setCheckoutOpen(true);
    }
  }, []);

  const renderPage = () => {
    if (path === "/docs") {
      return <DocumentsPage />;
    }
    if (path.startsWith("/docs/")) {
      const slug = path.slice("/docs/".length);
      return <DocumentsPage slug={slug} />;
    }
    switch (path) {
      case "/pricing":
        return <PricingPage onSubscribePro={handleSubscribePro} />;
      case "/download":
        return <DownloadPage />;
      case "/privacy":
        return <LegalPage type="privacy" />;
      case "/terms":
        return <LegalPage type="terms" />;
      case "/refunds":
        return <LegalPage type="refunds" />;
      default:
        return (
          <HomePage
            onOpenPalette={() => setPaletteOpen(true)}
            onSubscribePro={handleSubscribePro}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#141413]">
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 pb-10">
        {renderPage()}
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

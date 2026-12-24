import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export const BASE_PATH = "/mint";

const RouterContext = createContext({
  path: "/",
  basePath: BASE_PATH,
  navigate: () => {},
});

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

function stripBasePath(pathname) {
  const normalized = normalizePath(pathname);
  if (normalized === BASE_PATH) return "/";
  if (normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized.slice(BASE_PATH.length) || "/";
  }
  return normalized;
}

export function withBasePath(to) {
  if (!to) return BASE_PATH;
  if (to.startsWith("http://") || to.startsWith("https://") || to.startsWith("mailto:")) {
    return to;
  }
  const [rawPath, rawHash] = to.split("#");
  const hash = rawHash ? `#${rawHash}` : "";
  const internalPath = stripBasePath(rawPath || "/");
  const fullPath = internalPath === "/" ? BASE_PATH : `${BASE_PATH}${internalPath}`;
  return `${fullPath}${hash}`;
}

function isInsideBasePath(pathname) {
  const normalized = normalizePath(pathname);
  return normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`);
}

function scrollToHash(hash) {
  const lenis = typeof window !== "undefined" ? window.__mintLenis : null;
  if (!hash) {
    if (lenis) {
      lenis.scrollTo(0, { immediate: false });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }
  const id = hash.replace(/^#/, "");
  const attempt = () => {
    const el = document.getElementById(id);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -72 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return true;
    }
    return false;
  };
  if (!attempt()) {
    requestAnimationFrame(() => {
      setTimeout(attempt, 40);
    });
  }
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => stripBasePath(window.location.pathname));

  useEffect(() => {
    const syncOrRedirect = () => {
      const { pathname, search, hash } = window.location;
      if (!isInsideBasePath(pathname)) {
        const internal = normalizePath(pathname);
        const target = internal === "/" ? BASE_PATH : `${BASE_PATH}${internal}`;
        window.history.replaceState({}, "", `${target}${search}${hash}`);
        setPath(internal);
        return;
      }
      setPath(stripBasePath(pathname));
    };

    syncOrRedirect();

    const onPopState = () => {
      syncOrRedirect();
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      } else {
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (!to) return;
    if (to.startsWith("http://") || to.startsWith("https://") || to.startsWith("mailto:")) {
      window.open(to, "_blank", "noopener,noreferrer");
      return;
    }

    const [rawPath, rawHash] = to.split("#");
    const targetInternalPath = stripBasePath(rawPath || "/");
    const hash = rawHash ? `#${rawHash}` : "";
    const browserPath = targetInternalPath === "/" ? BASE_PATH : `${BASE_PATH}${targetInternalPath}`;
    const fullUrl = `${browserPath}${hash}`;
    const currentInternalPath = stripBasePath(window.location.pathname);

    if (targetInternalPath !== currentInternalPath || !isInsideBasePath(window.location.pathname)) {
      window.history.pushState({}, "", fullUrl);
      setPath(targetInternalPath);
      if (hash) {
        setTimeout(() => scrollToHash(hash), 60);
      } else {
        scrollToHash("");
      }
    } else if (hash) {
      window.history.replaceState({}, "", fullUrl);
      scrollToHash(hash);
    } else {
      scrollToHash("");
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path, basePath: BASE_PATH, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, onClick, children, ...props }) {
  const { navigate } = useRouter();
  const resolvedHref = to && (to.startsWith("/") || to.startsWith("#")) ? withBasePath(to) : to;

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (to && (to.startsWith("/") || to.startsWith("#"))) {
      e.preventDefault();
      navigate(to.startsWith("#") ? `/${to}` : to);
    }
  };
  return (
    <a href={resolvedHref} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

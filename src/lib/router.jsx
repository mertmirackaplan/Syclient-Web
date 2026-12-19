import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const RouterContext = createContext({
  path: "/",
  navigate: () => {},
});

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

function scrollToHash(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const id = hash.replace(/^#/, "");
  const attempt = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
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
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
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
    const targetPath = normalizePath(rawPath || "/");
    const hash = rawHash ? `#${rawHash}` : "";
    const fullUrl = `${targetPath}${hash}`;
    const currentPath = normalizePath(window.location.pathname);

    if (targetPath !== currentPath) {
      window.history.pushState({}, "", fullUrl);
      setPath(targetPath);
      if (hash) {
        setTimeout(() => scrollToHash(hash), 60);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (hash) {
      window.history.replaceState({}, "", fullUrl);
      scrollToHash(hash);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, onClick, children, ...props }) {
  const { navigate } = useRouter();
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
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

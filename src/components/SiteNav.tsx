import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import signatureLogo from "@/assets/signature.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(245,240,232,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #E0D9CE" : "1px solid transparent",
      }}
    >
      <nav className="container-editorial flex items-center justify-between py-5">
        <Link
          to="/"
          aria-label="Harisanker — Home"
          className="inline-flex items-center"
        >
          <img
            src={signatureLogo}
            alt="Harisanker"
            className="h-9 w-auto md:h-10 select-none"
            style={{ objectFit: "contain" }}
            draggable={false}
          />
        </Link>
        <ul className="flex items-center gap-7">
          {links.map((l) => {
            const active =
              l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-[14px] font-sans transition-colors duration-150 hover:text-[#C84B31]"
                  style={{
                    color: active ? "#1A1A18" : "#7A7368",
                    paddingBottom: 4,
                    borderBottom: active
                      ? "1px solid #C84B31"
                      : "1px solid transparent",
                  }}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

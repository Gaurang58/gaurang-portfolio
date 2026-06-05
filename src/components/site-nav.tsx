"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

export function SiteNav({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  const hrefFor = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Primary navigation">
        <Link className="wordmark" href="/" aria-label="Gaurang Jagtap home">
          GJ<span>.</span>
        </Link>
        <div className="desktop-nav">
          {links.map(([label, href]) => (
            <Link key={label} href={hrefFor(href)}>
              {label}
            </Link>
          ))}
        </div>
        <Link className="nav-cta desktop-cta" href={hrefFor("#contact")}>
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="mobile-nav">
          {links.map(([label, href]) => (
            <Link key={label} href={hrefFor(href)} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href={hrefFor("#contact")} onClick={() => setOpen(false)}>Let&apos;s talk ↗</Link>
        </div>
      )}
    </header>
  );
}

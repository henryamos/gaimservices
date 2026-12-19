"use client";

import Link from "next/link";
import SocialLinks from "./SocialLinks";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  ["Home", "/"],
  ["Portfolio", "/portfolio/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeMenu() {
    if (open) {
      setOpen(false);
      toggle.current?.focus({ preventScroll: true });
    }
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <div className="site-container header-inner">
        <Link
          className="brand"
          href="/"
          aria-label="Gaimservices home"
          onNavigate={closeMenu}
        >
          <img src="/assets/logo.webp" width={38} height={38} alt="" />
          <span>gaimservices</span>
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav
          className="main-navigation"
          id="main-navigation"
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname.replace(/\/$/, "") === href.replace(/\/$/, "")
                  ? "page"
                  : undefined
              }
              onNavigate={closeMenu}
            >
              {label}
            </Link>
          ))}
          <SocialLinks label="Social profiles" />
        </nav>
      </div>
    </header>
  );
}

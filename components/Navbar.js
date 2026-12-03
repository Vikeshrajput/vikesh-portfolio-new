"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/", "Home"], ["/about", "About"], ["/experience", "Work experience"],
  ["/education", "Education"], ["/skills", "Skills"], ["/contact", "Contact"],
];

export default function Navbar() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav" id="top">
      <nav className="wrap" aria-label="Main">
        <Link href="/" className="brand">Vikesh<span>.</span>Rajput</Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`links${menuOpen ? " is-open" : ""}`} id="primary-navigation">
          {links.map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className={path === href ? "active" : ""}
                aria-current={path === href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

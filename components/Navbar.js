"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "Home"], ["/about", "About"], ["/experience", "Work experience"],
  ["/education", "Education"], ["/skills", "Skills"], ["/contact", "Contact"],
];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="nav" id="top">
      <nav className="wrap" aria-label="Main">
        <Link href="/" className="brand">Vikesh<span>.</span>Rajput</Link>
        <ul className="links">
          {links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className={path === href ? "active" : ""} aria-current={path === href ? "page" : undefined}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

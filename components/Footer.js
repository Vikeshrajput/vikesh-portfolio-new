'use client';

import { profile } from "../data/resume";
import Link from "next/link";

const footerLinks = [
  ["/about", "About"],
  ["/experience", "Experience"],
  ["/education", "Education"],
  ["/skills", "Skills"],
  ["/contact", "Contact"],
];

function AnimatedText({ text }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((character, index) => (
          <span
            className={`footer-char hero-char${character === " " ? " hero-space" : ""}`}
            key={index}
            style={{ animationDelay: `${index * 16}ms` }}
          >
            {character}
          </span>
        ))}
      </span>
    </>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-content">
        <div className="footer-intro">
          <Link href="/" className="footer-brand">
            <AnimatedText text="Vikesh Rajput" />
          </Link>
          <p>
            <AnimatedText text="Building thoughtful, responsive experiences for the web" />
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <h2>
            <AnimatedText text="Explore" />
          </h2>
          {footerLinks.map(([href, label]) => (
            <Link href={href} key={href}>
              <AnimatedText text={label} />
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <h2>
            <AnimatedText text="Get in touch" />
          </h2>
          <a href={`mailto:${profile.email}`}>
            <AnimatedText text={profile.email} />
          </a>
          <span>
            <AnimatedText text={profile.location} />
          </span>
          <div className="footer-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <AnimatedText text="LinkedIn ↗" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <AnimatedText text="GitHub ↗" />
            </a>
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          <AnimatedText text={`© 2026 ${profile.name} All rights reserved`} />
        </span>
        <span className="back-to-top" style={{ cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <AnimatedText text="Back to top ↑" />
        </span>
      </div>
    </footer>
  );
}

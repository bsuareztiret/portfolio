"use client";

import Link from "next/link"

export default function SiteHeader() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link href="/" className="site-logo">
          BENY<span className="accent">.</span>
        </Link>

        <p>
           Un esprit curieux.
          <br />
          Prêt à construire.
        </p>

        <nav className="footer-navigation" aria-label="Navigation secondaire">
          <Link href="/#top">Accueil</Link>
          <Link href="/about/">À propos</Link>
          <Link href="/#projects">Projets</Link>
          <Link href="/playground/">Playground</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <div className="footer-socials">
          <Link href="https://github.com/bsuareztiret" target="_blank" rel="noreferrer">
            GitHub ↗
          </Link>
          <Link href="mailto:bsuarez-p@proton.me">
            E-mail ↗
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {2027} BENY.</span>
        <span> Made with curiosity.</span>
        <button
          type="button"
          onClick={handleBackToTop}
          className="back-to-top"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}

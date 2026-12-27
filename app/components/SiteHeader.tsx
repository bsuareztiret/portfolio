import Link from "next/link"

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/#top" className="site-logo">
        BENY<span className="accent">.</span>
      </Link>

      <nav className="site-nav" aria-label="Navigation principale">
        <Link href="/#projects">Projets</Link>
        <Link href="/about/">À propos</Link>
        <Link href="/playground/">Playground</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  )
}

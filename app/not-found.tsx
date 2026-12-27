
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">

      <section className="not-found-content">
        <p className="not-found-number">404</p>

        <h1>
          ZUT<span>!</span>
        </h1>

        <p className="not-found-description">
          {`C'est vide`}<span className="accent">...</span>
        </p>

        <Link href="/" className="not-found-link">
          {`Retour à l'accueil`}<span>↗</span>
        </Link>
      </section>

      <div className="not-found-symbols" aria-hidden="true">
        <span className="plus plus-one">+</span>
        <span className="plus plus-two">+</span>
        <span className="plus plus-three">+</span>
        <span className="plus plus-four">+</span>
        <span className="plus plus-five">+</span>
        <span className="plus plus-six">+</span>
      </div>

      <div className="not-found-bottom">
        <span>STILL CURIOUS.</span>
        <span>STILL EXPLORING.</span>
      </div>
    </main>
  );
}

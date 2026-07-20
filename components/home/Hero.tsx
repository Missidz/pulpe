import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-16 lg:px-10 lg:pb-32 lg:pt-24">
      {/* Éclaboussures ambiantes — la seule couleur autorisée à déborder du blanc avant même
          qu'un produit soit visible. Volontairement floues, jamais nettes : elles suggèrent
          le fruit, elles ne l'illustrent pas encore. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] animate-blob-float rounded-full bg-fruit-mangue/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-40 h-[340px] w-[340px] animate-blob-float rounded-full bg-fruit-grenade/15 blur-3xl [animation-delay:2s]"
      />

      <div className="relative mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          Infusé en Europe — sans arômes ajoutés
        </p>

        <h1 className="balance mt-6 max-w-3xl font-display text-display-xl text-ink">
          Le fruit,
          <br />
          <span className="italic text-ink-soft">infusé.</span>
        </h1>

        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
          Des thés composés à partir de vrais morceaux de fruits, pensés pour
          une nouvelle génération qui ne fait plus de compromis sur ce qu'il y
          a dans sa tasse.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/produits"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white shadow-card transition-all duration-300 ease-soft hover:bg-accent hover:shadow-hover"
          >
            Découvrir la collection
            <ArrowRight
              size={16}
              className="transition-transform duration-300 ease-soft group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/histoire"
            className="text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            Notre méthode d'infusion
          </Link>
        </div>
      </div>
    </section>
  );
}

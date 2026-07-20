import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { CategoryNav } from "@/components/home/CategoryNav";
import { ProductGrid } from "@/components/product/ProductGrid";
import { categories, products } from "@/data/products";

export default function HomePage() {
  const bestSellers = products.filter((p) => p.isBestSeller);

  return (
    <>
      <Header />

      <main>
        <Hero />

        <section className="border-y border-line/70 bg-canvas-soft py-6">
          <CategoryNav categories={categories} />
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                Sélection du moment
              </p>
              <h2 className="mt-3 font-display text-display-md text-ink">
                Nos essentiels
              </h2>
            </div>
            <a
              href="/produits"
              className="hidden text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink sm:block"
            >
              Voir tout le catalogue
            </a>
          </div>

          <ProductGrid products={products} />
        </section>

        {bestSellers.length > 0 && (
          <section className="bg-canvas-soft px-6 py-20 lg:px-10 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                Plébiscités
              </p>
              <h2 className="mt-3 max-w-lg font-display text-display-md text-ink">
                Les mélanges que l'on recommande les yeux fermés
              </h2>

              <div className="mt-12">
                <ProductGrid products={bestSellers} />
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-line px-6 py-14 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <span className="font-display text-xl italic text-ink">Pulpe</span>
          <p className="text-sm text-ink-faint">
            © {new Date().getFullYear()} Pulpe. Infusé en Europe.
          </p>
        </div>
      </footer>
    </>
  );
}

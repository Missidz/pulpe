"use client";

import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

const NAV_LINKS = [
  { href: "/produits", label: "Nos thés" },
  { href: "/categories/fruits-rouges", label: "Collections" },
  { href: "/histoire", label: "Notre histoire" },
  { href: "/ingredients", label: "Ingrédients" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="font-display text-2xl italic tracking-tight text-ink"
        >
          Pulpe
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] text-ink-soft transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-ink">
          <button aria-label="Rechercher" className="transition-opacity hover:opacity-60">
            <Search size={19} strokeWidth={1.75} />
          </button>
          <button aria-label="Mon compte" className="transition-opacity hover:opacity-60">
            <User size={19} strokeWidth={1.75} />
          </button>
          <button aria-label="Mon panier" className="relative transition-opacity hover:opacity-60">
            <ShoppingBag size={19} strokeWidth={1.75} />
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

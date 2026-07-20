"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

const BLOB_CLASS: Record<Product["color"], string> = {
  grenade: "bg-fruit-grenade",
  mangue: "bg-fruit-mangue",
  citron: "bg-fruit-citron",
  myrtille: "bg-fruit-myrtille",
  menthe: "bg-fruit-menthe",
  pamplemousse: "bg-fruit-pamplemousse",
};

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const {
    slug,
    name,
    shortDescription,
    price,
    currency,
    format,
    color,
    image,
    isNew,
    isBestSeller,
  } = product;

  return (
    <Link
      href={`/produits/${slug}`}
      className={cn(
        "group relative flex flex-col rounded-xl2 bg-canvas p-3",
        "transition-transform duration-500 ease-soft hover:-translate-y-1.5",
        className
      )}
    >
      {/* Zone photo — l'éclaboussure vit ici, et seulement ici. C'est le point où
          la couleur du fruit est autorisée à "exploser" hors du cadre blanc. */}
      <div className="relative aspect-square overflow-hidden rounded-xl2 bg-canvas-soft">
        <div
          aria-hidden
          className={cn(
            "absolute -inset-6 rounded-[40%] opacity-0 blur-2xl transition-opacity duration-500 ease-soft",
            "group-hover:opacity-40",
            BLOB_CLASS[color]
          )}
        />

        <div
          aria-hidden
          className={cn(
            "absolute bottom-[-15%] left-1/2 h-[70%] w-[85%] -translate-x-1/2 rounded-[45%_55%_60%_40%/50%_45%_55%_50%]",
            "opacity-90 transition-transform duration-500 ease-soft group-hover:scale-110 group-hover:rotate-3",
            BLOB_CLASS[color]
          )}
        />

        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 90vw"
          className="relative z-10 object-contain p-8 transition-transform duration-500 ease-soft group-hover:scale-105"
        />

        {(isNew || isBestSeller) && (
          <span
            className={cn(
              "absolute left-3 top-3 z-20 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider",
              isNew ? "bg-ink text-white" : "bg-white/90 text-ink"
            )}
          >
            {isNew ? "Nouveau" : "Best-seller"}
          </span>
        )}

        <button
          type="button"
          aria-label={`Ajouter ${name} au panier`}
          onClick={(e) => e.preventDefault()}
          className={cn(
            "absolute bottom-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full",
            "bg-white text-ink shadow-card opacity-0 translate-y-2",
            "transition-all duration-300 ease-soft group-hover:opacity-100 group-hover:translate-y-0",
            "hover:bg-ink hover:text-white"
          )}
        >
          <Plus size={17} strokeWidth={2} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pt-4">
        <h3 className="font-display text-lg text-ink">{name}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-snug text-ink-soft">
          {shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-xs text-ink-faint">{format}</span>
          <span className="font-mono text-sm text-ink">
            {formatPrice(price, currency)}
          </span>
        </div>
      </div>
    </Link>
  );
}

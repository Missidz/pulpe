# Architecture — Pulpe (e-commerce thés aux fruits)

## Arborescence

```
project-root/
├── app/
│   ├── layout.tsx              # Fonts, <html>, metadata globale
│   ├── page.tsx                # Page d'accueil
│   ├── globals.css             # Reset + tokens Tailwind
│   ├── produits/
│   │   ├── page.tsx            # Catalogue complet + filtres
│   │   └── [slug]/page.tsx     # Fiche produit
│   ├── categories/
│   │   └── [slug]/page.tsx     # Vue par famille (Fruits rouges, Agrumes...)
│   ├── panier/page.tsx
│   └── compte/
│       ├── page.tsx
│       └── commandes/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Nav sticky, recherche, panier
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── Hero.tsx            # Bloc d'ouverture
│   │   └── CategoryNav.tsx     # Pills de navigation par famille de fruits
│   ├── product/
│   │   ├── ProductCard.tsx     # Carte produit (voir ci-dessous)
│   │   ├── ProductGrid.tsx     # Grille responsive
│   │   └── ProductBadge.tsx    # "Nouveau" / "Best-seller"
│   └── ui/
│       ├── Button.tsx
│       ├── Container.tsx       # Wrapper max-width + padding cohérent
│       └── Tag.tsx
│
├── lib/
│   ├── types.ts                # Product, Category...
│   ├── utils.ts                # cn() (clsx + tailwind-merge)
│   └── constants.ts            # Devise, seuils livraison, etc.
│
├── data/
│   └── products.ts             # Mock — à remplacer par un fetch CMS/API
│
├── public/
│   └── images/products/...
│
└── tailwind.config.ts
```

## Pourquoi ce découpage

- **`components/ui`** : briques neutres, sans logique métier (Button, Container, Tag). Réutilisables partout, aucune dépendance à `data/`.
- **`components/product`** et **`components/home`** : composants "métier", propres à un domaine de la page. `ProductCard` ne connaît que la forme `Product`, jamais l'endroit où il est rendu (accueil, catalogue, page catégorie) — il reste donc utilisable dans les trois contextes sans modification.
- **`lib/types.ts` centralisé** : une seule source de vérité pour la forme d'un produit, importée par les composants ET par la couche data. Quand vous brancherez un vrai back (Shopify, Medusa, Sanity...), seul `data/products.ts` change.
- **`data/`** isolé du reste : aujourd'hui un mock, demain un fetcher. Aucun composant n'importe directement une lib d'API — ils reçoivent des `Product[]` typés, point.
- **App Router** : `app/produits/[slug]` et `app/categories/[slug]` en routes dynamiques dès le départ, pour éviter une v2 douloureuse quand le catalogue dépassera les 10 produits codés en dur.

## Dépendances à installer

```bash
npx create-next-app@latest pulpe --typescript --tailwind --app
cd pulpe
npm install clsx tailwind-merge lucide-react
```

`next/font/google` gère les polices nativement (Fraunces, Plus Jakarta Sans, IBM Plex Mono) — pas de `<link>` à ajouter manuellement.

export type FruitColor =
  | "grenade"
  | "mangue"
  | "citron"
  | "myrtille"
  | "menthe"
  | "pamplemousse";

export interface Category {
  slug: string;
  label: string;
  color: FruitColor;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category["slug"];
  shortDescription: string;
  price: number; // en centimes, pour éviter les erreurs d'arrondi
  currency: "EUR";
  color: FruitColor; // pilote la couleur de l'éclaboussure derrière la photo
  image: string;
  format: string; // ex. "20 sachets" | "100g vrac"
  isNew?: boolean;
  isBestSeller?: boolean;
}

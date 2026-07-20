import Link from "next/link";
import { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

const DOT_CLASS: Record<Category["color"], string> = {
  grenade: "bg-fruit-grenade",
  mangue: "bg-fruit-mangue",
  citron: "bg-fruit-citron",
  myrtille: "bg-fruit-myrtille",
  menthe: "bg-fruit-menthe",
  pamplemousse: "bg-fruit-pamplemousse",
};

export function CategoryNav({ categories }: { categories: Category[] }) {
  return (
    <nav
      aria-label="Familles de fruits"
      className="scrollbar-none flex gap-3 overflow-x-auto px-6 pb-2 lg:px-10"
    >
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`/categories/${cat.slug}`}
          className={cn(
            "flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-canvas px-5 py-2.5",
            "text-sm text-ink-soft transition-all duration-200 ease-soft",
            "hover:border-ink/20 hover:text-ink hover:shadow-card"
          )}
        >
          <span className={cn("h-2 w-2 rounded-full", DOT_CLASS[cat.color])} />
          {cat.label}
        </Link>
      ))}
    </nav>
  );
}

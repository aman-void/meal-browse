import type { Meal } from "../types/meal";

interface MealCardProps {
  meal: Meal;
}

export function MealCard({ meal }: MealCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <img className="aspect-[4/3] w-full object-cover" src={meal.imageUrl} alt={meal.name} />
      <div className="p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          {meal.category}
        </p>
        <h2 className="mt-2 text-xl font-bold text-stone-950">{meal.name}</h2>
        <p className="mt-3 text-sm text-stone-600">{meal.area}</p>
      </div>
    </article>
  );
}

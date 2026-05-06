import type { Meal } from "../types/meal";
import { MealCard } from "./MealCard";

interface MealGridProps {
  meals: Meal[];
}

export function MealGrid({ meals }: MealGridProps) {
  if (meals.length === 0) {
    return (
      <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-stone-600">
        No meals are available right now.
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} />
      ))}
    </div>
  );
}

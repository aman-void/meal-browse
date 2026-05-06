import type { Meal, MealApiItem, MealsApiResponse } from "../types/meal";

const MEALS_ENDPOINT = "https://api.freeapi.app/api/v1/public/meals";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

function extractItems(response: MealsApiResponse): MealApiItem[] {
  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (response.data && !Array.isArray(response.data) && Array.isArray(response.data.data)) {
    return response.data.data;
  }

  return [];
}

function normalizeMeal(item: MealApiItem, index: number): Meal | null {
  const name = getString(item.strMeal);
  const imageUrl = getString(item.strMealThumb);

  if (!name || !imageUrl) {
    return null;
  }

  return {
    id: getString(item._id) ?? getString(item.idMeal) ?? getString(item.id) ?? `meal-${index}`,
    name,
    imageUrl,
    category: getString(item.strCategory) ?? "Meal",
    area: getString(item.strArea) ?? "Global",
  };
}

export async function fetchMeals(): Promise<Meal[]> {
  const response = await fetch(MEALS_ENDPOINT);

  if (!response.ok) {
    throw new Error("Unable to load meals. Please try again.");
  }

  const json: unknown = await response.json();

  if (!isRecord(json)) {
    throw new Error("The meals response was not valid.");
  }

  const items = extractItems(json as MealsApiResponse);
  return items
    .map((item, index) => normalizeMeal(item, index))
    .filter((meal): meal is Meal => meal !== null);
}

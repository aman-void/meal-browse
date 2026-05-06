export interface Meal {
  id: string;
  name: string;
  imageUrl: string;
  category: string;
  area: string;
}

export interface MealApiItem {
  _id?: string | null;
  id?: string | number | null;
  idMeal?: string | null;
  strMeal?: string | null;
  strMealThumb?: string | null;
  strCategory?: string | null;
  strArea?: string | null;
}

export interface MealsApiResponse {
  data?: {
    data?: MealApiItem[] | null;
  } | MealApiItem[] | null;
  message?: string;
  success?: boolean;
}

import { useEffect, useState } from "react";
import { ErrorState } from "../components/ErrorState";
import { Loader } from "../components/Loader";
import { MealGrid } from "../components/MealGrid";
import { fetchMeals } from "../services/api";
import type { Meal } from "../types/meal";

export function MealPage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadMeals() {
    setIsLoading(true);
    setError(null);

    try {
      const nextMeals = await fetchMeals();
      setMeals(nextMeals);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to load meals.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let shouldUpdate = true;

    fetchMeals()
      .then((nextMeals) => {
        if (shouldUpdate) {
          setMeals(nextMeals);
        }
      })
      .catch((caughtError: unknown) => {
        if (!shouldUpdate) {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : "Unable to load meals.");
      })
      .finally(() => {
        if (shouldUpdate) {
          setIsLoading(false);
        }
      });

    return () => {
      shouldUpdate = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
              MealBrowse
            </p>
            <h1 className="mt-3 text-4xl font-bold text-stone-950">Meals worth scanning slowly.</h1>
          </div>
          <button
            className="rounded-md border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:border-emerald-700 hover:text-emerald-800 disabled:cursor-not-allowed disabled:text-stone-400"
            type="button"
            disabled={isLoading}
            onClick={loadMeals}
          >
            Refresh meals
          </button>
        </div>

        {isLoading && <Loader label="Loading meals" />}
        {error && !isLoading && <ErrorState message={error} onRetry={loadMeals} />}
        {!isLoading && !error && <MealGrid meals={meals} />}
      </section>
    </main>
  );
}

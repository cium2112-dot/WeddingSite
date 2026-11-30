// Meal choices as stored on a guest. Vegetarian and vegan are one choice;
// replies saved before they were merged may still say "VEGAN", so always read
// stored values through normalizeMeal.
export const MEAL_LABELS = {
  MEAT: "Meat",
  VEGETARIAN: "Vegetarian / vegan",
  CHILD: "Child's meal",
} as const;

export type Meal = keyof typeof MEAL_LABELS;

export function normalizeMeal(value: string | null | undefined): Meal | null {
  if (value === "VEGAN") return "VEGETARIAN";
  return value && value in MEAL_LABELS ? (value as Meal) : null;
}

export function mealLabel(value: string | null | undefined): string {
  const meal = normalizeMeal(value);
  return meal ? MEAL_LABELS[meal] : "";
}

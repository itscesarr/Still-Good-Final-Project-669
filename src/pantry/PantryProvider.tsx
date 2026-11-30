import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

type PantryContextValue = {
  ingredients: string[];
  addIngredient: (ingredient: string) => void;
  removeIngredient: (ingredient: string) => void;
};

const initialIngredients = ['Cherry tomatoes', 'Brown rice', 'Spinach', 'Chickpeas', 'Lemon'];
const PantryContext = createContext<PantryContextValue | null>(null);

export function PantryProvider({ children }: PropsWithChildren) {
  const [ingredients, setIngredients] = useState(initialIngredients);
  const value = useMemo(() => ({
    ingredients,
    addIngredient: (ingredient: string) => {
      const cleaned = ingredient.trim();
      if (!cleaned || ingredients.some(item => item.toLowerCase() === cleaned.toLowerCase())) return;
      setIngredients(current => [...current, cleaned]);
    },
    removeIngredient: (ingredient: string) => setIngredients(current => current.filter(item => item !== ingredient)),
  }), [ingredients]);
  return <PantryContext.Provider value={value}>{children}</PantryContext.Provider>;
}

export function usePantry() {
  const context = useContext(PantryContext);
  if (!context) throw new Error('usePantry must be used within PantryProvider');
  return context;
}

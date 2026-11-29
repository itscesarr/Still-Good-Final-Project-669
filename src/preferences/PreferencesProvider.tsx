import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Preferences = {
  allergies: string[];
  mealGoals: string[];
  shareFood: boolean;
  maskLocation: boolean;
  shareRecipes: boolean;
};

const storageKey = 'still-good:preferences:v1';
const defaults: Preferences = {
  allergies: [], mealGoals: [], shareFood: true, maskLocation: false, shareRecipes: true,
};
type PreferencesContextValue = {
  preferences: Preferences;
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
  ready: boolean;
};
const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(defaults);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void AsyncStorage.getItem(storageKey).then(value => {
      if (!value) return;
      const saved = JSON.parse(value) as Partial<Preferences>;
      setPreferences({ ...defaults, ...saved });
    }).catch(() => undefined).finally(() => setReady(true));
  }, []);

  const value = useMemo(() => ({ preferences, ready, setPreference<K extends keyof Preferences>(key: K, next: Preferences[K]) {
    setPreferences(current => {
      const updated = { ...current, [key]: next };
      void AsyncStorage.setItem(storageKey, JSON.stringify(updated));
      return updated;
    });
  } }), [preferences, ready]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error('Preferences screens require PreferencesProvider');
  return value;
}

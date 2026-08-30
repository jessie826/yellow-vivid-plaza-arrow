import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type SavedState = {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
};

export const useSaved = create<SavedState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((item) => item !== id)
            : [...state.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "rawson-saved-homes" },
  ),
);

export function useHydratedSavedIds() {
  const ids = useSaved((s) => s.ids);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated ? ids : [];
}

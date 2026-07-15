"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type SelectionContextValue = {
  selectedIds: string[];
  isSelected: (id: string) => boolean;
  toggleService: (id: string) => void;
  addAndGo: (id: string | null) => void;
};

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleService = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const addAndGo = useCallback((id: string | null) => {
    if (id) {
      setSelected((prev) => new Set(prev).add(id));
    }
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const isSelected = useCallback(
    (id: string) => selected.has(id),
    [selected]
  );

  const value = useMemo(
    () => ({
      selectedIds: Array.from(selected),
      isSelected,
      toggleService,
      addAndGo,
    }),
    [selected, isSelected, toggleService, addAndGo]
  );

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) {
    throw new Error("useSelection must be used within a SelectionProvider");
  }
  return ctx;
}

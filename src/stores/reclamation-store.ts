import { create } from "zustand";

interface ReclamationUiState {
  /** Réclamation sélectionnée dans le board (panneau de détail). */
  selectedId: string | null;
  select: (id: string) => void;
}

export const useReclamationStore = create<ReclamationUiState>((set) => ({
  selectedId: null,
  select: (id) => set({ selectedId: id }),
}));

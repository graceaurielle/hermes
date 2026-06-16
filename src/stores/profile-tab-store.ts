import { create } from "zustand";

export type ProfileTab =
  | "synthese"
  | "services"
  | "orange-money"
  | "consommation"
  | "interactions"
  | "reclamations";

interface ProfileTabState {
  tab: ProfileTab;
  setTab: (tab: ProfileTab) => void;
}

export const useProfileTabStore = create<ProfileTabState>((set) => ({
  tab: "synthese",
  setTab: (tab) => set({ tab }),
}));

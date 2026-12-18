
import { create } from 'zustand';

interface AppState {
  selectedSport: string | null;
  setSelectedSport: (sport: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedSport: null,

  setSelectedSport: (sport) =>
    set({ selectedSport: sport }),
}));

import { create } from "zustand";

interface RideState {
  womenOnly: boolean;
  nightMode: boolean;
  joinedRide: boolean;
  toggleWomenOnly: () => void;
  setNightMode: (value: boolean) => void;
  joinRide: () => void;
}

export const useUserStore = create<RideState>((set) => ({
  womenOnly: true,
  nightMode: false,
  joinedRide: false,

  toggleWomenOnly: () =>
    set((state) => ({ womenOnly: !state.womenOnly })),

  setNightMode: (value) =>
    set(() => ({ nightMode: value })),

  joinRide: () =>
    set(() => ({ joinedRide: true })),
}));

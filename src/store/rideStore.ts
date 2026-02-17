import { create } from "zustand";

interface RideState {
  seats: number;
  bookSeat: () => void;
}

export const useRideStore = create<RideState>((set) => ({
  seats: 3,
  bookSeat: () =>
    set((state) =>
      state.seats > 0 ? { seats: state.seats - 1 } : state
    ),
}));

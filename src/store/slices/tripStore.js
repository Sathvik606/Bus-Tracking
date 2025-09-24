import { create } from 'zustand';

export const useTripStore = create((set) => ({
  trips: [],
  currentTrip: null,
  searchResults: [],
  setTrips: (trips) => set({ trips }),
  setCurrentTrip: (trip) => set({ currentTrip: trip }),
  setSearchResults: (searchResults) => set({ searchResults }),
  updateTripStatus: (tripId, status) =>
    set((state) => ({
      trips: state.trips.map((t) => (t.id === tripId ? { ...t, status } : t)),
    })),
}));

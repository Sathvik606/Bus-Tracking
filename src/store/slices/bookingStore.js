import { create } from 'zustand';

export const useBookingStore = create((set) => ({
  selectedSeats: [],
  currentBooking: null,
  bookings: [],
  selectSeat: (seat) => 
    set((state) => ({
      selectedSeats: state.selectedSeats.includes(seat)
        ? state.selectedSeats
        : [...state.selectedSeats, seat],
    })),
  deselectSeat: (seat) =>
    set((state) => ({
      selectedSeats: state.selectedSeats.filter((s) => s !== seat),
    })),
  clearSelectedSeats: () => 
    set({ selectedSeats: [] }),
  createBooking: (booking) =>
    set((state) => ({
      currentBooking: booking,
      bookings: [...state.bookings, booking],
    })),
}));

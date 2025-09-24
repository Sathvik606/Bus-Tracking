import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Phone, CreditCard } from 'lucide-react';
import { useTripStore, useBookingStore, useBusContext } from '../../store';
import SeatLayout from '../../components/SeatLayout';

const SeatSelection = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { selectedSeats, createBooking, clearSelectedSeats } = useBookingStore();
  const { currentTrip, setCurrentTrip } = useTripStore();
  const { buses } = useBusContext();

  const [passengerDetails, setPassengerDetails] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const [showBookingForm, setShowBookingForm] = useState(false);

  // Mock trip data
  const mockTrip = {
    id: tripId || '1',
    routeId: '1',
    busId: '1',
    driverId: '1',
    conductorId: '1',
    departureTime: '2025-01-17T06:00:00Z',
    arrivalTime: '2025-01-17T14:30:00Z',
    price: 950,
    status: 'scheduled',
    currentPassengers: 45,
    bookedSeats: [1, 2, 3, 5, 8, 12, 15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42, 45, 48],
  };

  const mockBus = {
    id: '1',
    busNumber: 'AP39X1234',
    serviceType: 'Super Luxury',
    totalSeats: 70,
    isActive: true,
    amenities: ['AC', 'WiFi', 'Charging Port', 'Water Bottle'],
  };

  useEffect(() => {
    setCurrentTrip(mockTrip);
  }, [setCurrentTrip, tripId]);

  const totalFare = selectedSeats.length * mockTrip.price;

  const handleProceedToBook = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    setShowBookingForm(true);
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!passengerDetails.name || !passengerDetails.phone) {
      alert('Please fill all required fields');
      return;
    }

    const booking = {
      id: Date.now().toString(),
      tripId: mockTrip.id,
      passengerName: passengerDetails.name,
      phoneNumber: passengerDetails.phone,
      selectedSeats: [...selectedSeats],
      totalFare,
      status: 'confirmed',
      bookingTime: new Date().toISOString(),
    };

    createBooking(booking);
    navigate('/booking-confirmation', { state: { booking } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Search Results</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Your Seats</h2>
              <div className="mb-4">
                <p className="text-gray-600">
                  {mockBus.serviceType} • {mockBus.busNumber} • {mockBus.totalSeats} seats
                </p>
                <p className="text-sm text-gray-500">
                  Hyderabad → Bangalore • {new Date(mockTrip.departureTime).toLocaleString()}
                </p>
              </div>

              <SeatLayout
                totalSeats={mockBus.totalSeats}
                bookedSeats={mockTrip.bookedSeats}
                serviceType={mockBus.serviceType}
              />
            </div>

            {/* Passenger Details Form */}
            {showBookingForm && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Passenger Details</h3>
                <form onSubmit={handleBooking} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        value={passengerDetails.name}
                        onChange={(e) => setPassengerDetails(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        value={passengerDetails.phone}
                        onChange={(e) => setPassengerDetails(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={passengerDetails.email}
                      onChange={(e) => setPassengerDetails(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <CreditCard className="h-5 w-5" />
                    <span>Proceed to Payment</span>
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Route:</span>
                  <span className="font-medium">Hyderabad → Bangalore</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{new Date(mockTrip.departureTime).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">
                    {new Date(mockTrip.departureTime).toLocaleTimeString('en-IN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bus:</span>
                  <span className="font-medium">{mockBus.busNumber}</span>
                </div>
              </div>

              {selectedSeats.length > 0 && (
                <div className="border-t pt-4 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Selected Seats</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedSeats.map(seat => (
                      <span
                        key={seat}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium"
                      >
                        {seat}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seat(s) ({selectedSeats.length}):</span>
                      <span className="font-medium">₹{totalFare}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-blue-600">₹{totalFare}</span>
                    </div>
                  </div>
                </div>
              )}

              {!showBookingForm ? (
                <button
                  onClick={handleProceedToBook}
                  disabled={selectedSeats.length === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  {selectedSeats.length === 0 ? 'Select Seats' : 'Proceed to Book'}
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowBookingForm(false);
                    clearSelectedSeats();
                  }}
                  className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  Change Seats
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;

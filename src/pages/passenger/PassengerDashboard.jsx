import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Star, Shield, Wifi, Zap } from 'lucide-react';
import VoiceSearch from '../../components/VoiceSearch';

const PassengerDashboard = () => {
  const navigate = useNavigate();
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    date: '',
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchForm.from && searchForm.to && searchForm.date) {
      navigate('/search', { state: searchForm });
    }
  };

  const handleVoiceResult = (field) => (text) => {
    setSearchForm(prev => ({ ...prev, [field]: text }));
  };

  const popularRoutes = [
    { from: 'Hyderabad', to: 'Bangalore', price: '₹950', duration: '8h 30m' },
    { from: 'Hyderabad', to: 'Chennai', price: '₹850', duration: '7h 45m' },
    { from: 'Hyderabad', to: 'Mumbai', price: '₹1250', duration: '12h 30m' },
    { from: 'Hyderabad', to: 'Pune', price: '₹1100', duration: '10h 15m' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Book Your Journey
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Safe, comfortable, and affordable bus travel across the country
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* From Input */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
                  <div className="flex">
                    <div className="relative flex-1">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        value={searchForm.from}
                        onChange={(e) => setSearchForm(prev => ({ ...prev, from: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Departure city"
                        required
                      />
                    </div>
                    <VoiceSearch onResult={handleVoiceResult('from')} />
                  </div>
                </div>

                {/* To Input */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                  <div className="flex">
                    <div className="relative flex-1">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        value={searchForm.to}
                        onChange={(e) => setSearchForm(prev => ({ ...prev, to: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Destination city"
                        required
                      />
                    </div>
                    <VoiceSearch onResult={handleVoiceResult('to')} />
                  </div>
                </div>

                {/* Date Input */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      value={searchForm.date}
                      onChange={(e) => setSearchForm(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Search className="h-5 w-5" />
                <span>Search Buses</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Popular Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                onClick={() => setSearchForm({
                  from: route.from,
                  to: route.to,
                  date: new Date().toISOString().split('T')[0]
                })}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-semibold text-gray-900">{route.from}</p>
                    <p className="text-sm text-gray-600">to</p>
                    <p className="font-semibold text-gray-900">{route.to}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">{route.price}</p>
                    <p className="text-sm text-gray-600">{route.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Safety First</h3>
              <p className="text-gray-600">All buses are regularly maintained and drivers are thoroughly verified</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wifi className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Modern Amenities</h3>
              <p className="text-gray-600">Free WiFi, charging ports, and entertainment systems in premium buses</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Tracking</h3>
              <p className="text-gray-600">Track your bus live and get accurate arrival time estimates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bus Types / Fleet */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Fleet</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: 'Palle Velugu', seats: 50, features: ['Basic Comfort', 'Fan Cooling'] },
              { name: 'Express', seats: 70, features: ['Comfortable Seats', 'Music System'] },
              { name: 'Ultra Deluxe', seats: 70, features: ['Reclining Seats', 'Individual TV'] },
              { name: 'Super Luxury', seats: 70, features: ['AC', 'WiFi', 'Charging Port'] },
              { name: 'Indra AC', seats: 100, features: ['Sleeper & Seater', 'Premium AC', 'Entertainment'] },
            ].map((busType, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border hover:shadow-lg transition-shadow duration-200">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{busType.name}</h3>
                  <p className="text-2xl font-bold text-blue-600 mb-4">{busType.seats} seats</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {busType.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center space-x-1">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerDashboard;

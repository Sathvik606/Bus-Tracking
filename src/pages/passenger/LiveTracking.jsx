import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Phone, AlertCircle } from 'lucide-react';
import MapComponent from '../../components/MapComponent';
import { useBusContext } from '../../store/slices/BusContext';

const LiveTracking = () => {
  const { tripId } = useParams();
  const [currentLocation, setCurrentLocation] = useState({ lat: 17.385, lng: 78.4867 });
  const [eta, setEta] = useState('2h 45m');

  // Mock route data
  const route = [
    { name: 'MGBS', lat: 17.3616, lng: 78.4747 },
    { name: 'Shamshabad', lat: 17.2403, lng: 78.4294 },
    { name: 'Jadcherla', lat: 16.7833, lng: 78.1833 },
    { name: 'Kurnool', lat: 15.8281, lng: 78.0373 },
    { name: 'Anantapur', lat: 14.6819, lng: 77.6006 },
    { name: 'Bangalore', lat: 12.9716, lng: 77.5946 }
  ];

  const busData = [
    {
      id: '1',
      busNumber: 'AP39X1234',
      location: currentLocation
    }
  ];

  // Simulate bus movement and changing ETA
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.01,
        lng: prev.lng + (Math.random() - 0.5) * 0.01
      }));

      const etas = ['2h 45m', '2h 42m', '2h 38m', '2h 35m'];
      setEta(etas[Math.floor(Math.random() * etas.length)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back</span>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Live Bus Tracking</h1>
                <p className="text-sm text-gray-600">AP39X1234 • Hyderabad → Bangalore</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Live</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <MapComponent center={currentLocation} buses={busData} route={route} className="h-96" />
            </div>

            {/* Journey Progress */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Journey Progress</h2>
              <div className="space-y-4">
                {route.map((stop, index) => {
                  const isPassed = index < 3;
                  const isCurrent = index === 3;

                  return (
                    <div key={index} className="flex items-center space-x-4">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          isPassed
                            ? 'bg-green-100 border-2 border-green-500'
                            : isCurrent
                              ? 'bg-blue-100 border-2 border-blue-500 animate-pulse'
                              : 'bg-gray-100 border-2 border-gray-300'
                        }`}
                      >
                        {isPassed && <div className="w-3 h-3 bg-green-500 rounded-full"></div>}
                        {isCurrent && <div className="w-3 h-3 bg-blue-500 rounded-full"></div>}
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            isPassed ? 'text-green-800' : isCurrent ? 'text-blue-800' : 'text-gray-600'
                          }`}
                        >
                          {stop.name}
                        </p>
                        {isPassed && <p className="text-sm text-green-600">Completed</p>}
                        {isCurrent && <p className="text-sm text-blue-600">Current location (approx.)</p>}
                      </div>
                      <div className="text-right">
                        {isPassed && <span className="text-sm text-green-600">✓</span>}
                        {isCurrent && <span className="text-sm text-blue-600 font-medium">ETA: {eta}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trip Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Trip Information</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Departure:</span>
                  <span className="font-medium">06:00 AM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Expected Arrival:</span>
                  <span className="font-medium">02:30 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Distance:</span>
                  <span className="font-medium">569 km</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Current Speed:</span>
                  <span className="font-medium text-green-600">65 km/h</span>
                </div>
              </div>
            </div>

            {/* ETA Card */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-2">
                <Clock className="h-6 w-6" />
                <h3 className="text-lg font-bold">Estimated Arrival</h3>
              </div>
              <p className="text-3xl font-bold mb-1">{eta}</p>
              <p className="text-blue-100 text-sm">to Bangalore</p>
            </div>

            {/* Emergency Contact */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Emergency Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">Driver: +91 98765 43210</p>
                    <p className="text-sm text-gray-600">Available 24/7</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">Support: 1800-123-4567</p>
                    <p className="text-sm text-gray-600">Customer care</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Updates */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Updates</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Departed from Shamshabad</p>
                    <p className="text-xs text-gray-600">45 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Light traffic near Jadcherla</p>
                    <p className="text-xs text-gray-600">20 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Currently on NH44</p>
                    <p className="text-xs text-gray-600">Live</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTracking;

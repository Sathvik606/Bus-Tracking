import React, { useRef } from 'react';
import { MapPin, Navigation } from 'lucide-react';

const MapComponent = ({ center, buses, route, className = "" }) => {
  const mapRef = useRef(null);

  // Simulate map behavior with visual representation
  return (
    <div className={`relative bg-blue-50 rounded-lg overflow-hidden ${className}`}>
      <div
        ref={mapRef}
        className="w-full h-full relative"
        style={{
          backgroundImage: `radial-gradient(circle at ${center.lng}% ${center.lat}%, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 50%, transparent 100%)`,
        }}
      >
        {/* Map Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-10 grid-rows-10 h-full">
            {Array.from({ length: 100 }).map((_, i) => (
              <div key={i} className="border border-gray-300"></div>
            ))}
          </div>
        </div>

        {/* Route Line */}
        {route && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d={route.reduce((path, stop, index) => {
                const x = (stop.lng / 100) * 100;
                const y = (stop.lat / 100) * 100;
                return index === 0 ? `M ${x} ${y}` : `${path} L ${x} ${y}`;
              }, '')}
              stroke="#3B82F6"
              strokeWidth="3"
              fill="none"
              className="animate-pulse"
            />
          </svg>
        )}

        {/* Route Stops */}
        {route?.map((stop, index) => (
          <div
            key={index}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(stop.lng / 100) * 100}%`,
              top: `${(stop.lat / 100) * 100}%`,
            }}
          >
            <div className="bg-white rounded-full p-2 shadow-lg border-2 border-blue-500">
              <MapPin className="h-4 w-4 text-blue-600" />
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              {stop.name}
            </div>
          </div>
        ))}

        {/* Active Buses */}
        {buses?.map((bus) => (
          <div
            key={bus.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-bounce"
            style={{
              left: `${(bus.location.lng / 100) * 100}%`,
              top: `${(bus.location.lat / 100) * 100}%`,
            }}
          >
            <div className="bg-green-500 rounded-full p-3 shadow-lg">
              <Navigation className="h-5 w-5 text-white" />
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-green-600 text-white text-xs px-2 py-1 rounded">
              {bus.busNumber}
            </div>
          </div>
        ))}

        {/* Center Marker */}
        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(center.lng / 100) * 100}%`,
            top: `${(center.lat / 100) * 100}%`,
          }}
        >
          <div className="w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-md p-2">
        <div className="text-xs text-gray-600">Interactive Map</div>
        <div className="text-xs text-gray-500">
          Lat: {center.lat.toFixed(4)}, Lng: {center.lng.toFixed(4)}
        </div>
      </div>
    </div>
  );
};

export default MapComponent;

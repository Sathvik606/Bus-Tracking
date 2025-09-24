import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Send, Users, Bus } from 'lucide-react';
import { useBusContext } from '../../store/slices/BusContext';
import { useTripStore } from '../../store/slices/tripStore';

const MunicipalCrowd = () => {
  const { trips } = useTripStore();
  const { buses, routes } = useBusContext();
  
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestForm, setRequestForm] = useState({
    routeId: '',
    reason: '',
    urgency: 'medium',
    additionalBuses: 1,
  });

  // Mock trip data with current passenger counts
  const activeTripData = trips.filter(trip => trip.status === 'in_transit').map(trip => {
    const bus = buses.find(b => b.id === trip.busId);
    const route = routes.find(r => r.id === trip.routeId);
    const occupancyRate = (trip.currentPassengers / (bus?.totalSeats || 70)) * 100;
    
    return {
      id: trip.id,
      busNumber: bus?.busNumber || 'Unknown',
      routeName: `${route?.from} → ${route?.to}` || 'Unknown Route',
      currentPassengers: trip.currentPassengers,
      totalSeats: bus?.totalSeats || 70,
      occupancyRate,
      isOvercrowded: occupancyRate > 90,
    };
  });

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    console.log('Request for extra buses:', requestForm);
    
    alert(`Request sent successfully! ${requestForm.additionalBuses} extra bus(es) requested for the selected route.`);
    
    setShowRequestModal(false);
    setRequestForm({
      routeId: '',
      reason: '',
      urgency: 'medium',
      additionalBuses: 1,
    });
  };

  const getOccupancyColor = (rate) => {
    if (rate < 50) return 'text-green-600 bg-green-100';
    if (rate < 80) return 'text-yellow-600 bg-yellow-100';
    if (rate < 90) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const overcrowdedTrips = activeTripData.filter(trip => trip.isOvercrowded);
  const totalActivePassengers = activeTripData.reduce((sum, trip) => sum + trip.currentPassengers, 0);
  const totalCapacity = activeTripData.reduce((sum, trip) => sum + trip.totalSeats, 0);
  const averageOccupancy = totalCapacity > 0 ? (totalActivePassengers / totalCapacity) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/municipal/dashboard"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Dashboard</span>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Crowd Monitoring</h1>
            </div>
            <button
              onClick={() => setShowRequestModal(true)}
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <Send className="h-4 w-4" />
              <span>Request Extra Buses</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{activeTripData.length}</div>
                <div className="text-sm text-gray-600">Active Trips</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{totalActivePassengers}</div>
                <div className="text-sm text-gray-600">Current Passengers</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-bold">%</span>
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{Math.round(averageOccupancy)}%</div>
                <div className="text-sm text-gray-600">Avg. Occupancy</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-red-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{overcrowdedTrips.length}</div>
                <div className="text-sm text-gray-600">Overcrowded(90%)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Overcrowded Alert */}
        {overcrowdedTrips.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <h3 className="font-semibold text-red-800">High Congestion Alert</h3>
            </div>
            <p className="text-red-700 text-sm mb-3">
              {overcrowdedTrips.length} bus(es) are currently operating at over 90% capacity. Consider deploying additional buses.
            </p>
            <button
              onClick={() => setShowRequestModal(true)}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Request Immediate Action
            </button>
          </div>
        )}

        {/* Real-time Trip Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Real-time Trip Monitoring</h2>
            <p className="text-sm text-gray-600">Live passenger count for all active trips</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Current Passengers</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total Seats</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Occupancy Rate</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {activeTripData.map((trip) => (
                  <tr key={trip.id} className={`hover:bg-gray-50 ${trip.isOvercrowded ? 'bg-red-50' : ''}`}>
                    <td className="px-6 py-4 whitespace-nowrap flex items-center space-x-2">
                      <Bus className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{trip.busNumber}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">{trip.routeName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">{trip.currentPassengers}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-gray-900">{trip.totalSeats}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getOccupancyColor(trip.occupancyRate)}`}>
                        {Math.round(trip.occupancyRate)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {trip.isOvercrowded ? (
                        <div className="flex items-center justify-center space-x-1">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span className="text-red-600 text-xs font-medium">Overcrowded</span>
                        </div>
                      ) : trip.occupancyRate > 80 ? (
                        <span className="text-orange-600 text-xs font-medium">High Load</span>
                      ) : (
                        <span className="text-green-600 text-xs font-medium">Normal</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {activeTripData.length === 0 && (
          <div className="text-center py-12">
            <Bus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Trips</h3>
            <p className="text-gray-600">All buses are currently not in transit.</p>
          </div>
        )}
      </div>

      {/* Request Extra Buses Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Request Extra Buses</h3>
            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Route</label>
                <select
                  value={requestForm.routeId}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, routeId: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  required
                >
                  <option value="">Select route needing extra buses</option>
                  {routes.map(route => (
                    <option key={route.id} value={route.id}>
                      {route.from} → {route.to}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Additional Buses</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={requestForm.additionalBuses}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, additionalBuses: Number(e.target.value) }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                <select
                  value={requestForm.urgency}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, urgency: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="low">Low - Regular additional service</option>
                  <option value="medium">Medium - Increased demand</option>
                  <option value="high">High - Overcrowding situation</option>
                  <option value="urgent">Urgent - Critical congestion</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Request</label>
                <textarea
                  value={requestForm.reason}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, reason: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe the situation requiring additional buses..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Request</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MunicipalCrowd;

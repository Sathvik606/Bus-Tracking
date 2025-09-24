import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Square, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Users, 
  LogOut
} from 'lucide-react';
import { useAuthStore, useIssueContext, useTripStore } from '../../store';
import VoiceSearch from '../../components/VoiceSearch';

const DriverDashboard = () => {
  const { user, logout } = useAuthStore();
  const { reportIssue } = useIssueContext();
  const { updateTripStatus } = useTripStore();
  const [tripStatus, setTripStatus] = useState('scheduled');
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [issueForm, setIssueForm] = useState({ type: '', description: '' });

  // Mock trip data
  const currentTrip = {
    id: '1',
    route: 'Hyderabad → Bangalore',
    busNumber: 'AP39X1234',
    startTime: '06:00 AM',
    currentPassengers: 45,
    totalSeats: 70,
  };

  const handleStartTrip = () => {
    setTripStatus('in_transit');
    updateTripStatus(currentTrip.id, 'in_transit');
  };

  const handleEndTrip = () => {
    setTripStatus('completed');
    updateTripStatus(currentTrip.id, 'completed');
  };

  const handleReportIssue = (e) => {
    e.preventDefault();
    if (!issueForm.type || !issueForm.description) {
      alert('Please fill all fields');
      return;
    }

    const issue = {
      id: Date.now().toString(),
      tripId: currentTrip.id,
      reportedBy: user?.name || 'Driver',
      issueType: issueForm.type,
      description: issueForm.description,
      status: 'reported',
      reportedAt: new Date().toISOString(),
      location: { lat: 17.3850, lng: 78.4867 },
    };

    reportIssue(issue);
    setShowIssueModal(false);
    setIssueForm({ type: '', description: '' });
    alert('Issue reported successfully!');
  };

  const handleLogout = () => {
    logout();
  };

  const issueTypes = [
    { value: 'breakdown', label: 'Vehicle Breakdown' },
    { value: 'traffic', label: 'Heavy Traffic' },
    { value: 'tire_puncture', label: 'Tire Puncture' },
    { value: 'medical_emergency', label: 'Medical Emergency' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
            <p className="text-gray-600 capitalize">{user?.role} Dashboard</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Current Trip Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Today's Assignment</h2>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              tripStatus === 'scheduled' 
                ? 'bg-blue-100 text-blue-800'
                : tripStatus === 'in_transit'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800'
            }`}>
              {tripStatus === 'scheduled' ? 'Scheduled' : 
               tripStatus === 'in_transit' ? 'In Transit' : 'Completed'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{currentTrip.route}</p>
                  <p className="text-sm text-gray-600">Route</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{currentTrip.startTime}</p>
                  <p className="text-sm text-gray-600">Departure Time</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">
                    {currentTrip.currentPassengers}/{currentTrip.totalSeats}
                  </p>
                  <p className="text-sm text-gray-600">Passengers</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{currentTrip.busNumber}</p>
                  <p className="text-sm text-gray-600">Bus Number</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trip Control Button */}
          <div className="text-center">
            {tripStatus === 'scheduled' && (
              <button
                onClick={handleStartTrip}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-full text-lg flex items-center justify-center space-x-3 mx-auto"
              >
                <Play className="h-6 w-6" />
                <span>Start Trip</span>
              </button>
            )}
            {tripStatus === 'in_transit' && (
              <button
                onClick={handleEndTrip}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-12 rounded-full text-lg flex items-center justify-center space-x-3 mx-auto"
              >
                <Square className="h-6 w-6" />
                <span>End Trip</span>
              </button>
            )}
            {tripStatus === 'completed' && (
              <div className="text-green-600 font-bold text-lg">Trip Completed Successfully!</div>
            )}
          </div>
        </div>

        {/* Report Issue Button */}
        <div className="text-center mb-8">
          <button
            onClick={() => setShowIssueModal(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-12 rounded-full text-lg flex items-center justify-center space-x-3 mx-auto"
          >
            <AlertTriangle className="h-6 w-6" />
            <span>Report Issue</span>
          </button>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">Next Stop</h3>
            <p className="text-lg font-bold text-blue-600">Jadcherla</p>
            <p className="text-sm text-gray-600">ETA: 45 minutes</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">Speed</h3>
            <p className="text-lg font-bold text-green-600">65 km/h</p>
            <p className="text-sm text-gray-600">Within limit</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">Fuel Level</h3>
            <p className="text-lg font-bold text-yellow-600">68%</p>
            <p className="text-sm text-gray-600">Good level</p>
          </div>
        </div>
      </div>

      {/* Issue Reporting Modal */}
      {showIssueModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Report Issue</h3>
            
            <form onSubmit={handleReportIssue} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type</label>
                <select
                  value={issueForm.type}
                  onChange={(e) => setIssueForm(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  required
                >
                  <option value="">Select issue type</option>
                  {issueTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <div className="space-y-2">
                  <textarea
                    value={issueForm.description}
                    onChange={(e) => setIssueForm(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    rows={3}
                    placeholder="Describe the issue..."
                    required
                  />
                  <div className="flex items-center space-x-2">
                    <VoiceSearch 
                      onResult={(text) => setIssueForm(prev => ({ ...prev, description: text }))}
                      placeholder="Use voice to describe the issue"
                    />
                    <span className="text-sm text-gray-600">Click to use voice input</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowIssueModal(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-medium py-2 px-4 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg"
                >
                  Report Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverDashboard;

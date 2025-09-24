import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bus, 
  Users, 
  MapPin, 
  AlertTriangle, 
  Activity,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useAuthStore, useBusContext, useIssueContext } from '../../store';
import MapComponent from '../../components/MapComponent';

const AdminDashboard = () => {
  const { user, logout } = useAuthStore();
  const { buses, activeBuses } = useBusContext();
  const { issues } = useIssueContext();

  const handleLogout = () => {
    logout();
  };

  // Mock dashboard data
  const dashboardStats = {
    activeTrips: 15,
    staffOnDuty: 30,
    vehiclesInService: 12,
    recentIssues: issues.filter(issue => issue.status === 'reported').length,
    totalRevenue: 45000,
    completedTrips: 8,
  };

  const recentActivities = [
    { id: 1, type: 'trip_started', message: 'Trip HYD-BLR-001 started from MGBS', time: '10 minutes ago' },
    { id: 2, type: 'issue_reported', message: 'Traffic delay reported on Route 1', time: '25 minutes ago' },
    { id: 3, type: 'trip_completed', message: 'Trip HYD-CHN-005 completed successfully', time: '1 hour ago' },
    { id: 4, type: 'bus_maintenance', message: 'Bus AP39X9876 scheduled for maintenance', time: '2 hours ago' },
  ];

  const activeBusesForMap = buses.filter(bus => bus.isActive).map(bus => ({
    id: bus.id,
    busNumber: bus.busNumber,
    location: bus.currentLocation || { lat: 17.3850, lng: 78.4867 },
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <nav className="hidden md:flex space-x-8">
                <Link
                  to="/admin/routes"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Routes
                </Link>
                <Link
                  to="/admin/vehicles"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Vehicles
                </Link>
                <Link
                  to="/admin/staff"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Staff
                </Link>
                <Link
                  to="/admin/trips"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Trips
                </Link>
                <Link
                  to="/admin/issues"
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Issues
                </Link>
              </nav>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Active Trips</dt>
                  <dd className="text-3xl font-bold text-gray-900">{dashboardStats.activeTrips}</dd>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Staff on Duty</dt>
                  <dd className="text-3xl font-bold text-gray-900">{dashboardStats.staffOnDuty}</dd>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-purple-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Bus className="h-8 w-8 text-purple-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Vehicles Active</dt>
                  <dd className="text-3xl font-bold text-gray-900">{dashboardStats.vehiclesInService}</dd>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-8 w-8 text-orange-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Pending Issues</dt>
                  <dd className="text-3xl font-bold text-gray-900">{dashboardStats.recentIssues}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Bus Tracking Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Live Bus Locations</h3>
                <div className="flex items-center space-x-2 text-green-600">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Live</span>
                </div>
              </div>
              <MapComponent
                center={{ lat: 17.3850, lng: 78.4867 }}
                buses={activeBusesForMap}
                className="h-80"
              />
            </div>
          </div>

          {/* Recent Activities */}
          <div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activities</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {activity.type === 'trip_started' && (
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Activity className="h-4 w-4 text-blue-600" />
                        </div>
                      )}
                      {activity.type === 'issue_reported' && (
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <AlertTriangle className="h-4 w-4 text-orange-600" />
                        </div>
                      )}
                      {activity.type === 'trip_completed' && (
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                      )}
                      {activity.type === 'bus_maintenance' && (
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <Bus className="h-4 w-4 text-purple-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Today's Revenue</h3>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-green-600">₹{dashboardStats.totalRevenue.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-2">+12% from yesterday</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Completed Trips</h3>
              <CheckCircle className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{dashboardStats.completedTrips}</p>
            <p className="text-sm text-gray-600 mt-2">Out of {dashboardStats.activeTrips + dashboardStats.completedTrips} scheduled</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Avg. Delay</h3>
              <Clock className="h-5 w-5 text-orange-500" />
            </div>
            <p className="text-3xl font-bold text-orange-600">8 min</p>
            <p className="text-sm text-gray-600 mt-2">-3 min from last week</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity,
  TrendingUp,
  Users,
  AlertTriangle,
  Bus
} from 'lucide-react';
import { useAuthStore, useTripStore, useBusContext } from '../../store';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const MunicipalDashboard = () => {
  const { user, logout } = useAuthStore();
  const { trips } = useTripStore();
  const { buses } = useBusContext();

  const handleLogout = () => {
    logout();
  };

  // Mock data for charts
  const hourlyData = [
    { hour: '06:00', passengers: 120 },
    { hour: '08:00', passengers: 250 },
    { hour: '10:00', passengers: 180 },
    { hour: '12:00', passengers: 220 },
    { hour: '14:00', passengers: 200 },
    { hour: '16:00', passengers: 280 },
    { hour: '18:00', passengers: 320 },
    { hour: '20:00', passengers: 190 },
    { hour: '22:00', passengers: 80 },
  ];

  const routeData = [
    { name: 'HYD-BLR', value: 35, color: '#3B82F6' },
    { name: 'HYD-CHN', value: 28, color: '#10B981' },
    { name: 'HYD-MUM', value: 22, color: '#F59E0B' },
    { name: 'HYD-PUN', value: 15, color: '#EF4444' },
  ];

  // Calculate crowd meter
  const totalCapacity = buses.reduce((sum, bus) => sum + bus.totalSeats, 0);
  const currentPassengers = trips.reduce((sum, trip) => sum + trip.currentPassengers, 0);
  const crowdPercentage = Math.round((currentPassengers / totalCapacity) * 100);

  const getCrowdColor = (percentage) => {
    if (percentage < 50) return 'text-green-600';
    if (percentage < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCrowdBgColor = (percentage) => {
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Municipal Dashboard</h1>
              <p className="text-gray-600">City Transport Analytics & Monitoring</p>
            </div>
            <div className="flex items-center space-x-4">
              <nav className="hidden md:flex space-x-8">
                <Link
                  to="/municipal/analytics"
                  className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Route Analytics
                </Link>
                <Link
                  to="/municipal/crowd"
                  className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Crowd Monitor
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
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{buses.filter(b => b.isActive).length}</div>
                <div className="text-sm text-gray-600">Active Buses</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{currentPassengers.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Current Passengers</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-orange-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{trips.filter(t => t.status === 'in_transit').length}</div>
                <div className="text-sm text-gray-600">In Transit</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-purple-500">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-purple-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">₹45,000</div>
                <div className="text-sm text-gray-600">Today's Revenue</div>
              </div>
            </div>
          </div>
        </div>

        {/* Crowd Meter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">City-wide Crowd Meter</h3>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="w-full h-full rounded-full bg-gray-200">
                  <div 
                    className={`w-full h-full rounded-full ${getCrowdBgColor(crowdPercentage)}`}
                    style={{
                      background: `conic-gradient(${crowdPercentage < 50 ? '#10B981' : crowdPercentage < 80 ? '#F59E0B' : '#EF4444'} ${crowdPercentage * 3.6}deg, #E5E7EB 0deg)`
                    }}
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center">
                      <span className={`text-2xl font-bold ${getCrowdColor(crowdPercentage)}`}>
                        {crowdPercentage}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Overall passenger load</p>
              <p className={`font-semibold ${getCrowdColor(crowdPercentage)}`}>
                {crowdPercentage < 50 ? 'Low' : crowdPercentage < 80 ? 'Moderate' : 'High'} Congestion
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Hourly Passenger Flow</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="passengers" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Route Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Route Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={routeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {routeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Usage']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {routeData.map((entry, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Peak Hour Analysis */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Peak Hour Analysis</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="font-medium text-red-800">Evening Rush</p>
                  <p className="text-sm text-red-600">18:00 - 20:00</p>
                </div>
                <div className="text-red-800 font-bold">320 passengers/hr</div>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-yellow-800">Morning Rush</p>
                  <p className="text-sm text-yellow-600">16:00 - 18:00</p>
                </div>
                <div className="text-yellow-800 font-bold">280 passengers/hr</div>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-blue-800">Early Morning</p>
                  <p className="text-sm text-blue-600">08:00 - 10:00</p>
                </div>
                <div className="text-blue-800 font-bold">250 passengers/hr</div>
              </div>

              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  <h4 className="font-medium text-orange-800">Recommendation</h4>
                </div>
                <p className="text-sm text-orange-700">
                  Consider deploying additional buses on HYD-BLR route during evening rush hours to reduce congestion.
                </p>
                <Link
                  to="/municipal/crowd"
                  className="inline-block mt-3 bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium py-2 px-3 rounded transition-colors"
                >
                  Request Extra Buses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MunicipalDashboard;

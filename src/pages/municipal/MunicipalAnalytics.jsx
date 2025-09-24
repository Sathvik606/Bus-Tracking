import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useBusContext } from '../../store/slices/BusContext';

const MunicipalAnalytics = () => {
  const { routes } = useBusContext();
  const [selectedRoute, setSelectedRoute] = useState(routes[0]?.id || '');

  // Mock analytics data
  const dailyBookings = [
    { time: '06:00', bookings: 45 },
    { time: '07:00', bookings: 68 },
    { time: '08:00', bookings: 89 },
    { time: '09:00', bookings: 72 },
    { time: '10:00', bookings: 56 },
    { time: '11:00', bookings: 43 },
    { time: '12:00', bookings: 67 },
    { time: '13:00', bookings: 78 },
    { time: '14:00', bookings: 65 },
    { time: '15:00', bookings: 82 },
    { time: '16:00', bookings: 95 },
    { time: '17:00', bookings: 110 },
    { time: '18:00', bookings: 125 },
    { time: '19:00', bookings: 98 },
    { time: '20:00', bookings: 76 },
    { time: '21:00', bookings: 54 },
    { time: '22:00', bookings: 32 },
  ];

  const weeklyRoutes = [
    { route: 'HYD-BLR', passengers: 2450, change: '+12%' },
    { route: 'HYD-CHN', passengers: 1890, change: '+8%' },
    { route: 'HYD-MUM', passengers: 1650, change: '+15%' },
    { route: 'HYD-PUN', passengers: 1320, change: '+5%' },
    { route: 'HYD-GOA', passengers: 980, change: '-3%' },
  ];

  const routeMetrics = {
    totalPassengers: 2450,
    averageOccupancy: 78,
    peakHour: '18:00',
    revenue: 185000,
  };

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
              <h1 className="text-2xl font-bold text-gray-900">Route Analytics</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Route Selector */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Select Route for Analysis</h2>
          </div>
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="w-full md:w-1/3 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            {routes.map(route => (
              <option key={route.id} value={route.id}>
                {route.from} → {route.to}
              </option>
            ))}
          </select>
        </div>

        {/* Route Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{routeMetrics.totalPassengers.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Passengers (Week)</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{routeMetrics.averageOccupancy}%</div>
                <div className="text-sm text-gray-600">Average Occupancy</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-500" />
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{routeMetrics.peakHour}</div>
                <div className="text-sm text-gray-600">Peak Hour</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-bold">₹</span>
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">₹{(routeMetrics.revenue / 1000)}K</div>
                <div className="text-sm text-gray-600">Revenue (Week)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Booking Pattern */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Booking Pattern</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyBookings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#F97316" 
                  strokeWidth={3}
                  dot={{ fill: '#F97316', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Route Comparison */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Most Popular Routes (This Week)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyRoutes} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="route" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="passengers" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Route Performance Table */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Weekly Route Performance</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Route</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Passengers</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Occupancy Rate</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Revenue</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Change</th>
                </tr>
              </thead>
              <tbody>
                {weeklyRoutes.map((route, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium text-gray-900">{route.route}</td>
                    <td className="py-4 px-4 text-right text-gray-900">{route.passengers.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right text-gray-900">
                      {Math.round((route.passengers / 3150) * 100)}%
                    </td>
                    <td className="py-4 px-4 text-right text-gray-900">
                      ₹{Math.round(route.passengers * 0.75 / 1000)}K
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className={`font-medium ${
                        route.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {route.change}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MunicipalAnalytics;

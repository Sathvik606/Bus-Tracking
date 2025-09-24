import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BusProvider, IssueProvider } from './store';
import Layout from './components/Layout';
import PassengerDashboard from './pages/passenger/PassengerDashboard';
import SearchResults from './pages/passenger/SearchResults';
import SeatSelection from './pages/passenger/SeatSelection';
import LiveTracking from './pages/passenger/LiveTracking';
import BookingConfirmation from './pages/passenger/BookingConfirmation';
import DriverLogin from './pages/driver/DriverLogin';
import DriverDashboard from './pages/driver/DriverDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminRoutes from './pages/admin/AdminRoutes';
import AdminVehicles from './pages/admin/AdminVehicles';
import AdminStaff from './pages/admin/AdminStaff';
import AdminTrips from './pages/admin/AdminTrips';
import AdminIssues from './pages/admin/AdminIssues';
import MunicipalLogin from './pages/municipal/MunicipalLogin';
import MunicipalDashboard from './pages/municipal/MunicipalDashboard';
import MunicipalAnalytics from './pages/municipal/MunicipalAnalytics';
import MunicipalCrowd from './pages/municipal/MunicipalCrowd';

function App() {
  return (
    <BusProvider>
      <IssueProvider>
        <Router>
          <Layout>
            <Routes>
            {/* Passenger Routes */}
            <Route path="/" element={<PassengerDashboard />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/seats/:tripId" element={<SeatSelection />} />
            <Route path="/tracking/:tripId" element={<LiveTracking />} />
            <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            
            {/* Driver/Conductor Routes */}
            <Route path="/driver/login" element={<DriverLogin />} />
            <Route path="/driver/dashboard" element={<DriverDashboard />} />
            
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/routes" element={<AdminRoutes />} />
            <Route path="/admin/vehicles" element={<AdminVehicles />} />
            <Route path="/admin/staff" element={<AdminStaff />} />
            <Route path="/admin/trips" element={<AdminTrips />} />
            <Route path="/admin/issues" element={<AdminIssues />} />
            
            {/* Municipal Routes */}
            <Route path="/municipal/login" element={<MunicipalLogin />} />
            <Route path="/municipal/dashboard" element={<MunicipalDashboard />} />
            <Route path="/municipal/analytics" element={<MunicipalAnalytics />} />
            <Route path="/municipal/crowd" element={<MunicipalCrowd />} />
          </Routes>
        </Layout>
      </Router>
      </IssueProvider>
    </BusProvider>
  );
}

export default App;
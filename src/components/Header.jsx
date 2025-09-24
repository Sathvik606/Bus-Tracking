import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bus, User, BarChart3 } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Bus className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">BusTracker Pro</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') && !isActive('/admin') && !isActive('/municipal') && !isActive('/driver')
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Book Tickets
            </Link>
            
            <Link
              to="/driver/login"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/driver')
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              <User className="h-4 w-4" />
              <span>Driver</span>
            </Link>
            
            <Link
              to="/admin/login"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/admin')
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <User className="h-4 w-4" />
              <span>Admin</span>
            </Link>
            
            <Link
              to="/municipal/login"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/municipal')
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Municipal</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

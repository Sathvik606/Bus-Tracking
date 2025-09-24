import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, CheckCircle, Clock, MapPin } from 'lucide-react';
import { useIssueContext } from '../../store';

const AdminIssues = () => {
  const { issues, updateIssueStatus } = useIssueContext();

  const handleVerifyIssue = (issueId) => {
    updateIssueStatus(issueId, 'verified');
  };

  const handleResolveIssue = (issueId) => {
    updateIssueStatus(issueId, 'resolved');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'reported':
        return 'bg-orange-100 text-orange-800';
      case 'verified':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getIssueIcon = (type) => {
    switch (type) {
      case 'breakdown':
        return '🔧';
      case 'traffic':
        return '🚦';
      case 'tire_puncture':
        return '🛞';
      case 'medical_emergency':
        return '🚑';
      default:
        return '⚠️';
    }
  };

  const reportedIssues = issues.filter(issue => issue.status === 'reported');
  const verifiedIssues = issues.filter(issue => issue.status === 'verified');
  const resolvedIssues = issues.filter(issue => issue.status === 'resolved');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/admin/dashboard"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Dashboard</span>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Issue Management</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-8 w-8 text-orange-500" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{reportedIssues.length}</div>
                <div className="text-sm text-gray-600">Reported Issues</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{verifiedIssues.length}</div>
                <div className="text-sm text-gray-600">Verified Issues</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{resolvedIssues.length}</div>
                <div className="text-sm text-gray-600">Resolved Issues</div>
              </div>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="space-y-4">
          {issues.map((issue) => (
            <div
              key={issue.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">{getIssueIcon(issue.issueType)}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {issue.issueType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </h3>
                    <p className="text-gray-600 mb-2">{issue.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Reported by: {issue.reportedBy}</span>
                      <span>•</span>
                      <span>Trip ID: {issue.tripId}</span>
                      <span>•</span>
                      <span>{new Date(issue.reportedAt).toLocaleString()}</span>
                    </div>
                    {issue.location && (
                      <div className="flex items-center space-x-1 mt-2 text-sm text-gray-500">
                        <MapPin className="h-4 w-4" />
                        <span>Lat: {issue.location.lat.toFixed(4)}, Lng: {issue.location.lng.toFixed(4)}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                {issue.status === 'reported' && (
                  <button
                    onClick={() => handleVerifyIssue(issue.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Verify Issue</span>
                  </button>
                )}
                {issue.status === 'verified' && (
                  <button
                    onClick={() => handleResolveIssue(issue.id)}
                    className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Mark as Resolved</span>
                  </button>
                )}
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {issues.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Issues Reported</h3>
            <p className="text-gray-600">All systems are running smoothly.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminIssues;

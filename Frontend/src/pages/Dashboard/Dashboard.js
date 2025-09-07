import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    complianceScore: 85,
    totalAnimals: 450,
    activeIncidents: 2,
    lastCheck: 'Today',
    alerts: [
      { type: 'warning', message: 'Low stock of disinfectants in Barn 3' },
      { type: 'error', message: 'Overdue vaccination for Pig Group A' }
    ]
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-semibold">Farm Biosecurity Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span>Welcome, {user?.name || 'User'}</span>
              <button
                onClick={logout}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        
        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Compliance Score</h3>
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full" 
                  style={{ width: `${dashboardData.complianceScore}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {dashboardData.complianceScore}% Compliant
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Total Animals</h3>
            <p className="text-3xl font-bold text-blue-600">
              {dashboardData.totalAnimals}
            </p>
            <p className="text-sm text-gray-500">Pigs: 200, Poultry: 250</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Active Incidents</h3>
            <p className="text-3xl font-bold text-red-600">
              {dashboardData.activeIncidents}
            </p>
            <p className="text-sm text-gray-500">Requires attention</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Last Check</h3>
            <p className="text-lg text-gray-600">
              {dashboardData.lastCheck}
            </p>
            <p className="text-sm text-gray-500">All systems checked</p>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Alerts</h2>
            <div className="space-y-3">
              {dashboardData.alerts.map((alert, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-md ${
                    alert.type === 'warning' 
                      ? 'bg-yellow-50 border border-yellow-200 text-yellow-800'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  <span>{alert.message}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Biosecurity Checklist</h3>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              Start Daily Check
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Incident Report</h3>
            <button className="w-full bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700">
              Report New Incident
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Generate Report</h3>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700">
              Download PDF Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

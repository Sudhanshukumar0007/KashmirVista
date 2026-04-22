import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useSelector(state => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="bg-gray-100 min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white min-h-screen p-4 hidden md:block">
        <h2 className="text-2xl font-bold font-heading mb-8 pt-4 px-2 text-secondary">Admin Panel</h2>
        <nav className="space-y-1">
          <a href="#" className="block px-4 py-3 bg-primary rounded-lg font-medium">Dashboard</a>
          <a href="#" className="block px-4 py-3 hover:bg-gray-800 rounded-lg text-gray-300">Packages</a>
          <a href="#" className="block px-4 py-3 hover:bg-gray-800 rounded-lg text-gray-300">Bookings</a>
          <a href="#" className="block px-4 py-3 hover:bg-gray-800 rounded-lg text-gray-300">Users</a>
          <a href="#" className="block px-4 py-3 hover:bg-gray-800 rounded-lg text-gray-300">Reviews</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-gray-900">Dashboard Overview</h1>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Total Revenue</h3>
            <p className="text-3xl font-bold text-gray-900">₹0</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Total Bookings</h3>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Active Packages</h3>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Total Users</h3>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chart Placeholder */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[300px] flex items-center justify-center">
            <p className="text-gray-400">Revenue Chart (Recharts integration)</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[300px] flex items-center justify-center">
            <p className="text-gray-400">Bookings Chart (Recharts integration)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

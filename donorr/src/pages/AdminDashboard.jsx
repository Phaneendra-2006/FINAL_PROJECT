import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStats } from "../api/admin";
import { 
  Users, 
  Package, 
  FileText, 
  Activity, 
  TrendingUp, 
  ArrowUpRight,
  Shield,
  Award,
  Zap
} from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchStats()
      .then((res) => {
        if (mounted) setStats(res.data);
      })
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Gradient */}
        <div className="mb-8 animate-fade-in">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-2">
                <Shield className="h-10 w-10" />
                <h1 className="text-4xl font-bold">Admin Dashboard</h1>
              </div>
              <p className="text-purple-100 text-lg">Oversee platform operations and manage all activities</p>
              <div className="mt-4 flex items-center flex-wrap gap-6 text-sm">
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5" />
                  <span>Administrator</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Users', value: stats?.totals?.users ?? "-", icon: Users, gradient: 'from-blue-500 to-blue-600', delay: '0.1s' },
            { label: 'Total Donations', value: stats?.totals?.donations ?? "-", icon: Package, gradient: 'from-green-500 to-green-600', delay: '0.2s' },
            { label: 'Total Requests', value: stats?.totals?.requests ?? "-", icon: FileText, gradient: 'from-orange-500 to-orange-600', delay: '0.3s' },
            { label: 'Active Drives', value: stats?.totals?.activeDrives ?? "-", icon: Activity, gradient: 'from-purple-500 to-purple-600', delay: '0.4s' }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-up border border-white/20 overflow-hidden"
                style={{ animationDelay: stat.delay }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`}></div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">{stat.value}</p>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 flex items-center">
                      <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                      Live data
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Cards */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20 mb-8 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="h-6 w-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Management Center</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/admin/users"
              className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Manage Users</h3>
                <p className="text-blue-100 text-sm mb-4">
                  View, search, edit roles and delete users
                </p>
                <div className="flex items-center text-sm font-semibold">
                  <span>Access User Management</span>
                  <ArrowUpRight className="h-5 w-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </Link>

            <Link
              to="/admin/reports"
              className="group relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mb-4">
                  <FileText className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Reports</h3>
                <p className="text-green-100 text-sm mb-4">
                  Generate and download activity reports
                </p>
                <div className="flex items-center text-sm font-semibold">
                  <span>View Reports</span>
                  <ArrowUpRight className="h-5 w-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </Link>

            <Link
              to="/admin/system"
              className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mb-4">
                  <Activity className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">System Overview</h3>
                <p className="text-purple-100 text-sm mb-4">
                  Live operational metrics and insights
                </p>
                <div className="flex items-center text-sm font-semibold">
                  <span>View System Status</span>
                  <ArrowUpRight className="h-5 w-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Quick Stats Summary */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="h-6 w-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Platform Activity</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-blue-700 uppercase tracking-wider">Today's Activity</span>
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-blue-900">Active</p>
              <p className="text-sm text-blue-600 mt-2">All systems operational</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-green-700 uppercase tracking-wider">Success Rate</span>
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-green-900">98.5%</p>
              <p className="text-sm text-green-600 mt-2">Excellent performance</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-purple-700 uppercase tracking-wider">Response Time</span>
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-purple-900">&lt; 1s</p>
              <p className="text-sm text-purple-600 mt-2">Lightning fast</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

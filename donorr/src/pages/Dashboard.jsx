import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { 
  Package, 
  Users, 
  Calendar, 
  Plus,
  TrendingUp,
  Heart,
  Truck,
  AlertCircle,
  ArrowUpRight,
  Activity,
  Award,
  Zap
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  // Redirect admins to admin dashboard
  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  const [stats, setStats] = useState({
    donations: 0,
    requests: 0,
    drives: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch user-specific data based on role
      const [donationsRes, requestsRes, drivesRes] = await Promise.all([
        api.get('/donations/user/my-donations'),
        api.get('/requests/user/my-requests'),
        api.get('/drives')
      ]);

      setStats({
        donations: donationsRes.data.length,
        requests: requestsRes.data.length,
        drives: drivesRes.data.drives.length,
        recentActivity: [
          ...donationsRes.data.slice(0, 3).map(item => ({
            type: 'donation',
            title: item.title,
            status: item.status,
            date: item.createdAt
          })),
          ...requestsRes.data.slice(0, 3).map(item => ({
            type: 'request',
            title: item.title,
            status: item.status,
            date: item.createdAt
          }))
        ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleSpecificContent = () => {
    switch (user.role) {
      case 'donor':
        return {
          title: 'Donor Dashboard',
          description: 'Manage your donations and help those in need',
          primaryAction: {
            text: 'Create Donation',
            link: '/create-donation',
            icon: Plus
          },
          stats: [
            { label: 'My Donations', value: stats.donations, icon: Package, color: 'text-blue-600' },
            { label: 'Active Drives', value: stats.drives, icon: Calendar, color: 'text-green-600' },
            { label: 'Items Donated', value: stats.donations, icon: Heart, color: 'text-red-600' }
          ]
        };
      case 'recipient':
        return {
          title: 'Recipient Dashboard',
          description: 'Track your requests and find help',
          primaryAction: {
            text: 'Create Request',
            link: '/create-request',
            icon: Plus
          },
          stats: [
            { label: 'My Requests', value: stats.requests, icon: Users, color: 'text-blue-600' },
            { label: 'Available Drives', value: stats.drives, icon: Calendar, color: 'text-green-600' },
            { label: 'Items Received', value: 0, icon: Package, color: 'text-red-600' }
          ]
        };
      case 'logistics':
        return {
          title: 'Logistics Dashboard',
          description: 'Coordinate deliveries and manage inventory',
          primaryAction: {
            text: 'View Assignments',
            link: '/logistics',
            icon: Truck
          },
          stats: [
            { label: 'Active Deliveries', value: 0, icon: Truck, color: 'text-blue-600' },
            { label: 'Completed Deliveries', value: 0, icon: TrendingUp, color: 'text-green-600' },
            { label: 'Pending Items', value: 0, icon: AlertCircle, color: 'text-orange-600' }
          ]
        };
      case 'admin':
        return {
          title: 'Admin Dashboard',
          description: 'Oversee platform operations and manage drives',
          primaryAction: {
            text: 'Create Drive',
            link: '/admin/create-drive',
            icon: Plus
          },
          stats: [
            { label: 'Total Donations', value: stats.donations, icon: Package, color: 'text-blue-600' },
            { label: 'Total Requests', value: stats.requests, icon: Users, color: 'text-green-600' },
            { label: 'Active Drives', value: stats.drives, icon: Calendar, color: 'text-red-600' }
          ]
        };
      default:
        return {
          title: 'Dashboard',
          description: 'Welcome to your dashboard',
          primaryAction: null,
          stats: []
        };
    }
  };

  const roleContent = getRoleSpecificContent();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-red-50 to-orange-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-red-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Gradient */}
        <div className="mb-8 animate-fade-in">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-2">
                <Award className="h-8 w-8" />
                <h1 className="text-4xl font-bold">{roleContent.title}</h1>
              </div>
              <p className="text-red-100 text-lg">{roleContent.description}</p>
              <div className="mt-4 flex items-center flex-wrap gap-6 text-sm">
                <div className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Welcome back, {user?.name}!</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
            <div className="flex items-center space-x-2 mb-6">
              <Zap className="h-6 w-6 text-red-600" />
              <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {roleContent.primaryAction && (
                <Link
                  to={roleContent.primaryAction.link}
                  className="group relative overflow-hidden bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <roleContent.primaryAction.icon className="h-8 w-8 mb-3" />
                    <p className="font-semibold text-lg">{roleContent.primaryAction.text}</p>
                    <ArrowUpRight className="h-5 w-5 absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              )}
              <Link
                to="/donations"
                className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <Package className="h-8 w-8 mb-3" />
                  <p className="font-semibold text-lg">Browse Donations</p>
                  <ArrowUpRight className="h-5 w-5 absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
              <Link
                to="/requests"
                className="group relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <Users className="h-8 w-8 mb-3" />
                  <p className="font-semibold text-lg">View Requests</p>
                  <ArrowUpRight className="h-5 w-5 absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
              <Link
                to="/drives"
                className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <Calendar className="h-8 w-8 mb-3" />
                  <p className="font-semibold text-lg">Join Drives</p>
                  <ArrowUpRight className="h-5 w-5 absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {roleContent.stats.map((stat, index) => {
            const Icon = stat.icon;
            const gradients = [
              'from-blue-500 to-blue-600',
              'from-green-500 to-green-600',
              'from-red-500 to-red-600'
            ];
            return (
              <div 
                key={index} 
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-up border border-white/20 overflow-hidden"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradients[index % 3]} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`}></div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${gradients[index % 3]} shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">{stat.value}</p>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 flex items-center">
                      <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                      Updated just now
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 animate-slide-up border border-white/20" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center space-x-2 mb-6">
              <Activity className="h-6 w-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
            </div>
            {stats.recentActivity.length > 0 ? (
              <div className="space-y-3">
                {stats.recentActivity.map((activity, index) => (
                  <div key={index} className="group flex items-center space-x-4 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent p-4 rounded-xl transition-all duration-200 cursor-pointer border border-transparent hover:border-gray-200">
                    <div className={`p-3 rounded-xl shadow-md ${
                      activity.type === 'donation' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-green-500 to-green-600'
                    } group-hover:scale-110 transition-transform`}>
                      {activity.type === 'donation' ? (
                        <Package className="h-5 w-5 text-white" />
                      ) : (
                        <Users className="h-5 w-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{activity.title}</p>
                      <p className="text-sm text-gray-500 flex items-center mt-1">
                        <span className="capitalize">{activity.type}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(activity.date).toLocaleDateString()}</span>
                      </p>
                    </div>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${
                      activity.status === 'available' || activity.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-700 ring-1 ring-yellow-200'
                        : activity.status === 'donated' || activity.status === 'fulfilled'
                        ? 'bg-green-100 text-green-700 ring-1 ring-green-200'
                        : 'bg-gray-100 text-gray-700 ring-1 ring-gray-200'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Activity className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No recent activity</p>
              </div>
            )}
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 animate-slide-up border border-white/20" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center space-x-2 mb-6">
              <AlertCircle className="h-6 w-6 text-red-600" />
              <h2 className="text-2xl font-bold text-gray-900">Emergency Drives</h2>
            </div>
            <div className="space-y-4">
              <div className="group relative overflow-hidden p-6 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                        <AlertCircle className="h-6 w-6" />
                      </div>
                      <h3 className="font-bold text-lg">Hurricane Relief Drive</h3>
                    </div>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">URGENT</span>
                  </div>
                  <p className="text-red-100 mb-3">
                    Urgent need for food, water, and clothing
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/20">
                    <p className="text-sm flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      254 donations
                    </p>
                    <p className="text-sm font-semibold">Ends in 2 days</p>
                  </div>
                </div>
              </div>
              <div className="group relative overflow-hidden p-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                        <Heart className="h-6 w-6" />
                      </div>
                      <h3 className="font-bold text-lg">Winter Clothing Drive</h3>
                    </div>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">ACTIVE</span>
                  </div>
                  <p className="text-orange-100 mb-3">
                    Collecting warm clothing for families in need
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/20">
                    <p className="text-sm flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      142 participants
                    </p>
                    <p className="text-sm font-semibold">Ends in 5 days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

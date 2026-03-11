'use client';
import { useState, useEffect } from 'react';
import { 
  Users, 
  Heart, 
  FileText, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react';

interface DashboardStats {
  totalDonations: number;
  totalVolunteers: number;
  totalBodyReports: number;
  activeCases: number;
  donationAmount: number;
  recentDonations: any[];
  recentReports: any[];
  recentVolunteers: any[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/dashboard-stats', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStats({
          totalDonations: data.dashboard.stats.totalDonations,
          totalVolunteers: data.dashboard.stats.totalVolunteers,
          totalBodyReports: data.dashboard.stats.totalReports,
          activeCases: data.dashboard.stats.activeReports,
          donationAmount: data.dashboard.stats.totalDonationAmount,
          recentDonations: data.dashboard.recentActivity.donations,
          recentReports: data.dashboard.recentActivity.reports,
          recentVolunteers: data.dashboard.recentActivity.volunteers,
        });
      }
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock chart data - in real app, this would come from API
  const donationChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    data: [45000, 52000, 48000, 61000, 55000, 67000]
  };

  const volunteerChartData = {
    labels: ['Active', 'Pending', 'Inactive'],
    data: [stats?.totalVolunteers || 25, 15, 8],
    colors: ['#10b981', '#f59e0b', '#ef4444']
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your platform today.</p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <div className="text-sm text-gray-500 bg-gray-100 px-3 py-2 rounded-lg">
            <Calendar className="h-4 w-4 inline mr-2" />
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Donations */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-500 rounded-xl">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-700">Total Donations</p>
                <p className="text-2xl font-bold text-green-900">₹{stats?.donationAmount?.toLocaleString() || 0}</p>
              </div>
            </div>
            <div className="flex items-center text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm font-semibold">+12.5%</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-green-600">This month</span>
              <span className="text-green-700 font-medium">{stats?.totalDonations || 0} donations</span>
            </div>
            <div className="w-full bg-green-200 rounded-full h-2 mt-2">
              <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{width: '75%'}}></div>
            </div>
          </div>
        </div>

        {/* Active Volunteers */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-500 rounded-xl">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-700">Active Volunteers</p>
                <p className="text-2xl font-bold text-blue-900">{stats?.totalVolunteers || 0}</p>
              </div>
            </div>
            <div className="flex items-center text-blue-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm font-semibold">+8.2%</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-600">This month</span>
              <span className="text-blue-700 font-medium">15 new volunteers</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
              <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{width: '60%'}}></div>
            </div>
          </div>
        </div>

        {/* Cases Handled */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-orange-500 rounded-xl">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-orange-700">Cases Handled</p>
                <p className="text-2xl font-bold text-orange-900">{stats?.totalBodyReports || 0}</p>
              </div>
            </div>
            <div className="flex items-center text-orange-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm font-semibold">+15.3%</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-orange-600">This month</span>
              <span className="text-orange-700 font-medium">{stats?.activeCases || 0} active</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2 mt-2">
              <div className="bg-orange-500 h-2 rounded-full transition-all duration-500" style={{width: '85%'}}></div>
            </div>
          </div>
        </div>

        {/* Response Time */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-500 rounded-xl">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-purple-700">Avg Response</p>
                <p className="text-2xl font-bold text-purple-900">2.3h</p>
              </div>
            </div>
            <div className="flex items-center text-purple-600">
              <TrendingDown className="h-4 w-4 mr-1" />
              <span className="text-sm font-semibold">-18.5%</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-purple-600">Target: &lt;4h</span>
              <span className="text-purple-700 font-medium">Excellent</span>
            </div>
            <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
              <div className="bg-purple-500 h-2 rounded-full transition-all duration-500" style={{width: '92%'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donation Trends */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Donation Trends</h3>
              <p className="text-gray-600 text-sm">Monthly donation performance</p>
            </div>
            <div className="flex items-center space-x-2">
              <LineChart className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-500">Last 6 months</span>
            </div>
          </div>
          
          {/* Custom Line Chart */}
          <div className="relative h-64">
            <svg className="w-full h-full" viewBox="0 0 600 200">
              <defs>
                <linearGradient id="donationGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
              </defs>
              
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="50" y1={40 + i * 30} x2="550" y2={40 + i * 30} stroke="#f3f4f6" strokeWidth="1"/>
              ))}
              
              {/* Chart line */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="50,120 150,100 250,110 350,80 450,90 550,70"
              />
              
              {/* Area fill */}
              <polygon
                fill="url(#donationGradient)"
                points="50,120 150,100 250,110 350,80 450,90 550,70 550,170 50,170"
              />
              
              {/* Data points */}
              {donationChartData.data.map((value, index) => (
                <circle
                  key={index}
                  cx={50 + index * 100}
                  cy={170 - (value / 1000)}
                  r="4"
                  fill="#10b981"
                  className="hover:r-6 transition-all cursor-pointer"
                />
              ))}
              
              {/* Labels */}
              {donationChartData.labels.map((label, index) => (
                <text
                  key={index}
                  x={50 + index * 100}
                  y={190}
                  textAnchor="middle"
                  className="text-xs fill-gray-500"
                >
                  {label}
                </text>
              ))}
            </svg>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Donations</span>
              </div>
              <div className="text-sm text-gray-500">
                Total: ₹{donationChartData.data.reduce((a, b) => a + b, 0).toLocaleString()}
              </div>
            </div>
            <div className="flex items-center text-green-600">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              <span className="text-sm font-semibold">+23.5% vs last period</span>
            </div>
          </div>
        </div>

        {/* Volunteer Distribution */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Volunteer Status</h3>
              <p className="text-gray-600 text-sm">Current distribution</p>
            </div>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          
          {/* Custom Donut Chart */}
          <div className="relative h-48 flex items-center justify-center">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="none"
                stroke="#f3f4f6"
                strokeWidth="12"
              />
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="none"
                stroke="#10b981"
                strokeWidth="12"
                strokeDasharray={`${(volunteerChartData.data[0] / volunteerChartData.data.reduce((a, b) => a + b, 0)) * 377} 377`}
                strokeLinecap="round"
              />
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="12"
                strokeDasharray={`${(volunteerChartData.data[1] / volunteerChartData.data.reduce((a, b) => a + b, 0)) * 377} 377`}
                strokeDashoffset={`-${(volunteerChartData.data[0] / volunteerChartData.data.reduce((a, b) => a + b, 0)) * 377}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{volunteerChartData.data.reduce((a, b) => a + b, 0)}</div>
                <div className="text-sm text-gray-500">Total</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-3 mt-4">
            {volunteerChartData.labels.map((label, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{backgroundColor: volunteerChartData.colors[index]}}
                  ></div>
                  <span className="text-sm text-gray-700">{label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-900">{volunteerChartData.data[index]}</span>
                  <span className="text-xs text-gray-500">
                    ({Math.round((volunteerChartData.data[index] / volunteerChartData.data.reduce((a, b) => a + b, 0)) * 100)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Case Status Bar Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Case Status Overview</h3>
              <p className="text-gray-600 text-sm">Current case distribution</p>
            </div>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          
          {/* Custom Bar Chart */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-sm font-medium text-gray-700">Resolved</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">45</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full transition-all duration-700" style={{width: '75%'}}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-sm font-medium text-gray-700">In Progress</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">23</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full transition-all duration-700" style={{width: '38%'}}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span className="text-sm font-medium text-gray-700">New</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">12</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-yellow-500 h-3 rounded-full transition-all duration-700" style={{width: '20%'}}></div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Total Cases</span>
              <span className="font-semibold text-gray-900">80</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-gray-600">Resolution Rate</span>
              <span className="font-semibold text-green-600">94.2%</span>
            </div>
          </div>
        </div>

        {/* Monthly Performance */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Monthly Performance</h3>
              <p className="text-gray-600 text-sm">Key metrics comparison</p>
            </div>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-6">
            {/* Donations vs Target */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Donations vs Target</span>
                <span className="text-sm text-green-600 font-semibold">112% of target</span>
              </div>
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-1000" style={{width: '112%', maxWidth: '100%'}}></div>
                </div>
                <div className="absolute right-0 top-0 h-4 w-1 bg-gray-400 rounded-full"></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹0</span>
                <span>Target: ₹50,000</span>
              </div>
            </div>
            
            {/* Response Time */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Response Time</span>
                <span className="text-sm text-purple-600 font-semibold">Excellent</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-4 rounded-full transition-all duration-1000" style={{width: '92%'}}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>2.3h avg</span>
                <span>Target: &lt;4h</span>
              </div>
            </div>
            
            {/* Volunteer Engagement */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Volunteer Engagement</span>
                <span className="text-sm text-blue-600 font-semibold">High</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full transition-all duration-1000" style={{width: '85%'}}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>85% active</span>
                <span>Target: 80%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Feed and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
              <p className="text-gray-600 text-sm">Latest updates from your platform</p>
            </div>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {/* Recent Donations */}
            {stats?.recentDonations?.slice(0, 3).map((donation: any, index: number) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-green-50 rounded-xl border border-green-100">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    New donation received
                  </p>
                  <p className="text-sm text-gray-600">
                    ₹{donation.amount?.toLocaleString()} from {donation.name}
                  </p>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(donation.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
            
            {/* Recent Reports */}
            {stats?.recentReports?.slice(0, 2).map((report: any, index: number) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-orange-50 rounded-xl border border-orange-100">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Case {report.caseId} updated
                  </p>
                  <p className="text-sm text-gray-600">
                    {report.city}, {report.state}
                  </p>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(report.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
            
            {/* Fallback for empty data */}
            {(!stats?.recentDonations?.length && !stats?.recentReports?.length) && (
              <div className="text-center py-8">
                <Activity className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No recent activity</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats & Actions */}
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Cases Resolved</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">94.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-700">Avg Response</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">2.3h</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-purple-500" />
                  <span className="text-sm text-gray-700">Active Volunteers</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{stats?.totalVolunteers || 0}</span>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
            <div className="flex items-center space-x-2 mb-4">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold text-red-900">Emergency</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-800">1800-123-456</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-800">emergency@mokshaseva.org</span>
              </div>
              <button className="w-full mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                Report Emergency
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
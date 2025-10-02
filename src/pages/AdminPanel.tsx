import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  Users, 
  Calendar, 
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Eye,
  MessageSquare,
  Settings,
  Download,
  Filter,
  Search
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const AdminPanel: React.FC = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('analytics')
  const [timeRange, setTimeRange] = useState('30d')
  
  const [analytics, setAnalytics] = useState({
    totalUsers: 12847,
    totalEvents: 156,
    totalRevenue: 2450000,
    activeEvents: 23,
    newUsersThisMonth: 1247,
    eventCompletionRate: 94.2,
    averageEventSize: 245,
    customerSatisfaction: 4.7
  })

  const recentEvents = [
    {
      id: 1,
      title: 'Tech Conference 2024',
      organizer: 'Sarah Johnson',
      attendees: 450,
      status: 'ongoing',
      startDate: '2024-11-15',
      revenue: 45000,
      satisfaction: 4.8
    },
    {
      id: 2,
      title: 'Innovation Summit',
      organizer: 'Michael Chen',
      attendees: 320,
      status: 'completed',
      startDate: '2024-11-10',
      revenue: 32000,
      satisfaction: 4.6
    },
    {
      id: 3,
      title: 'Startup Showcase',
      organizer: 'Emily Davis',
      attendees: 180,
      status: 'upcoming',
      startDate: '2024-11-25',
      revenue: 18000,
      satisfaction: null
    }
  ]

  const userActivity = [
    {
      id: 1,
      type: 'registration',
      user: 'John Smith',
      role: 'attendee',
      action: 'Registered for Tech Conference 2024',
      timestamp: '2 minutes ago'
    },
    {
      id: 2,
      type: 'event_creation',
      user: 'Sarah Johnson',
      role: 'organizer',
      action: 'Created new event: Workshop Series',
      timestamp: '15 minutes ago'
    },
    {
      id: 3,
      type: 'sponsorship',
      user: 'TechCorp Inc.',
      role: 'sponsor',
      action: 'Applied for Gold sponsorship',
      timestamp: '1 hour ago'
    },
    {
      id: 4,
      type: 'feedback',
      user: 'Alice Johnson',
      role: 'attendee',
      action: 'Submitted feedback for Innovation Summit',
      timestamp: '2 hours ago'
    }
  ]

  const sosAlerts = [
    {
      id: 1,
      event: 'Tech Conference 2024',
      user: 'Mark Wilson',
      role: 'attendee',
      message: 'Medical emergency in Hall A',
      priority: 'critical',
      status: 'resolved',
      timestamp: '3 hours ago',
      resolvedBy: 'Event Security'
    },
    {
      id: 2,
      event: 'Innovation Summit',
      user: 'Catering Plus',
      role: 'vendor',
      message: 'Equipment malfunction in kitchen',
      priority: 'high',
      status: 'active',
      timestamp: '1 hour ago',
      resolvedBy: null
    }
  ]

  const systemMetrics = [
    { name: 'Server Uptime', value: '99.9%', status: 'good' },
    { name: 'Response Time', value: '120ms', status: 'good' },
    { name: 'Database Load', value: '45%', status: 'good' },
    { name: 'Storage Usage', value: '67%', status: 'warning' },
    { name: 'Active Connections', value: '2,847', status: 'good' },
    { name: 'Error Rate', value: '0.02%', status: 'good' }
  ]

  const StatCard: React.FC<{
    title: string
    value: string | number
    icon: React.ReactNode
    color: string
    change?: string
    prefix?: string
    suffix?: string
  }> = ({ title, value, icon, color, change, prefix = '', suffix = '' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
          </p>
          {change && <p className={`text-sm mt-1 ${color}`}>{change}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color.includes('green') ? 'bg-green-100' : color.includes('blue') ? 'bg-blue-100' : color.includes('purple') ? 'bg-purple-100' : 'bg-yellow-100'}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing':
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
      case 'resolved':
        return 'bg-blue-100 text-blue-800'
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getSystemStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600'
      case 'warning':
        return 'text-yellow-600'
      case 'error':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Monitor platform performance, manage events, and oversee system health.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value={analytics.totalUsers}
            icon={<Users className="w-6 h-6 text-blue-600" />}
            color="text-blue-600"
            change={`+${analytics.newUsersThisMonth} this month`}
          />
          <StatCard
            title="Total Events"
            value={analytics.totalEvents}
            icon={<Calendar className="w-6 h-6 text-green-600" />}
            color="text-green-600"
            change={`${analytics.activeEvents} active`}
          />
          <StatCard
            title="Platform Revenue"
            value={analytics.totalRevenue}
            icon={<DollarSign className="w-6 h-6 text-purple-600" />}
            color="text-purple-600"
            prefix="$"
            change="+18% vs last month"
          />
          <StatCard
            title="Satisfaction"
            value={analytics.customerSatisfaction}
            icon={<TrendingUp className="w-6 h-6 text-yellow-600" />}
            color="text-yellow-600"
            suffix="/5"
            change={`${analytics.eventCompletionRate}% completion rate`}
          />
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['analytics', 'events', 'users', 'sos', 'system'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'sos' ? 'SOS Alerts' : tab}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Analytics */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">Platform Analytics</h2>
                    <div className="flex items-center space-x-2">
                      <select 
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                      >
                        <option value="7d">Last 7 days</option>
                        <option value="30d">Last 30 days</option>
                        <option value="90d">Last 90 days</option>
                        <option value="1y">Last year</option>
                      </select>
                      <button className="text-gray-400 hover:text-gray-600">
                        <Download size={20} />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{analytics.averageEventSize}</div>
                      <div className="text-sm text-gray-600">Avg Event Size</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 mb-2">{analytics.eventCompletionRate}%</div>
                      <div className="text-sm text-gray-600">Completion Rate</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Recent Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 mt-8"
              >
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Events</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recentEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{event.title}</h3>
                          <p className="text-sm text-gray-600">by {event.organizer}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span>{event.attendees} attendees</span>
                            <span>${event.revenue.toLocaleString()} revenue</span>
                            {event.satisfaction && <span>⭐ {event.satisfaction}/5</span>}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                            {event.status}
                          </span>
                          <div className="text-sm text-gray-600 mt-1">
                            {new Date(event.startDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* System Health */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">System Health</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {systemMetrics.map((metric, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{metric.name}</span>
                        <span className={`font-semibold ${getSystemStatusColor(metric.status)}`}>
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 mt-6"
              >
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {userActivity.slice(0, 4).map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">
                            {activity.user} • {activity.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'sos' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">SOS Alerts</h2>
                <div className="flex items-center space-x-2">
                  <button className="text-gray-400 hover:text-gray-600">
                    <Filter size={20} />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Search size={20} />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {sosAlerts.map((alert) => (
                  <div key={alert.id} className={`border-l-4 p-4 rounded-lg ${
                    alert.priority === 'critical' ? 'border-red-500 bg-red-50' :
                    alert.priority === 'high' ? 'border-orange-500 bg-orange-50' :
                    'border-yellow-500 bg-yellow-50'
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{alert.event}</h3>
                        <p className="text-sm text-gray-600">
                          {alert.user} ({alert.role})
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(alert.priority)}`}>
                          {alert.priority}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                          {alert.status}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-900 mb-3">{alert.message}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div>{alert.timestamp}</div>
                      <div>
                        {alert.resolvedBy ? (
                          <span>Resolved by {alert.resolvedBy}</span>
                        ) : (
                          <button className="text-blue-600 hover:text-blue-800 font-medium">
                            Take Action
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'events' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Event Management</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{event.title}</h3>
                      <p className="text-sm text-gray-600">Organized by {event.organizer}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span>{event.attendees} attendees</span>
                        <span>${event.revenue.toLocaleString()} revenue</span>
                        <span>{new Date(event.startDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye size={16} />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <Settings size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">User Activity</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {userActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium">{activity.user.charAt(0)}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{activity.user}</h4>
                        <p className="text-sm text-gray-600">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                        {activity.role}
                      </span>
                      <div className="text-sm text-gray-500 mt-1">{activity.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'system' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">System Metrics</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {systemMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900">{metric.name}</span>
                      <span className={`font-bold ${getSystemStatusColor(metric.status)}`}>
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">System Actions</h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <Download className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Export System Logs</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <Settings className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">System Configuration</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-gray-900">Performance Reports</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <span className="font-medium text-gray-900">Alert Management</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel

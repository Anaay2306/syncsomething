import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Users, 
  Package, 
  Award, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Bell,
  BarChart3,
  Settings,
  MessageSquare
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const OrganizerDashboard: React.FC = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({
    totalEvents: 12,
    totalAttendees: 1247,
    activeVendors: 8,
    totalSponsors: 15,
    pendingTasks: 23,
    completedTasks: 156,
    revenue: 125000,
    satisfaction: 4.8
  })

  const recentActivities = [
    {
      id: 1,
      type: 'event',
      message: 'Tech Conference 2024 registration opened',
      time: '2 hours ago',
      icon: <Calendar className="w-4 h-4 text-blue-500" />
    },
    {
      id: 2,
      type: 'vendor',
      message: 'Catering vendor uploaded menu for approval',
      time: '4 hours ago',
      icon: <Package className="w-4 h-4 text-green-500" />
    },
    {
      id: 3,
      type: 'sponsor',
      message: 'New sponsor application from TechCorp',
      time: '6 hours ago',
      icon: <Award className="w-4 h-4 text-yellow-500" />
    },
    {
      id: 4,
      type: 'attendee',
      message: '50 new registrations for Workshop Series',
      time: '8 hours ago',
      icon: <Users className="w-4 h-4 text-purple-500" />
    }
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: 'Tech Conference 2024',
      date: '2024-11-15',
      attendees: 450,
      status: 'published',
      progress: 85
    },
    {
      id: 2,
      title: 'Workshop Series',
      date: '2024-11-20',
      attendees: 120,
      status: 'draft',
      progress: 60
    },
    {
      id: 3,
      title: 'Networking Event',
      date: '2024-11-25',
      attendees: 200,
      status: 'published',
      progress: 95
    }
  ]

  const pendingTasks = [
    {
      id: 1,
      title: 'Review catering menu',
      vendor: 'Delicious Catering',
      dueDate: '2024-10-05',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Approve stage setup',
      vendor: 'Event Productions',
      dueDate: '2024-10-06',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Finalize speaker lineup',
      vendor: 'Speaker Bureau',
      dueDate: '2024-10-07',
      priority: 'high'
    }
  ]

  const StatCard: React.FC<{
    title: string
    value: string | number
    change: string
    icon: React.ReactNode
    color: string
  }> = ({ title, value, change, icon, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className={`text-sm mt-1 ${color}`}>{change}</p>
        </div>
        <div className={`p-3 rounded-lg ${color.includes('green') ? 'bg-green-100' : color.includes('blue') ? 'bg-blue-100' : color.includes('purple') ? 'bg-purple-100' : 'bg-yellow-100'}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.full_name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your events today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Events"
            value={stats.totalEvents}
            change="+2 this month"
            icon={<Calendar className="w-6 h-6 text-blue-600" />}
            color="text-blue-600"
          />
          <StatCard
            title="Total Attendees"
            value={stats.totalAttendees.toLocaleString()}
            change="+12% from last month"
            icon={<Users className="w-6 h-6 text-green-600" />}
            color="text-green-600"
          />
          <StatCard
            title="Active Vendors"
            value={stats.activeVendors}
            change="+3 new vendors"
            icon={<Package className="w-6 h-6 text-purple-600" />}
            color="text-purple-600"
          />
          <StatCard
            title="Revenue"
            value={`$${(stats.revenue / 1000).toFixed(0)}K`}
            change="+18% from last month"
            icon={<TrendingUp className="w-6 h-6 text-yellow-600" />}
            color="text-yellow-600"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
                  <button className="btn-primary flex items-center space-x-2">
                    <Plus size={16} />
                    <span>New Event</span>
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{event.title}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(event.date).toLocaleDateString()} • {event.attendees} attendees
                        </p>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Progress</span>
                            <span className="text-gray-900">{event.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${event.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === 'published' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Pending Tasks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Pending Tasks</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {pendingTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{task.title}</h3>
                        <p className="text-sm text-gray-600">
                          {task.vendor} • Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.priority === 'high' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {task.priority}
                        </span>
                        <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Create New Event</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <Users className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">Manage Attendees</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <Package className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-gray-900">Vendor Management</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <BarChart3 className="w-5 h-5 text-yellow-600" />
                    <span className="font-medium text-gray-900">View Analytics</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <Bell className="w-5 h-5 text-red-600" />
                    <span className="font-medium text-gray-900">Send Announcement</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {activity.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* SOS Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-red-50 border border-red-200 rounded-xl p-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="text-lg font-semibold text-red-900">SOS Alerts</h3>
              </div>
              <p className="text-sm text-red-700 mb-4">
                No active emergency alerts. All events are running smoothly.
              </p>
              <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200">
                Emergency Dashboard
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrganizerDashboard

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Award, 
  TrendingUp, 
  Eye, 
  Users, 
  BarChart3,
  DollarSign,
  Target,
  Calendar,
  Upload,
  FileImage,
  ExternalLink,
  Plus,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const SponsorDashboard: React.FC = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  
  const [stats, setStats] = useState({
    totalSpent: 45000,
    activeEvents: 3,
    totalImpressions: 125000,
    boothVisits: 2340,
    leadGenerated: 156,
    roi: 285,
    clickThrough: 4.2,
    brandAwareness: 78
  })

  const sponsoredEvents = [
    {
      id: 1,
      title: 'Tech Conference 2024',
      tier: 'Gold',
      amount: 15000,
      status: 'active',
      startDate: '2024-11-15',
      endDate: '2024-11-17',
      impressions: 45000,
      boothVisits: 890,
      leads: 67,
      roi: 320
    },
    {
      id: 2,
      title: 'Innovation Summit',
      tier: 'Platinum',
      amount: 25000,
      status: 'active',
      startDate: '2024-11-20',
      endDate: '2024-11-22',
      impressions: 65000,
      boothVisits: 1200,
      leads: 89,
      roi: 280
    },
    {
      id: 3,
      title: 'Startup Showcase',
      tier: 'Silver',
      amount: 5000,
      status: 'completed',
      startDate: '2024-10-01',
      endDate: '2024-10-03',
      impressions: 15000,
      boothVisits: 250,
      leads: 23,
      roi: 240
    }
  ]

  const applications = [
    {
      id: 1,
      eventTitle: 'AI & Machine Learning Expo',
      organizer: 'TechEvents Inc.',
      requestedTier: 'Gold',
      amount: 18000,
      status: 'pending',
      submittedAt: '2024-10-01',
      expectedAttendees: 2500,
      targetAudience: 'Tech Professionals, AI Researchers'
    },
    {
      id: 2,
      eventTitle: 'Digital Marketing Conference',
      organizer: 'Marketing Pro',
      requestedTier: 'Silver',
      amount: 8000,
      status: 'approved',
      submittedAt: '2024-09-28',
      expectedAttendees: 1200,
      targetAudience: 'Marketing Professionals, Business Owners'
    },
    {
      id: 3,
      eventTitle: 'Blockchain Summit 2024',
      organizer: 'Crypto Events',
      requestedTier: 'Platinum',
      amount: 30000,
      status: 'rejected',
      submittedAt: '2024-09-25',
      expectedAttendees: 3000,
      targetAudience: 'Blockchain Developers, Investors'
    }
  ]

  const promotionalMaterials = [
    {
      id: 1,
      name: 'Company Logo - High Res',
      type: 'image',
      size: '2.3 MB',
      uploadedAt: '2024-09-15',
      usedIn: ['Tech Conference 2024', 'Innovation Summit']
    },
    {
      id: 2,
      name: 'Product Brochure 2024',
      type: 'pdf',
      size: '5.1 MB',
      uploadedAt: '2024-09-10',
      usedIn: ['Tech Conference 2024']
    },
    {
      id: 3,
      name: 'Brand Guidelines',
      type: 'pdf',
      size: '3.8 MB',
      uploadedAt: '2024-09-05',
      usedIn: ['All Events']
    }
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
        <div className={`p-3 rounded-lg ${color.includes('green') ? 'bg-green-100' : color.includes('blue') ? 'bg-blue-100' : color.includes('yellow') ? 'bg-yellow-100' : 'bg-purple-100'}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  )

  const getTierColor = (tier: string) => {
    switch (tier.toLowerCase()) {
      case 'platinum':
        return 'bg-gray-100 text-gray-800 border-gray-300'
      case 'gold':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'silver':
        return 'bg-gray-100 text-gray-600 border-gray-300'
      case 'bronze':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'active':
      case 'completed':
        return <CheckCircle size={16} />
      case 'pending':
        return <Clock size={16} />
      case 'rejected':
        return <XCircle size={16} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.full_name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Track your sponsorship performance and manage promotional materials.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Investment"
            value={stats.totalSpent}
            icon={<DollarSign className="w-6 h-6 text-green-600" />}
            color="text-green-600"
            prefix="$"
            change="+12% this quarter"
          />
          <StatCard
            title="Total Impressions"
            value={stats.totalImpressions}
            icon={<Eye className="w-6 h-6 text-blue-600" />}
            color="text-blue-600"
            change="+25% vs last month"
          />
          <StatCard
            title="Booth Visits"
            value={stats.boothVisits}
            icon={<Users className="w-6 h-6 text-purple-600" />}
            color="text-purple-600"
            change="+18% engagement"
          />
          <StatCard
            title="ROI"
            value={stats.roi}
            icon={<TrendingUp className="w-6 h-6 text-yellow-600" />}
            color="text-yellow-600"
            suffix="%"
            change="Above industry avg"
          />
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['overview', 'events', 'applications', 'materials'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Performance Chart */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">Performance Overview</h2>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">{stats.clickThrough}%</div>
                      <div className="text-sm text-gray-600">Click-through Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">{stats.leadGenerated}</div>
                      <div className="text-sm text-gray-600">Leads Generated</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">{stats.brandAwareness}%</div>
                      <div className="text-sm text-gray-600">Brand Awareness</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.activeEvents}</div>
                      <div className="text-sm text-gray-600">Active Events</div>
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
                  <h2 className="text-xl font-semibold text-gray-900">Recent Sponsorships</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {sponsoredEvents.slice(0, 3).map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{event.title}</h3>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getTierColor(event.tier)}`}>
                              {event.tier} Sponsor
                            </span>
                            <span>${event.amount.toLocaleString()}</span>
                            <span>{event.impressions.toLocaleString()} impressions</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">{event.roi}% ROI</div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                            {event.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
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
                      <Plus className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-900">Apply for New Event</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                      <Upload className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-gray-900">Upload Materials</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                      <BarChart3 className="w-5 h-5 text-purple-600" />
                      <span className="font-medium text-gray-900">View Analytics</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200">
                      <Target className="w-5 h-5 text-yellow-600" />
                      <span className="font-medium text-gray-900">Campaign Manager</span>
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Top Performing Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">Top Performers</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {sponsoredEvents
                      .sort((a, b) => b.roi - a.roi)
                      .slice(0, 3)
                      .map((event, index) => (
                        <div key={event.id} className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            index === 0 ? 'bg-yellow-100 text-yellow-800' :
                            index === 1 ? 'bg-gray-100 text-gray-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{event.title}</h4>
                            <p className="text-sm text-gray-600">{event.roi}% ROI</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Sponsored Events</h2>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus size={16} />
                  <span>Apply for Event</span>
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {sponsoredEvents.map((event) => (
                  <div key={event.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className={`px-3 py-1 rounded-full border text-sm font-medium ${getTierColor(event.tier)}`}>
                            {event.tier} Sponsor
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                            {event.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">${event.amount.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Investment</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-blue-600">{event.impressions.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Impressions</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-green-600">{event.boothVisits}</div>
                        <div className="text-sm text-gray-600">Booth Visits</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-purple-600">{event.leads}</div>
                        <div className="text-sm text-gray-600">Leads</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-yellow-600">{event.roi}%</div>
                        <div className="text-sm text-gray-600">ROI</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Calendar size={14} className="mr-1" />
                          {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'applications' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Sponsorship Applications</h2>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {applications.map((app) => (
                  <div key={app.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{app.eventTitle}</h3>
                        <p className="text-gray-600">by {app.organizer}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(app.status)}
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">Requested Tier</div>
                        <div className={`inline-block px-2 py-1 rounded-full border text-sm font-medium mt-1 ${getTierColor(app.requestedTier)}`}>
                          {app.requestedTier}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Investment</div>
                        <div className="text-lg font-bold text-gray-900">${app.amount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Expected Attendees</div>
                        <div className="text-lg font-bold text-gray-900">{app.expectedAttendees.toLocaleString()}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm text-gray-600 mb-1">Target Audience</div>
                      <div className="text-gray-900">{app.targetAudience}</div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div>Submitted: {new Date(app.submittedAt).toLocaleDateString()}</div>
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        View Application
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'materials' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Promotional Materials</h2>
                <button className="btn-primary flex items-center space-x-2">
                  <Upload size={16} />
                  <span>Upload Material</span>
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {promotionalMaterials.map((material) => (
                  <div key={material.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <FileImage size={24} className="text-gray-400" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{material.name}</h4>
                        <p className="text-sm text-gray-600">{material.size}</p>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-600 mb-3">
                      <div>Uploaded: {material.uploadedAt}</div>
                      <div>Used in: {Array.isArray(material.usedIn) ? material.usedIn.join(', ') : material.usedIn}</div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm">
                        View
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upload Area */}
              <div className="mt-8 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload New Material</h3>
                <p className="text-gray-600 mb-4">
                  Drag and drop your files here, or click to browse
                </p>
                <button className="btn-primary">
                  Choose Files
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default SponsorDashboard

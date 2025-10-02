import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Package, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Upload,
  MessageSquare,
  FileText,
  Calendar,
  User,
  Download,
  Eye,
  Send,
  Paperclip
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const VendorDashboard: React.FC = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('tasks')
  const [chatMessage, setChatMessage] = useState('')
  
  const [stats, setStats] = useState({
    totalTasks: 15,
    completedTasks: 12,
    pendingTasks: 3,
    overdueTasks: 0,
    totalEvents: 5,
    activeChats: 3
  })

  const tasks = [
    {
      id: 1,
      title: 'Setup Main Stage Audio System',
      event: 'Tech Conference 2024',
      dueDate: '2024-10-05',
      priority: 'high',
      status: 'in_progress',
      description: 'Install and test complete audio system for main stage including microphones, speakers, and mixing console.',
      organizer: 'Sarah Johnson',
      files: [
        { name: 'stage_layout.pdf', size: '2.3 MB', uploaded: true },
        { name: 'audio_requirements.docx', size: '1.1 MB', uploaded: true }
      ],
      messages: 3
    },
    {
      id: 2,
      title: 'Catering Menu Finalization',
      event: 'Workshop Series',
      dueDate: '2024-10-06',
      priority: 'medium',
      status: 'pending',
      description: 'Prepare and submit final catering menu with dietary options and pricing breakdown.',
      organizer: 'Michael Chen',
      files: [
        { name: 'menu_draft.pdf', size: '1.8 MB', uploaded: false }
      ],
      messages: 1
    },
    {
      id: 3,
      title: 'Security Personnel Deployment',
      event: 'Networking Event',
      dueDate: '2024-10-07',
      priority: 'high',
      status: 'completed',
      description: 'Deploy security team and establish checkpoints at all entry/exit points.',
      organizer: 'Emily Davis',
      files: [
        { name: 'security_plan.pdf', size: '3.2 MB', uploaded: true },
        { name: 'personnel_list.xlsx', size: '0.8 MB', uploaded: true }
      ],
      messages: 5
    }
  ]

  const chatMessages = [
    {
      id: 1,
      sender: 'Sarah Johnson',
      message: 'Hi! Can you confirm the audio setup timeline for tomorrow?',
      time: '10:30 AM',
      isOrganizer: true
    },
    {
      id: 2,
      sender: 'You',
      message: 'Yes, we\'ll start setup at 8 AM and complete testing by 11 AM.',
      time: '10:35 AM',
      isOrganizer: false
    },
    {
      id: 3,
      sender: 'Sarah Johnson',
      message: 'Perfect! Please upload the final equipment list when ready.',
      time: '10:40 AM',
      isOrganizer: true
    }
  ]

  const recentFiles = [
    {
      id: 1,
      name: 'stage_layout_v2.pdf',
      size: '2.3 MB',
      uploadedAt: '2 hours ago',
      task: 'Setup Main Stage Audio System',
      status: 'approved'
    },
    {
      id: 2,
      name: 'equipment_checklist.xlsx',
      size: '1.5 MB',
      uploadedAt: '4 hours ago',
      task: 'Setup Main Stage Audio System',
      status: 'pending'
    },
    {
      id: 3,
      name: 'security_protocols.docx',
      size: '2.1 MB',
      uploadedAt: '1 day ago',
      task: 'Security Personnel Deployment',
      status: 'approved'
    }
  ]

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // In a real app, this would send the message via API
      console.log('Sending message:', chatMessage)
      setChatMessage('')
    }
  }

  const handleFileUpload = (taskId: number) => {
    // In a real app, this would handle file upload
    console.log('Uploading file for task:', taskId)
  }

  const StatCard: React.FC<{
    title: string
    value: string | number
    icon: React.ReactNode
    color: string
    subtitle?: string
  }> = ({ title, value, icon, color, subtitle }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && <p className={`text-sm mt-1 ${color}`}>{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color.includes('green') ? 'bg-green-100' : color.includes('blue') ? 'bg-blue-100' : color.includes('yellow') ? 'bg-yellow-100' : 'bg-red-100'}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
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
            Manage your tasks, upload files, and communicate with event organizers.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Tasks"
            value={stats.totalTasks}
            icon={<Package className="w-6 h-6 text-blue-600" />}
            color="text-blue-600"
            subtitle={`${stats.activeChats} active chats`}
          />
          <StatCard
            title="Completed"
            value={stats.completedTasks}
            icon={<CheckCircle className="w-6 h-6 text-green-600" />}
            color="text-green-600"
            subtitle="80% completion rate"
          />
          <StatCard
            title="In Progress"
            value={stats.pendingTasks}
            icon={<Clock className="w-6 h-6 text-yellow-600" />}
            color="text-yellow-600"
            subtitle="On track"
          />
          <StatCard
            title="Events"
            value={stats.totalEvents}
            icon={<Calendar className="w-6 h-6 text-purple-600" />}
            color="text-purple-600"
            subtitle="This month"
          />
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['tasks', 'files', 'chat'].map((tab) => (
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
        {activeTab === 'tasks' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Tasks List */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">My Tasks</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-6">
                    {tasks.map((task) => (
                      <div key={task.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{task.event}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                              {task.status.replace('_', ' ')}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{task.description}</p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <User size={14} className="mr-1" />
                              {task.organizer}
                            </div>
                            <div className="flex items-center">
                              <Calendar size={14} className="mr-1" />
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </div>
                            <div className="flex items-center">
                              <MessageSquare size={14} className="mr-1" />
                              {task.messages} messages
                            </div>
                          </div>
                        </div>

                        {/* Files */}
                        <div className="border-t border-gray-200 pt-4">
                          <h4 className="font-medium text-gray-900 mb-3">Files</h4>
                          <div className="space-y-2">
                            {task.files.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <FileText size={16} className="text-gray-400" />
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                    <p className="text-xs text-gray-500">{file.size}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {file.uploaded ? (
                                    <>
                                      <button className="text-blue-600 hover:text-blue-800">
                                        <Eye size={16} />
                                      </button>
                                      <button className="text-green-600 hover:text-green-800">
                                        <Download size={16} />
                                      </button>
                                    </>
                                  ) : (
                                    <button 
                                      onClick={() => handleFileUpload(task.id)}
                                      className="text-blue-600 hover:text-blue-800"
                                    >
                                      <Upload size={16} />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <button className="mt-3 w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-center text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors duration-200">
                            <Upload size={20} className="mx-auto mb-2" />
                            Upload Additional Files
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* SOS Alert */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-red-50 border border-red-200 rounded-xl p-6"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <h3 className="text-lg font-semibold text-red-900">Emergency Alert</h3>
                </div>
                <p className="text-sm text-red-700 mb-4">
                  Need immediate assistance with your tasks? Send an SOS alert to event organizers.
                </p>
                <button className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold">
                  🆘 Send SOS Alert
                </button>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completion Rate</span>
                    <span className="font-semibold text-green-600">80%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">On-Time Delivery</span>
                    <span className="font-semibold text-blue-600">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Client Rating</span>
                    <span className="font-semibold text-yellow-600">4.8/5</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'files' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Recent Files</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentFiles.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <FileText size={24} className="text-gray-400" />
                      <div>
                        <h4 className="font-medium text-gray-900">{file.name}</h4>
                        <p className="text-sm text-gray-600">{file.task}</p>
                        <p className="text-xs text-gray-500">{file.size} • {file.uploadedAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        file.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {file.status}
                      </span>
                      <button className="text-blue-600 hover:text-blue-800">
                        <Download size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 h-96 flex flex-col"
              >
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Chat with Sarah Johnson</h3>
                  <p className="text-sm text-gray-600">Tech Conference 2024 Organizer</p>
                </div>
                
                <div className="flex-1 p-4 overflow-y-auto">
                  <div className="space-y-4">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.isOrganizer ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          msg.isOrganizer 
                            ? 'bg-gray-100 text-gray-900' 
                            : 'bg-blue-600 text-white'
                        }`}>
                          <p className="text-sm">{msg.message}</p>
                          <p className={`text-xs mt-1 ${
                            msg.isOrganizer ? 'text-gray-500' : 'text-blue-100'
                          }`}>
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-gray-600">
                      <Paperclip size={20} />
                    </button>
                    <input
                      type="text"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Chat List */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Active Chats</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-3">
                    {['Sarah Johnson', 'Michael Chen', 'Emily Davis'].map((organizer, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-medium">{organizer.charAt(0)}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{organizer}</h4>
                          <p className="text-sm text-gray-600">Event Organizer</p>
                        </div>
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VendorDashboard

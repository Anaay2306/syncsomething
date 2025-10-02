import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  QrCode, 
  Trophy, 
  Star, 
  Clock, 
  MapPin,
  Users,
  Award,
  Zap,
  Target,
  Gift,
  TrendingUp,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import AIChatbot from '../components/features/AIChatbot'

const AttendeeDashboard: React.FC = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [qrCode, setQrCode] = useState('')
  
  const [gamificationData, setGamificationData] = useState({
    level: 7,
    points: 2450,
    nextLevelPoints: 3000,
    badges: [
      { id: 1, name: 'Early Bird', icon: '🐦', earned: true, description: 'Registered for 5 events early' },
      { id: 2, name: 'Networking Pro', icon: '🤝', earned: true, description: 'Connected with 50+ attendees' },
      { id: 3, name: 'Feedback Champion', icon: '⭐', earned: true, description: 'Provided feedback for 10 sessions' },
      { id: 4, name: 'Perfect Attendance', icon: '🎯', earned: false, description: 'Attend all sessions in an event' },
      { id: 5, name: 'Social Butterfly', icon: '🦋', earned: false, description: 'Visit 20 sponsor booths' }
    ],
    streak: 12,
    rank: 156
  })

  const upcomingEvents = [
    {
      id: 1,
      title: 'Tech Conference 2024',
      date: '2024-11-15',
      time: '09:00 AM',
      location: 'Convention Center',
      status: 'registered',
      sessions: 8,
      checkedIn: 0
    },
    {
      id: 2,
      title: 'Workshop Series',
      date: '2024-11-20',
      time: '02:00 PM',
      location: 'Innovation Hub',
      status: 'registered',
      sessions: 4,
      checkedIn: 0
    }
  ]

  const todaySchedule = [
    {
      id: 1,
      title: 'Opening Keynote',
      time: '09:00 AM',
      duration: '60 min',
      speaker: 'Dr. Sarah Johnson',
      location: 'Main Hall',
      status: 'upcoming',
      points: 50
    },
    {
      id: 2,
      title: 'AI in Healthcare Workshop',
      time: '10:30 AM',
      duration: '90 min',
      speaker: 'Prof. Michael Chen',
      location: 'Workshop Room A',
      status: 'upcoming',
      points: 75
    },
    {
      id: 3,
      title: 'Networking Lunch',
      time: '12:00 PM',
      duration: '60 min',
      speaker: '',
      location: 'Cafeteria',
      status: 'upcoming',
      points: 25
    }
  ]

  const achievements = [
    {
      id: 1,
      title: 'Session Completed',
      description: 'Attended "Introduction to Machine Learning"',
      points: 50,
      time: '2 hours ago',
      icon: <CheckCircle className="w-5 h-5 text-green-500" />
    },
    {
      id: 2,
      title: 'Feedback Submitted',
      description: 'Provided valuable feedback for keynote session',
      points: 25,
      time: '4 hours ago',
      icon: <Star className="w-5 h-5 text-yellow-500" />
    },
    {
      id: 3,
      title: 'Badge Earned',
      description: 'Unlocked "Networking Pro" badge',
      points: 100,
      time: '1 day ago',
      icon: <Award className="w-5 h-5 text-purple-500" />
    }
  ]

  const generateQRCode = () => {
    // In a real app, this would generate an actual QR code
    const qrData = `syncsphere://checkin/${user?.id}/${Date.now()}`
    setQrCode(qrData)
  }

  useEffect(() => {
    generateQRCode()
  }, [user])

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
        <div className={`p-3 rounded-lg ${color.includes('blue') ? 'bg-blue-100' : color.includes('green') ? 'bg-green-100' : color.includes('purple') ? 'bg-purple-100' : 'bg-yellow-100'}`}>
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
            Ready to earn more points and unlock new achievements?
          </p>
        </div>

        {/* Gamification Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Current Level"
            value={gamificationData.level}
            icon={<Trophy className="w-6 h-6 text-yellow-600" />}
            color="text-yellow-600"
            subtitle={`${gamificationData.points}/${gamificationData.nextLevelPoints} XP`}
          />
          <StatCard
            title="Total Points"
            value={gamificationData.points.toLocaleString()}
            icon={<Star className="w-6 h-6 text-blue-600" />}
            color="text-blue-600"
            subtitle="Rank #156 globally"
          />
          <StatCard
            title="Badges Earned"
            value={`${gamificationData.badges.filter(b => b.earned).length}/${gamificationData.badges.length}`}
            icon={<Award className="w-6 h-6 text-purple-600" />}
            color="text-purple-600"
            subtitle="3 new badges available"
          />
          <StatCard
            title="Check-in Streak"
            value={`${gamificationData.streak} days`}
            icon={<Zap className="w-6 h-6 text-green-600" />}
            color="text-green-600"
            subtitle="Personal best!"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Level {gamificationData.level}</h2>
                  <p className="text-blue-100">Event Enthusiast</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-blue-100">Next Level</p>
                  <p className="text-lg font-semibold">{gamificationData.nextLevelPoints - gamificationData.points} XP to go</p>
                </div>
              </div>
              <div className="w-full bg-blue-400 rounded-full h-3">
                <div 
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(gamificationData.points / gamificationData.nextLevelPoints) * 100}%` }}
                ></div>
              </div>
            </motion.div>

            {/* Today's Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Today's Schedule</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {todaySchedule.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="text-sm font-medium text-blue-600">{session.time}</div>
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <div className="text-sm text-gray-500">{session.duration}</div>
                        </div>
                        <h3 className="font-semibold text-gray-900 mt-1">{session.title}</h3>
                        {session.speaker && (
                          <p className="text-sm text-gray-600">by {session.speaker}</p>
                        )}
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center text-sm text-gray-500">
                            <MapPin size={14} className="mr-1" />
                            {session.location}
                          </div>
                          <div className="flex items-center text-sm text-green-600">
                            <Star size={14} className="mr-1" />
                            {session.points} points
                          </div>
                        </div>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                        Check In
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{event.title}</h3>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {new Date(event.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock size={14} className="mr-1" />
                            {event.time}
                          </div>
                          <div className="flex items-center">
                            <MapPin size={14} className="mr-1" />
                            {event.location}
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {event.sessions} sessions • {event.checkedIn}/{event.sessions} attended
                        </p>
                      </div>
                      <div className="ml-4">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          {event.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* QR Check-in */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Quick Check-in</h2>
              </div>
              <div className="p-6 text-center">
                <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <QrCode size={64} className="text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Show this QR code at any session to check in instantly
                </p>
                <button 
                  onClick={generateQRCode}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Refresh QR Code
                </button>
              </div>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Badges</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3">
                  {gamificationData.badges.map((badge) => (
                    <div 
                      key={badge.id} 
                      className={`p-3 rounded-lg border-2 text-center ${
                        badge.earned 
                          ? 'border-yellow-200 bg-yellow-50' 
                          : 'border-gray-200 bg-gray-50 opacity-50'
                      }`}
                    >
                      <div className="text-2xl mb-1">{badge.icon}</div>
                      <h4 className="font-medium text-sm text-gray-900">{badge.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Recent Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Recent Achievements</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {achievement.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                          <span className="text-sm font-medium text-green-600">+{achievement.points} XP</span>
                        </div>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{achievement.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* SOS Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-red-50 border border-red-200 rounded-xl p-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="text-lg font-semibold text-red-900">Emergency</h3>
              </div>
              <p className="text-sm text-red-700 mb-4">
                Need immediate assistance? Press the SOS button to alert event organizers.
              </p>
              <button className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold">
                🆘 SOS Alert
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* AI Chatbot */}
      <AIChatbot eventId="current-event" />
    </div>
  )
}

export default AttendeeDashboard

import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Users, 
  Package, 
  Award, 
  Zap, 
  Shield, 
  Globe, 
  Smartphone,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: <Calendar className="w-8 h-8 text-blue-600" />,
      title: "Smart Event Management",
      description: "AI-powered scheduling with conflict resolution and real-time updates"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Multi-Role Platform",
      description: "Seamless collaboration between organizers, attendees, vendors, and sponsors"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "Real-Time Updates",
      description: "Instant notifications and live synchronization across all devices"
    },
    {
      icon: <Shield className="w-8 h-8 text-green-600" />,
      title: "SOS & Emergency Alerts",
      description: "Built-in emergency system for attendee and vendor safety"
    },
    {
      icon: <Globe className="w-8 h-8 text-indigo-600" />,
      title: "QR Check-In System",
      description: "Contactless attendance tracking with gamification rewards"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-pink-600" />,
      title: "Mobile-First Design",
      description: "Optimized for all devices with smooth animations and interactions"
    }
  ]

  const roleCards = [
    {
      role: 'organizer',
      title: 'Event Organizer',
      description: 'Manage events, coordinate vendors, track analytics, and ensure smooth operations',
      icon: <Calendar className="w-12 h-12 text-purple-600" />,
      color: 'from-purple-500 to-purple-700',
      features: ['Event Dashboard', 'Vendor Management', 'Real-time Analytics', 'AI Scheduling']
    },
    {
      role: 'attendee',
      title: 'Attendee',
      description: 'Join events, check-in with QR codes, earn rewards, and stay updated',
      icon: <Users className="w-12 h-12 text-blue-600" />,
      color: 'from-blue-500 to-blue-700',
      features: ['Personal Agenda', 'QR Check-in', 'Gamification', 'Live Updates']
    },
    {
      role: 'vendor',
      title: 'Vendor',
      description: 'Manage tasks, upload files, communicate with organizers, and handle logistics',
      icon: <Package className="w-12 h-12 text-green-600" />,
      color: 'from-green-500 to-green-700',
      features: ['Task Management', 'File Upload', 'Real-time Chat', 'SOS Alerts']
    },
    {
      role: 'sponsor',
      title: 'Sponsor',
      description: 'Track ROI, manage promotional content, and analyze event performance',
      icon: <Award className="w-12 h-12 text-yellow-600" />,
      color: 'from-yellow-500 to-yellow-700',
      features: ['ROI Analytics', 'Brand Management', 'Event Applications', 'Performance Tracking']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SS</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SyncSphere
              </span>
            </div>
            <Link
              to="/auth"
              className="btn-primary flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            >
              The Future of{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Event Management
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              SyncSphere revolutionizes event management with AI-powered scheduling, 
              real-time collaboration, and seamless multi-role coordination. 
              Experience the next generation of event technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/auth"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Start Your Event Journey
              </Link>
              <button className="text-gray-600 hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
                Watch Demo
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-200 rounded-full opacity-20 animate-bounce"></div>
      </section>

      {/* Role Cards Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Role
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              SyncSphere adapts to your needs with specialized dashboards and features for every role
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roleCards.map((card, index) => (
              <motion.div
                key={card.role}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link to="/auth" state={{ role: card.role }}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    <div className={`w-16 h-16 bg-gradient-to-r ${card.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {card.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                    <p className="text-gray-600 mb-6">{card.description}</p>
                    
                    <ul className="space-y-2">
                      {card.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-6 flex items-center text-blue-600 font-semibold group-hover:text-purple-600 transition-colors duration-300">
                      <span>Get Started</span>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SyncSphere?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to make event management effortless and engaging
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Events?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of event professionals who trust SyncSphere for their event management needs
            </p>
            <Link
              to="/auth"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SS</span>
              </div>
              <span className="text-xl font-bold">SyncSphere</span>
            </div>
            <p className="text-gray-400 mb-4">
              The future of event management is here
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 SyncSphere. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage

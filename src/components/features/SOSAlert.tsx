import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X, Send, Phone, MapPin, Clock } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../ui/toast'

interface SOSAlertProps {
  isOpen: boolean
  onClose: () => void
  eventId?: string
}

const SOSAlert: React.FC<SOSAlertProps> = ({ isOpen, onClose, eventId }) => {
  const { user } = useAuth()
  const { addToast } = useToast()
  const [alertType, setAlertType] = useState<'medical' | 'security' | 'technical' | 'other'>('medical')
  const [message, setMessage] = useState('')
  const [location, setLocation] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('high')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const alertTypes = [
    { id: 'medical', label: 'Medical Emergency', icon: '🚑', color: 'bg-red-100 text-red-800' },
    { id: 'security', label: 'Security Issue', icon: '🛡️', color: 'bg-orange-100 text-orange-800' },
    { id: 'technical', label: 'Technical Problem', icon: '⚙️', color: 'bg-blue-100 text-blue-800' },
    { id: 'other', label: 'Other Emergency', icon: '⚠️', color: 'bg-yellow-100 text-yellow-800' }
  ]

  const priorityLevels = [
    { id: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { id: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'high', label: 'High', color: 'bg-orange-100 text-orange-800' },
    { id: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // In a real app, this would send the SOS alert to the backend
      const alertData = {
        userId: user?.id,
        eventId,
        type: alertType,
        message,
        location,
        priority,
        timestamp: new Date().toISOString(),
        status: 'active'
      }

      console.log('SOS Alert sent:', alertData)

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      addToast({
        type: 'success',
        title: 'SOS Alert Sent',
        message: 'Emergency services and event organizers have been notified. Help is on the way.'
      })

      // Reset form
      setMessage('')
      setLocation('')
      setAlertType('medical')
      setPriority('high')
      onClose()

    } catch (error) {
      addToast({
        type: 'error',
        title: 'Failed to Send Alert',
        message: 'Please try again or contact emergency services directly.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEmergencyCall = () => {
    // In a real app, this could trigger a call or show emergency numbers
    addToast({
      type: 'info',
      title: 'Emergency Contacts',
      message: 'Emergency: 911 | Event Security: (555) 123-4567'
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={onClose}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 rounded-full">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">SOS Emergency Alert</h3>
                    <p className="text-sm text-gray-600">Send immediate help request</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Emergency Call Button */}
              <div className="mb-6">
                <button
                  onClick={handleEmergencyCall}
                  className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center justify-center space-x-2 font-semibold"
                >
                  <Phone size={20} />
                  <span>Call Emergency Services</span>
                </button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  For life-threatening emergencies, call immediately
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-600 mb-4">
                  Or send an alert to event organizers and security:
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Alert Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Emergency Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {alertTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setAlertType(type.id as any)}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                            alertType === type.id
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-lg mb-1">{type.icon}</div>
                          <div className="text-xs font-medium text-gray-900">{type.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Priority */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority Level
                    </label>
                    <div className="flex space-x-2">
                      {priorityLevels.map((level) => (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() => setPriority(level.id as any)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                            priority === level.id
                              ? level.color + ' ring-2 ring-offset-2 ring-red-500'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {level.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin size={16} className="inline mr-1" />
                      Current Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Main Hall, Room 101, Parking Lot A"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Describe the Emergency
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Provide details about what happened and what help is needed..."
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Alert</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center text-xs text-gray-500">
                  <Clock size={12} className="mr-1" />
                  <span>Alert will be sent to all event organizers and security personnel</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default SOSAlert
